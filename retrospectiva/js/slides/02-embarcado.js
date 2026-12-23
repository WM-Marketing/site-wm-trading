/* Página "embarcado" · versão para vários clientes (22/12/2026) */
(function () {
  var WM_POS = "translate(-556 -118) scale(3.15)";
  var PILULA = "M84 0H723.5A86.5 86.5 0 0 1 723.5 173H0V84A84 84 0 0 1 84 0Z";
  var CONTORNO = "M84 .5H723.5A86 86 0 0 1 723.5 172.5H.5V84A83.5 83.5 0 0 1 84 .5Z";
  Retro.slide("embarcado", {
    html: function (d, F) {
      var e = d.embarcado, intro = e.intro || ["", ""], longo = String(intro[1] || "").length > 30;
      var valor = F.num(e.n, e.casas);
      var pilula = !e.comparacao ? "" :
  '<div class="par par-pilula" aria-hidden="true"><div class="emb-pilula">' +
    '<svg class="emb-pilula-arte" viewBox="0 0 810 173" preserveAspectRatio="none">' +
      '<defs>' +
        '<radialGradient id="emb-brilho" gradientUnits="userSpaceOnUse" cx="725.8" cy="183" r="461" gradientTransform="translate(725.8 183) scale(1 .4766) translate(-725.8 -183)">' +
          '<stop offset="0" stop-color="#4E2713"/><stop offset=".3" stop-color="#3A2317"/>' +
          '<stop offset=".6" stop-color="#2C211C"/><stop offset="1" stop-color="#232323" stop-opacity="0"/>' +
        '</radialGradient>' +
        '<radialGradient id="emb-contorno" gradientUnits="userSpaceOnUse" cx="162" cy="0" r="567" gradientTransform="translate(162 0) scale(1 .3351) translate(-162 0)">' +
          '<stop offset="0" stop-color="#fff" stop-opacity=".36"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<path d="' + PILULA + '" fill="#232323"/>' +
      '<path class="emb-pilula-brilho" d="' + PILULA + '" fill="url(#emb-brilho)"/>' +
      '<path d="' + CONTORNO + '" fill="none" stroke="#fff" stroke-opacity=".14"/>' +
      '<path d="' + CONTORNO + '" fill="none" stroke="url(#emb-contorno)"/>' +
    '</svg>' +
    '<p class="emb-comp" data-base="75.3">' + F.esc(e.comparacao) + '</p>' +
  '</div></div>';
      return '' +
'<div class="palco">' +
  '<div class="emb-fundo"></div>' +
  '<svg class="emb-wm" viewBox="0 -120 1080 2040" aria-hidden="true">' +
    '<g class="par par-wm"><g class="emb-wm-entra"><path d="' + window.MARCA.WM + '" transform="' + WM_POS + '"/></g></g>' +
  '</svg>' +
  '<p class="so-leitor">' + F.esc(intro.join(" ")) + ' US$ ' + valor + ' ' + F.esc(e.unidade) + ' ' + F.esc(e.descricao) + '. ' + F.esc(e.comparacao || "") + '</p>' +
  '<div class="emb-cartas" aria-hidden="true">' +
    '<div class="par par-cinza"><div class="emb-carta emb-cinza"></div></div>' +
    '<div class="par par-laranja"><div class="emb-carta emb-laranja"></div></div>' +
    '<div class="par par-frente"><div class="emb-carta emb-frente">' +
      '<p class="emb-intro' + (longo ? ' emb-intro-longo' : '') + '" data-base="206.6"><span class="l"><span>' + F.esc(intro[0]) + '</span></span><span class="l"><span>' + F.esc(intro[1]) + '</span></span></p>' +
      '<p class="emb-valor' + (valor.length > 4 ? ' emb-valor-longo' : '') + '" data-base="517.4">US$ <span class="emb-num">' + valor + '</span></p>' +
      '<p class="emb-unidade" data-base="602.2">' + F.esc(e.unidade) + '</p>' +
      '<p class="emb-desc" data-base="782">' + F.esc(e.descricao) + '</p>' +
    '</div></div>' +
  '</div>' +
  pilula +
'</div>';
    },
    entrar: function (el, d) {
      Retro.contar(el, el.querySelector(".emb-num"), Number(d.embarcado.n) || 0, d.embarcado.casas || 0, 950, 1500);
    }
  });
})();
