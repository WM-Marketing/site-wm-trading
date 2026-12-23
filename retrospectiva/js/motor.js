/* =====================================================================
   Motor da retrospectiva: monta as páginas e cuida da navegação.
   - Arrastar para os lados (a página acompanha o dedo)
   - Toque: lado direito avança, terço esquerdo volta
   - Teclado (computador): setas, espaço, Home/End
   - Cada página ganha a classe .ativo ao entrar: é ela que dispara
     as animações de entrada no CSS. Ao sair, a classe é retirada
     para que as animações recomecem na próxima visita.
   - Durante o arraste, a página ativa recebe --arraste (de -1 a 1),
     que as páginas usam para o efeito de profundidade (parallax).
   ===================================================================== */
(function () {
  var registro = {};
  var DURACAO = 650; // ms, igual à transição do CSS (.trilho)

  var Retro = (window.Retro = {
    /* cada arquivo em js/slides/ chama Retro.slide("id", { html, entrar, referencia, semBarra, tema })
       tema: "claro" para páginas de fundo claro, "laranja" para fundo laranja (muda a cor das barras de progresso) */
    slide: function (id, def) { registro[id] = def; }
  });

  /* Conta um número de 0 até "fim" dentro de "alvo" (ex.: 0,0 → 567,3), desacelerando no fim.
     Em ?estatico mostra o valor final direto. */
  Retro.contar = function (pagina, alvo, fim, casas, atraso, duracao) {
    var F = window.F;
    if (!alvo) return; // página montada sem esse número
    cancelAnimationFrame(alvo._contagem);
    var semMovimento = document.getElementById("app").classList.contains("estatico");
    if (semMovimento) { alvo.textContent = F.num(fim, casas); return; }
    alvo.textContent = F.num(0, casas);
    var t0 = performance.now() + atraso;
    function passo(t) {
      var p = Math.min(1, Math.max(0, (t - t0) / duracao));
      alvo.textContent = F.num(fim * (1 - Math.pow(1 - p, 4)), casas);
      if (p < 1) alvo._contagem = requestAnimationFrame(passo);
    }
    alvo._contagem = requestAnimationFrame(passo);
  };

  function rascunho(p, i, total, dados) {
    var F = window.F, linhas = p.rascunho ? p.rascunho(dados) : [];
    var dl = linhas.map(function (l) {
      return "<div><dt>" + F.esc(l[0]) + "</dt><dd>" + F.esc(l[1]) + "</dd></div>";
    }).join("");
    return '<div class="rasc">' +
      '<div class="rasc-num">' + String(i + 1).padStart(2, "0") + " / " + total + "</div>" +
      '<div class="rasc-tit">' + F.esc(p.titulo) + "</div>" +
      '<div class="rasc-aviso">layout em criação · dados extraídos</div>' +
      "<dl>" + dl + "</dl></div>";
  }

  Retro.iniciar = function (dados, paginas) {
    var app = document.getElementById("app");
    var trilho = document.getElementById("trilho");
    var params = new URLSearchParams(location.search);
    var verReferencia = params.has("ref");
    if (params.has("estatico")) app.classList.add("estatico"); // sem animação: para conferir o layout final

    var slides = paginas.map(function (p, i) {
      var def = registro[p.id];
      var el = document.createElement("section");
      el.className = "slide " + (def ? "s-" + p.id : "s-rascunho");
      el.setAttribute("role", "group");
      el.setAttribute("aria-roledescription", "página");
      el.setAttribute("aria-label", i + 1 + " de " + paginas.length + ": " + p.titulo);
      el.innerHTML = def ? def.html(dados, window.F) : rascunho(p, i, paginas.length, dados);
      if (def && def.referencia && verReferencia) {
        var palco = el.querySelector(".palco") || el;
        var img = document.createElement("img");
        img.className = "referencia"; img.src = def.referencia; img.alt = "";
        palco.appendChild(img);
      }
      trilho.appendChild(el);
      return { el: el, def: def, pag: p };
    });

    /* Linha de base exata. O navegador arredonda a altura e o recuo da fonte para px
       inteiros, o que desloca o texto até ~4 px do layout em tela pequena. Todo texto
       com data-base="N" (linha de base da 1ª linha, em px do layout, contada do topo do
       bloco que o contém) é medido e acertado com a propriedade translate, que não
       interfere nas animações (elas usam transform). */
    function alinharBases() {
      var alvos = app.querySelectorAll("[data-base]");
      for (var i = 0; i < alvos.length; i++) {
        var el = alvos[i], palco = el.closest(".palco");
        var txt = document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode();
        if (!palco || !txt) continue;
        var cp = getComputedStyle(palco);
        var px = parseFloat(cp.width) / (parseFloat(cp.getPropertyValue("--largura")) || 1044);
        var marca = document.createElement("i");
        marca.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
        txt.parentNode.insertBefore(marca, txt);
        // offsetTop vem do layout: ignora transform, translate e o arraste
        var y = 0, n = marca;
        while (n && n !== el) { y += n.offsetTop; n = n.offsetParent; }
        marca.remove();
        if (n !== el || !px) continue;
        var dy = parseFloat(el.getAttribute("data-base")) * px - parseFloat(getComputedStyle(el).top) - y;
        el.style.translate = "0 " + dy.toFixed(3) + "px";
      }
    }
    alinharBases();
    if (window.ResizeObserver) {
      var quadro = 0;
      new ResizeObserver(function () { cancelAnimationFrame(quadro); quadro = requestAnimationFrame(alinharBases); }).observe(app);
    }
    if (document.fonts) document.fonts.addEventListener("loadingdone", alinharBases);

    /* barra de progresso: uma barrinha por página, no mesmo grid dos prints.
       O vão entre elas guarda a proporção do print (vão = 0,656 × barra: 44,6 / 68). */
    var barraPalco = document.createElement("div");
    barraPalco.className = "palco barra-palco oculta";
    barraPalco.setAttribute("aria-hidden", "true");
    var n = slides.length, larg = 631 / (n + 0.656 * (n - 1));
    barraPalco.innerHTML = '<div class="progresso" style="--vao:' + (0.656 * larg).toFixed(2) + '">' +
      new Array(n + 1).join("<i></i>") + "</div>";
    app.appendChild(barraPalco);
    var barras = barraPalco.querySelectorAll("i");

    function atualizarBarra(k) {
      var def = slides[k].def;
      barraPalco.classList.toggle("oculta", !!(def && def.semBarra));
      barraPalco.classList.toggle("clara", !!(def && def.tema === "claro"));
      barraPalco.classList.toggle("laranja", !!(def && def.tema === "laranja"));
      barraPalco.classList.toggle("contorno", !!(def && def.barraContorno)); // contorno branco quando algo do desenho passa por baixo
      for (var j = 0; j < barras.length; j++) {
        barras[j].classList.toggle("feita", j < k);
        barras[j].classList.remove("atual");
      }
      void barraPalco.offsetWidth; // reinicia o preenchimento da barra da página que entra
      barras[k].classList.add("atual");
    }

    var atual = -1;

    function posicionar(dx, animar) {
      trilho.style.transition = animar ? "" : "none";
      trilho.style.transform = "translate3d(calc(" + -atual * 100 + "% + " + dx + "px),0,0)";
    }

    function ir(k) {
      k = Math.max(0, Math.min(slides.length - 1, k));
      var s = slides[k];
      if (k === atual) { posicionar(0, true); s.el.style.setProperty("--arraste", 0); return; }
      var anterior = slides[atual];
      var direcao = k > atual ? 1 : -1;
      atual = k;
      posicionar(0, !!anterior); // na abertura, sem deslizar

      // reinicia as animações da página que entra
      s.el.classList.remove("ativo", "saindo");
      s.el.style.setProperty("--arraste", 0);
      void s.el.offsetWidth;
      s.el.classList.add("ativo");
      s.el.removeAttribute("aria-hidden");
      atualizarBarra(k);
      if (s.def && s.def.entrar) s.def.entrar(s.el, dados);
      // avisa quem acompanha a página (trilha sonora: js/som.js)
      try { document.dispatchEvent(new CustomEvent("retro:pagina", { detail: { indice: k, id: paginas[k].id, tema: s.def && s.def.tema } })); } catch (e) {}

      if (anterior) {
        anterior.el.classList.add("saindo");
        anterior.el.style.setProperty("--arraste", -direcao); // termina o parallax para fora
        anterior.el.setAttribute("aria-hidden", "true");
        setTimeout(function () {
          if (slides[atual] !== anterior) {
            anterior.el.classList.remove("ativo", "saindo");
            anterior.el.style.setProperty("--arraste", 0);
          }
        }, DURACAO + 50);
      }
      try { history.replaceState(null, "", location.search + "#" + (k + 1)); } catch (e) {}
    }

    function proxima() { ir(atual + 1); }
    function anteriorPag() { ir(atual - 1); }
    Retro.ir = function (n) { ir(n); };

    /* ---------- toque e arraste ---------- */
    var toque = null;

    app.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || e.target.closest("a,button,input,[data-sem-toque]")) return;
      toque = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), dx: 0, arrastando: false, hist: [] };
      app.setPointerCapture(e.pointerId);
    });

    app.addEventListener("pointermove", function (e) {
      if (!toque || e.pointerId !== toque.id) return;
      var dx = e.clientX - toque.x0, dy = e.clientY - toque.y0;
      if (!toque.arrastando && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        toque.arrastando = true;
        app.classList.add("arrastando");
      }
      if (!toque.arrastando) return;
      var W = app.clientWidth;
      var naBorda = (atual === 0 && dx > 0) || (atual === slides.length - 1 && dx < 0);
      var efetivo = naBorda ? dx * 0.3 : dx; // resistência no começo e no fim
      toque.dx = dx;
      toque.hist.push({ t: performance.now(), x: e.clientX });
      if (toque.hist.length > 6) toque.hist.shift();
      posicionar(efetivo, false);
      slides[atual].el.style.setProperty("--arraste", Math.max(-1, Math.min(1, efetivo / W)));
    });

    function soltar(e) {
      if (!toque || e.pointerId !== toque.id) return;
      var t = toque; toque = null;
      app.classList.remove("arrastando");
      var W = app.clientWidth;

      if (!t.arrastando) {
        // toque simples: terço esquerdo volta, o resto avança
        if (e.type === "pointerup" && performance.now() - t.t0 < 500) {
          var x = e.clientX - app.getBoundingClientRect().left;
          if (x < W * 0.3) anteriorPag(); else proxima();
        }
        return;
      }
      var h = t.hist, vel = 0;
      if (h.length > 1) vel = (h[h.length - 1].x - h[0].x) / Math.max(1, h[h.length - 1].t - h[0].t); // px/ms
      if (t.dx < -W * 0.2 || vel < -0.45) proxima();
      else if (t.dx > W * 0.2 || vel > 0.45) anteriorPag();
      else ir(atual);
    }
    app.addEventListener("pointerup", soltar);
    app.addEventListener("pointercancel", soltar);

    /* ---------- teclado (computador) ---------- */
    document.addEventListener("keydown", function (e) {
      if (["ArrowRight", "PageDown", " ", "Enter"].indexOf(e.key) >= 0) { e.preventDefault(); proxima(); }
      else if (["ArrowLeft", "PageUp", "Backspace"].indexOf(e.key) >= 0) { e.preventDefault(); anteriorPag(); }
      else if (e.key === "Home") ir(0);
      else if (e.key === "End") ir(slides.length - 1);
    });

    var m = /^#(\d+)/.exec(location.hash);
    ir(m ? parseInt(m[1], 10) - 1 : 0);
    app.classList.remove("carregando");
  };
})();
