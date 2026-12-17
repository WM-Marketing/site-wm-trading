/* Trilha sonora: uma faixa principal e faixas próprias para alguns momentos.
   - O som só pode começar depois de um toque (regra do iPhone e dos navegadores):
     o primeiro toque em qualquer lugar liga a música, subindo devagar.
   - Botão de som no canto de cima; desligado, fica desligado nas próximas visitas.
   - Troca de faixa entre páginas com uma passa para a outra (sem corte seco).
   - Volume pelo Web Audio (no iPhone o volume do <audio> não muda por código).
     Toca mesmo com o iPhone no silencioso (sessão de áudio "playback", iOS 17 ou mais novo).
   - Sem som em ?estatico e em ?mudo.
   Faixas: catálogo de música da Magnific (ids 6774, 5125 e 6834). */
(function () {
  var TRILHAS = {
    principal: "assets/som/principal.mp3",   // The Long Move — páginas 1 a 8
    revelacao: "assets/som/revelacao.mp3",   // Groove Magnet — páginas 9 a 12 (contêineres, tempos, personalidade, comparações)
    fechamento: "assets/som/fechamento.mp3"  // Carried by Light — ranking, cartão-resumo e até o próximo ano
  };
  var MOMENTOS = { conteineres: "revelacao", tempos: "revelacao", personalidade: "revelacao", comparacoes: "revelacao", ranking: "fechamento", resumo: "fechamento", proximo: "fechamento" };
  var VOLUME = 0.6, ENTRADA = 7, TROCA = 1.4, GUARDA = "retro-som";

  var q = new URLSearchParams(location.search);
  if (q.has("estatico") || q.has("mudo")) return;

  var ligado = true;
  try { ligado = localStorage.getItem(GUARDA) !== "desligado"; } catch (e) {}
  var desejada = "principal", tocando = null, destravado = false, ctx = null, faixas = {}, botao = null, palco = null;

  function agora() { return ctx ? ctx.currentTime : 0; }

  function criar() {
    // "playback": o som da página não obedece a chave de silencioso do iPhone (como um app de música)
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC) { try { ctx = new AC(); } catch (e) { ctx = null; } }
    Object.keys(TRILHAS).forEach(function (nome) {
      var el = new Audio();
      el.src = TRILHAS[nome]; el.loop = true; el.preload = nome === "principal" ? "auto" : "metadata";
      el.setAttribute("playsinline", "");
      var f = { el: el, ganho: null, timer: 0 };
      if (ctx) {
        try {
          f.ganho = ctx.createGain(); f.ganho.gain.value = 0;
          ctx.createMediaElementSource(el).connect(f.ganho).connect(ctx.destination);
        } catch (e) { f.ganho = null; }
      }
      if (!f.ganho) el.volume = 0;
      faixas[nome] = f;
    });
  }

  // leva o volume de uma faixa até "alvo" em "seg" segundos
  function rampa(f, alvo, seg, depois) {
    clearTimeout(f.timer);
    if (f.ganho) {
      var g = f.ganho.gain, t = agora();
      g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
      // entrada longa: sobe devagar no começo e acelera no fim (o ouvido sente o volume em escala log)
      if (seg >= 3 && alvo > g.value) g.linearRampToValueAtTime(g.value + (alvo - g.value) * 0.22, t + seg * 0.6);
      g.linearRampToValueAtTime(alvo, t + seg);
    } else {
      var v0 = f.el.volume, t0 = performance.now();
      (function passo() {
        var p = Math.min(1, (performance.now() - t0) / (seg * 1000));
        f.el.volume = v0 + (alvo - v0) * p;
        if (p < 1) f.timer = setTimeout(passo, 40);
      })();
    }
    if (depois) f.timer = setTimeout(depois, seg * 1000 + 60);
  }

  function tocar(nome, seg) {
    var f = faixas[nome];
    if (!f) return;
    clearTimeout(f.timer);
    var p = f.el.play();
    if (p && p.catch) p.catch(function () {});
    rampa(f, VOLUME, seg);
  }
  function parar(nome, seg) {
    var f = faixas[nome];
    if (f) rampa(f, 0, seg, function () { f.el.pause(); });
  }

  function aplicar(seg) {
    if (!destravado) return;
    var alvo = ligado ? desejada : null;
    if (alvo === tocando) return;
    if (tocando) parar(tocando, alvo ? TROCA : 0.4);
    if (alvo) tocar(alvo, tocando ? TROCA : seg);
    tocando = alvo;
  }

  // primeiro toque: cria o áudio, libera as três faixas (o iPhone exige play() dentro do toque) e começa
  function destravar() {
    if (destravado) return;
    destravado = true;
    if (!ctx && !Object.keys(faixas).length) criar();
    if (ctx && ctx.state !== "running") ctx.resume();
    Object.keys(faixas).forEach(function (nome) {
      if (ligado && nome === desejada) return;
      var el = faixas[nome].el, p = el.play();
      if (p && p.then) p.then(function () { if (tocando !== nome) el.pause(); }, function () {});
    });
    aplicar(ENTRADA);
    ["pointerup", "touchend", "click", "keydown"].forEach(function (t) { document.removeEventListener(t, aoTocar, true); });
  }
  function aoTocar(e) {
    if (e.target && e.target.closest && e.target.closest(".som-botao")) return; // o botão decide sozinho
    if (!ligado) return;
    destravar();
  }
  ["pointerup", "touchend", "click", "keydown"].forEach(function (t) { document.addEventListener(t, aoTocar, true); });

  function desenharBotao() {
    if (!botao) return;
    botao.classList.toggle("desligado", !ligado);
    botao.setAttribute("aria-pressed", ligado ? "true" : "false");
    botao.setAttribute("aria-label", ligado ? "Desligar a música" : "Ligar a música");
  }

  function montarBotao() {
    palco = document.createElement("div");
    palco.className = "palco som-palco";
    palco.innerHTML =
      '<button class="som-botao" type="button" data-sem-toque>' +
        '<svg viewBox="0 0 24 24" aria-hidden="true">' +
          '<path class="som-alto" d="M4 9.5h3.2L12 5.6v12.8l-4.8-3.9H4z"/>' +
          '<path class="som-ondas" d="M15.4 9.2a4 4 0 0 1 0 5.6M17.9 6.7a7.6 7.6 0 0 1 0 10.6"/>' +
          '<path class="som-x" d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>' +
        "</svg></button>";
    document.getElementById("app").appendChild(palco);
    botao = palco.querySelector("button");
    ["pointerdown", "pointerup", "touchstart", "touchend"].forEach(function (t) {
      botao.addEventListener(t, function (e) { e.stopPropagation(); });
    });
    botao.addEventListener("click", function (e) {
      e.stopPropagation();
      ligado = !ligado;
      try { localStorage.setItem(GUARDA, ligado ? "ligado" : "desligado"); } catch (er) {}
      desenharBotao();
      if (ligado && !destravado) destravar(); else aplicar(0.8);
    });
    desenharBotao();
  }

  document.addEventListener("retro:pagina", function (e) {
    if (!botao) montarBotao();
    var d = e.detail || {};
    palco.classList.toggle("clara", d.tema === "claro");
    desejada = MOMENTOS[d.id] || "principal";
    aplicar(ENTRADA);
  });

  // para conferir no console: RetroSom.estado()
  window.RetroSom = { estado: function () {
    var o = { ligado: ligado, destravado: destravado, desejada: desejada, tocando: tocando, contexto: ctx && ctx.state };
    Object.keys(faixas).forEach(function (n) { var f = faixas[n]; o[n] = (f.el.paused ? "pausada" : "tocando") + " " + (f.ganho ? f.ganho.gain.value : f.el.volume).toFixed(2) + " @" + f.el.currentTime.toFixed(1) + "s"; });
    return o;
  } };

  // aba em segundo plano / tela bloqueada: pausa; volta: continua
  document.addEventListener("visibilitychange", function () {
    if (!destravado || !ctx) return;
    if (document.hidden) ctx.suspend(); else if (ligado) ctx.resume();
  });
})();
