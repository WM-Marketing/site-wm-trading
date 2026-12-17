/* =====================================================================
   Página 2 · Valor embarcado
   Layout montado sobre o print (1080 × 1920). Coordenadas em px do print.
   Dados usados: periodo (ano, anoAnterior) e embarcado
   (usdMi, anoAnteriorUsdMi, variacaoPct, descricao)
   ===================================================================== */
(function () {
  /* "WM" escuro no alto, encaixado no print: escala 3,15, base em y ≈ 418 */
  var WM_POS = "translate(-556 -118) scale(3.15)";
  var CONTAGEM_ATRASO = 950, CONTAGEM_DURACAO = 1500; // ms, casam com a entrada do valor no CSS
  /* pílula (810 × 173): canto de cima à esquerda com raio 84, lado direito todo arredondado,
     canto de baixo à esquerda reto. CONTORNO é a mesma forma recuada 0,5 para o traço de 1 px. */
  var PILULA = "M84 0H723.5A86.5 86.5 0 0 1 723.5 173H0V84A84 84 0 0 1 84 0Z";
  var CONTORNO = "M84 .5H723.5A86 86 0 0 1 723.5 172.5H.5V84A83.5 83.5 0 0 1 84 .5Z";

  Retro.slide("embarcado", {
    referencia: "_referencia/02-embarcado.png",

    html: function (d, F) {
      var e = d.embarcado, ano = d.periodo.ano;
      var unidade = e.usdMi < 2 ? "milhão" : "milhões";
      var v = Number(e.variacaoPct) || 0;
      var sinal = v > 0 ? "+" : v < 0 ? "−" : "";
      /* espaços fixos para "(US$ 34,2 milhões)" não quebrar no meio */
      var antes = F.milhoes(e.anoAnteriorUsdMi, "US$").replace(/ /g, "\u00a0");
      var comparacao = sinal + F.num(Math.abs(v)) + "% sobre o mesmo período de " + d.periodo.anoAnterior + " (" + antes + ")";

      return '' +
'<div class="palco">' +
  '<div class="emb-fundo"></div>' +
  '<svg class="emb-wm" viewBox="0 -120 1080 2040" aria-hidden="true">' +
    '<g class="par par-wm"><g class="emb-wm-entra"><path d="' + window.MARCA.WM + '" transform="' + WM_POS + '"/></g></g>' +
  '</svg>' +

  '<p class="so-leitor">Em ' + ano + ', você embarcou US$ ' + F.num(e.usdMi, 1) + ' ' + unidade + ' ' + F.esc(e.descricao) + '. ' + F.esc(comparacao) + '.</p>' +

  '<div class="emb-cartas" aria-hidden="true">' +
    '<div class="par par-cinza"><div class="emb-carta emb-cinza"></div></div>' +
    '<div class="par par-laranja"><div class="emb-carta emb-laranja"></div></div>' +
    '<div class="par par-frente"><div class="emb-carta emb-frente">' +
      '<p class="emb-intro" data-base="206.6"><span class="l"><span>Em ' + ano + ', você</span></span><span class="l"><span>embarcou</span></span></p>' +
      '<p class="emb-valor" data-base="517.4">US$ <span class="emb-num">' + F.num(e.usdMi, 1) + '</span></p>' +
      '<p class="emb-unidade" data-base="602.2">' + unidade + '</p>' +
      '<p class="emb-desc" data-base="782">' + F.esc(e.descricao) + '</p>' +
    '</div></div>' +
  '</div>' +

  '<div class="par par-pilula" aria-hidden="true"><div class="emb-pilula">' +
    '<svg class="emb-pilula-arte" viewBox="0 0 810 173" preserveAspectRatio="none">' +
      '<defs>' +
        /* brilho laranja no canto de baixo à direita (elipse 461 × 220) */
        '<radialGradient id="emb-brilho" gradientUnits="userSpaceOnUse" cx="725.8" cy="183" r="461" gradientTransform="translate(725.8 183) scale(1 .4766) translate(-725.8 -183)">' +
          '<stop offset="0" stop-color="#4E2713"/><stop offset=".3" stop-color="#3A2317"/>' +
          '<stop offset=".6" stop-color="#2C211C"/><stop offset="1" stop-color="#232323" stop-opacity="0"/>' +
        '</radialGradient>' +
        /* contorno mais claro no alto à esquerda (elipse 567 × 190) */
        '<radialGradient id="emb-contorno" gradientUnits="userSpaceOnUse" cx="162" cy="0" r="567" gradientTransform="translate(162 0) scale(1 .3351) translate(-162 0)">' +
          '<stop offset="0" stop-color="#fff" stop-opacity=".36"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<path d="' + PILULA + '" fill="#232323"/>' +
      '<path class="emb-pilula-brilho" d="' + PILULA + '" fill="url(#emb-brilho)"/>' +
      '<path d="' + CONTORNO + '" fill="none" stroke="#fff" stroke-opacity=".14"/>' +
      '<path d="' + CONTORNO + '" fill="none" stroke="url(#emb-contorno)"/>' +
    '</svg>' +
    '<p class="emb-comp" data-base="75.3">' + F.esc(comparacao) + '</p>' +
  '</div></div>' +
'</div>';
    },

    /* o valor conta de 0 até o total, no ritmo da entrada do cartão */
    entrar: function (el, d) {
      Retro.contar(el, el.querySelector(".emb-num"), Number(d.embarcado.usdMi) || 0, 1, CONTAGEM_ATRASO, CONTAGEM_DURACAO);
    }
  });
})();
