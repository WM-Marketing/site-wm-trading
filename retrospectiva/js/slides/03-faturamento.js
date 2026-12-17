/* =====================================================================
   Página 3 · Faturamento
   Layout tirado do PDF (1080 × 1920): posições, tamanhos, cores e degradês
   vêm direto dos elementos do arquivo. Coordenadas em px do PDF.
   Textos com data-base: linha de base do PDF (o motor corrige o arredondamento).
   Dados usados: periodo (inicio, fim, anoAnterior) e faturamento
   (brlMi, anoAnteriorBrlMi, variacaoPct, descricao)
   ===================================================================== */
(function () {
  /* pílula (839 × 172): cantos de raio 80, o de baixo à esquerda reto */
  var PILULA = "M80 0H759C803.18 0 839 35.82 839 80V92C839 136.18 803.18 172 759 172H0V80C0 35.82 35.82 0 80 0Z";

  Retro.slide("faturamento", {
    referencia: "_referencia/03-faturamento.png",
    tema: "claro",

    html: function (d, F) {
      var f = d.faturamento, p = d.periodo;
      var unidade = f.brlMi < 2 ? "milhão" : "milhões";
      var v = Number(f.variacaoPct) || 0;
      var sinal = v > 0 ? "+" : v < 0 ? "−" : "";
      var antes = F.milhoes(f.anoAnteriorBrlMi, "R$").replace(/ /g, " ");
      var resto = " sobre o mesmo período de " + p.anoAnterior + " (" + antes + ")";
      var desc = f.descricao + " de " + F.dataDia2(p.inicio) + " a " + F.dataDia2(p.fim);

      return '' +
'<div class="palco">' +
  /* fundo claro com duas manchas desfocadas e granulado (recriado do PDF) */
  '<div class="fat-fundo" aria-hidden="true">' +
    '<div class="par par-m1"><i class="fat-mancha fat-m1"></i></div>' +
    '<div class="par par-m2"><i class="fat-mancha fat-m2"></i></div>' +
    '<i class="fat-grao"></i>' +
  '</div>' +

  '<p class="so-leitor">E a WM faturou para você R$ ' + F.num(f.brlMi, 1) + ' ' + unidade + ' ' + F.esc(desc) + '. ' +
    sinal + F.num(Math.abs(v)) + '%' + F.esc(resto) + '.</p>' +

  '<div class="fat-textos" aria-hidden="true">' +
    '<p class="fat-titulo" data-base="492"><span>E a WM faturou para você</span></p>' +
    '<p class="fat-valor" data-base="681">R$ <span class="fat-num">' + F.num(f.brlMi, 1) + '</span></p>' +
    '<p class="fat-unidade" data-base="836"><span>' + unidade + '</span></p>' +
    '<i class="fat-linha"></i>' +
    '<p class="fat-desc" data-base="993">' + F.esc(desc) + '</p>' +
    '<div class="par par-pilula"><div class="fat-pilula">' +
      '<svg class="fat-pilula-arte" viewBox="0 0 839 172" preserveAspectRatio="none">' +
        '<defs>' +
          /* brilho: radial do laranja ao branco, a partir de um ponto abaixo do canto direito (matriz do PDF) */
          '<radialGradient id="fat-brilho" gradientUnits="userSpaceOnUse" cx=".5" cy=".5" r=".5" ' +
            'gradientTransform="matrix(-212.997 -850 -1242.78 415.405 1349.562 657.798)">' +
            '<stop offset="0" stop-color="#FC5000"/><stop offset=".674" stop-color="#fff"/><stop offset="1" stop-color="#fff"/>' +
          '</radialGradient>' +
          /* borda: laranja que some do alto à esquerda para baixo */
          '<linearGradient id="fat-borda" gradientUnits="userSpaceOnUse" x1="-157.35" y1="-10.75" x2="-127.05" y2="138.25">' +
            '<stop offset="0" stop-color="#FC5000"/><stop offset="1" stop-color="#FC5000" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<clipPath id="fat-recorte"><path d="' + PILULA + '"/></clipPath>' +
        '</defs>' +
        '<path d="' + PILULA + '" fill="url(#fat-brilho)"/>' +
        /* traço de 4 recortado pela própria forma: sobram 2 px por dentro, como no PDF */
        '<path class="fat-pilula-borda" d="' + PILULA + '" fill="none" stroke="url(#fat-borda)" stroke-width="4" clip-path="url(#fat-recorte)"/>' +
      '</svg>' +
      '<p class="fat-comp" data-base="72"><b>' + sinal + '<span class="fat-pct">' + F.num(Math.abs(v)) + '</span>%</b>' + F.esc(resto) + '</p>' +
    '</div></div>' +
  '</div>' +

  /* moedas inteiras (arquivos do usuário; no PDF aparecem a 1 px por px, cortadas pela borda).
     camadas: arraste (.par) > flutuação (.fat-flutua) > entrada (.fat-moeda) > brilho */
  '<div class="par par-moeda-alto" aria-hidden="true"><div class="fat-flutua fat-flutua-alto">' +
    '<div class="fat-moeda fat-moeda-alto"><img src="assets/img/moeda-alto.webp" alt="" draggable="false"><i class="fat-brilho"></i></div>' +
  '</div></div>' +
  '<div class="par par-moeda-baixo" aria-hidden="true"><div class="fat-flutua fat-flutua-baixo">' +
    '<div class="fat-moeda fat-moeda-baixo"><img src="assets/img/moeda-baixo.webp" alt="" draggable="false"><i class="fat-brilho"></i></div>' +
  '</div></div>' +
'</div>';
    },

    /* o valor conta até o total; a variação conta quando a pílula aparece */
    entrar: function (el, d) {
      var f = d.faturamento;
      Retro.contar(el, el.querySelector(".fat-num"), Number(f.brlMi) || 0, 1, 550, 1600);
      Retro.contar(el, el.querySelector(".fat-pct"), Math.abs(Number(f.variacaoPct) || 0), 0, 1650, 1000);
    }
  });
})();
