/* =====================================================================
   Página 15 · Até 2027 (encerramento)
   Sem print: desenhada a partir da linguagem das páginas 13 e 14.
   O ano gigante gira o último dígito como um odômetro (2026 → 2027), uma rota
   tracejada cruza o quadro com um ponto viajando ("a próxima rota já está
   traçada"), agradecimento com o nome do cliente, marca WM e botão para rever.
   Textos opcionais em dados.encerramento: { titulo, texto }.
   ===================================================================== */
(function () {
  // rota: entra pela esquerda, passa por trás do ano e sai pela direita, mais alto
  var ROTA = "M -60 830 C 150 810 230 570 450 548 C 680 525 720 700 900 642 C 1000 610 1060 520 1160 470";

  Retro.slide("proximo", {
    tema: "laranja",

    html: function (d, F) {
      var per = d.periodo || {}, cli = d.cliente || {}, enc = d.encerramento || {};
      var ano = Number(per.ano) || new Date().getFullYear(), prox = ano + 1;
      var s = String(ano), base = s.slice(0, -1), de = s.slice(-1), para = String(prox).slice(-1);
      var mesmaBase = String(prox).slice(0, -1) === base; // 2029 → 2030 muda mais de um dígito
      var titulo = enc.titulo || "Que " + prox + " seja ainda maior.";
      var texto = enc.texto || "Obrigado por embarcar com a gente em " + ano + ". A próxima rota já está traçada: seguimos juntos.";
      var leitor = (cli.nome ? "Obrigado, " + cli.nome + ". " : "") + titulo + " " + texto;

      var digito = mesmaBase
        ? F.esc(base) + '<span class="px-odo"><span class="px-rolo"><span>' + de + '</span><span>' + para + '</span></span></span>'
        : '<span class="px-odo px-odo-todo"><span class="px-rolo"><span>' + s + '</span><span>' + prox + '</span></span></span>';

      return '<div class="px-fundo"></div>' +
'<div class="palco">' +
  '<svg class="px-rota" viewBox="0 0 1080 1920" aria-hidden="true">' +
    '<mask id="px-revela" maskUnits="userSpaceOnUse" x="-200" y="0" width="1480" height="1920">' +
      '<path class="px-rota-mascara" d="' + ROTA + '"/></mask>' +
    '<path class="px-rota-linha" d="' + ROTA + '" mask="url(#px-revela)"/>' +
    '<circle class="px-rota-ponto" r="13"/>' +
  '</svg>' +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  '<div class="px-conteudo" aria-hidden="true">' +
    (cli.nome ? '<p class="px-obrigado"><span>Obrigado, ' + F.esc(cli.nome) + '.</span></p>' : '') +
    '<p class="px-ano"><span>' + digito + '</span></p>' +
    '<p class="px-titulo"><span>' + F.esc(titulo) + '</span></p>' +
    '<p class="px-texto"><span>' + F.esc(texto) + '</span></p>' +
  '</div>' +
  '<button class="px-rever" type="button">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4.2h4.2"/></svg>' +
    'Rever minha retrospectiva</button>' +
  '<div class="px-marca">' +
    '<svg viewBox="0 0 607.305 171.216" role="img" aria-label="WM Trading"><path d="' + window.MARCA.WM + '"/></svg>' +
    '<p>wmtrading.com.br</p>' +
  '</div>' +
'</div>';
    },

    entrar: function (el) {
      var linha = el.querySelector(".px-rota-linha"), mascara = el.querySelector(".px-rota-mascara"),
          ponto = el.querySelector(".px-rota-ponto");
      var L = linha.getTotalLength();
      mascara.style.strokeDasharray = L + " " + L;
      mascara.style.setProperty("--L", L);
      /* o ponto viaja pela rota, em volta de 7 s, depois que ela se desenha */
      cancelAnimationFrame(el._viagem);
      var estatico = document.getElementById("app").classList.contains("estatico");
      var t0 = performance.now() + (estatico ? 0 : 2300), VOLTA = 7000;
      function passo(t) {
        if (!el.classList.contains("ativo")) return;
        var p = estatico ? 0.62 : ((t - t0) / VOLTA) % 1;
        if (p < 0) { ponto.style.opacity = 0; el._viagem = requestAnimationFrame(passo); return; }
        var q = ponto.ownerSVGElement ? linha.getPointAtLength(L * p) : null;
        if (q) { ponto.setAttribute("cx", q.x); ponto.setAttribute("cy", q.y); }
        ponto.style.opacity = estatico ? 1 : Math.min(1, p * 12, (1 - p) * 12); // some nas pontas
        if (!estatico) el._viagem = requestAnimationFrame(passo);
      }
      el._viagem = requestAnimationFrame(passo);
      var b = el.querySelector(".px-rever");
      if (!b._ligado) {
        b._ligado = true;
        b.addEventListener("click", function (e) { e.stopPropagation(); Retro.ir(0); });
      }
    }
  });
})();
