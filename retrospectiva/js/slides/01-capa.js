/* =====================================================================
   Página 1 · Capa
   Layout montado sobre o print (1044 × 1856). Coordenadas em px do print.
   Dados usados: periodo (ano, inicio, fim) e cliente (logo, nome, clienteDesde)
   ===================================================================== */
(function () {
  /* "WM" do padrão oficial (js/marca.js), usado girado atrás do 6 */
  var WM = window.MARCA.WM;
  /* "WM" girado 90° (pés do W encostados em x = 720), escala tirada do print */
  var W_POS = "translate(2156.5 47.2) rotate(90) scale(8.4)";
  /* faixa vermelha paralela logo abaixo do 6 */
  var FAIXA = "720,1408 1110,1548 1110,1693 720,1553";

  Retro.slide("capa", {
    referencia: "_referencia/01-capa.png",
    semBarra: true,

    html: function (d, F) {
      var ano = String(d.periodo.ano);
      var a = ano.charAt(2), b = ano.charAt(3);       // "2" e "6"
      var c = d.cliente;

      return '' +
'<div class="capa-fundo"></div>' +
'<div class="palco">' +
  '<svg class="capa-arte" viewBox="0 0 1044 1856" aria-hidden="true">' +
    '<defs>' +
      /* degradês dos números (amostrados do print) */
      '<linearGradient id="capa-g1" gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="600" y2="950">' +
        '<stop offset="0" stop-color="#321A15"/><stop offset=".2" stop-color="#5A2A1F"/>' +
        '<stop offset=".5" stop-color="#B03D1D"/><stop offset=".8" stop-color="#CC3D16"/><stop offset="1" stop-color="#D8431A"/>' +
      '</linearGradient>' +
      '<linearGradient id="capa-g2" gradientUnits="userSpaceOnUse" x1="450" y1="650" x2="1000" y2="1520">' +
        '<stop offset="0" stop-color="#B1330C"/><stop offset=".3" stop-color="#CF3B0D"/>' +
        '<stop offset=".55" stop-color="#93300F"/><stop offset=".8" stop-color="#4A1E12"/><stop offset="1" stop-color="#231510"/>' +
      '</linearGradient>' +
      /* luz que passeia devagar por dentro dos números */
      '<radialGradient id="capa-luz" gradientUnits="userSpaceOnUse" cx="420" cy="980" r="420">' +
        '<stop offset="0" stop-color="#FF7A2E" stop-opacity=".55"/><stop offset="1" stop-color="#FF7A2E" stop-opacity="0"/>' +
        '<animate attributeName="cx" values="420;760;560;300;420" dur="14s" repeatCount="indefinite"/>' +
        '<animate attributeName="cy" values="980;760;1300;1060;980" dur="14s" repeatCount="indefinite"/>' +
      '</radialGradient>' +
      /* "W" do fundo. O degradê "capa-gw" está nas coordenadas da forma ANTES de girar:
         o x da forma vira a altura na tela (y = 47,2 + 8,4·x). Transparente no alto,
         leve tom laranja no meio e vermelho a partir de y ≈ 1520. */
      '<linearGradient id="capa-gw" gradientUnits="userSpaceOnUse" x1="71.8" y1="0" x2="175.3" y2="0">' +
        '<stop offset="0" stop-color="#F98450" stop-opacity="0"/><stop offset=".287" stop-color="#F98450" stop-opacity=".14"/>' +
        '<stop offset=".908" stop-color="#F98450" stop-opacity=".14"/><stop offset="1" stop-color="#FB291C"/>' +
      '</linearGradient>' +
      /* borda esquerda das formas vermelhas, mais clara (como no print) */
      '<linearGradient id="capa-borda" gradientUnits="userSpaceOnUse" x1="720" y1="0" x2="860" y2="0">' +
        '<stop offset="0" stop-color="#FD8F60" stop-opacity=".75"/><stop offset="1" stop-color="#FD8F60" stop-opacity="0"/>' +
      '</linearGradient>' +
      '<clipPath id="capa-clip-w">' +
        '<path d="' + WM + '" transform="' + W_POS + '"/><polygon points="' + FAIXA + '"/>' +
      '</clipPath>' +
      '<text id="capa-t1" class="capa-num" x="-133.1" y="1165.4">' + a + '</text>' +
      '<text id="capa-t2" class="capa-num" x="354.9" y="1528.4">' + b + '</text>' +
    '</defs>' +

    '<g class="par par-w"><g class="capa-w">' +
      '<path d="' + WM + '" fill="url(#capa-gw)" transform="' + W_POS + '"/>' +
      '<polygon points="' + FAIXA + '" fill="#FB3A22"/>' +
      '<rect x="720" y="1380" width="140" height="1100" fill="url(#capa-borda)" clip-path="url(#capa-clip-w)"/>' +
    '</g></g>' +

    '<g class="par par-1"><g class="flutua flutua-1"><g class="capa-n capa-n1">' +
      '<use href="#capa-t1" fill="url(#capa-g1)"/><use href="#capa-t1" fill="url(#capa-luz)"/>' +
    '</g></g></g>' +
    '<g class="par par-2"><g class="flutua flutua-2"><g class="capa-n capa-n2">' +
      '<use href="#capa-t2" fill="url(#capa-g2)"/><use href="#capa-t2" fill="url(#capa-luz)"/>' +
    '</g></g></g>' +

    '<g class="capa-seta">' +
      '<line class="seta-linha" x1="0" y1="1682" x2="814" y2="1682" pathLength="1"/>' +
      '<line class="seta-brilho" x1="0" y1="1682" x2="814" y2="1682" pathLength="1"/>' +
      '<polyline class="seta-ponta" points="801,1670 813,1682 801,1694"/>' +
    '</g>' +
  '</svg>' +

  '<p class="capa-sobre">Retrospectiva WM</p>' +
  '<h1 class="capa-titulo">' +
    '<span class="l"><span>Seu</span></span>' +
    '<span class="l"><span>' + ano + '</span></span>' +
    '<span class="l"><span>com</span></span>' +
    '<span class="l"><span>a <b>WM</b></span></span>' +
  '</h1>' +
  '<img class="capa-logo" src="' + F.esc(c.logo) + '" alt="' + F.esc(c.nome) + '" style="--h:' + (Number(c.logoAltura) || 44) + '">' +
  '<i class="capa-linha"></i>' +
  '<p class="capa-periodo"><span>' + F.dataCurta(d.periodo.inicio) + '</span><span>a ' + F.dataCurta(d.periodo.fim) + '</span></p>' +
  '<p class="capa-desde">Juntos desde ' + F.mesAno(c.clienteDesde) + '</p>' +
  '<p class="capa-arraste">arraste para ver</p>' +
'</div>' +
'<div class="capa-grao"></div>';
    }
  });
})();
