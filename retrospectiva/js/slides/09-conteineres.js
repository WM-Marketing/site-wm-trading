/* Página "conteineres" · versão para vários clientes (22/12/2026) */
(function () {
  var WM = { tx: -604.2, ty: -53.87, s: 3.1542 }, WM_L = 607.305, WM_A = 171.216;
  function marca() {
    return '<div class="cnt-wm" aria-hidden="true" style="--x:' + WM.tx + ';--y:' + WM.ty +
        ';--w:' + (WM_L * WM.s).toFixed(2) + ';--h:' + (WM_A * WM.s).toFixed(2) + '"><div class="cnt-wm-entra">' +
      '<svg viewBox="0 0 ' + WM_L + ' ' + WM_A + '">' +
        '<linearGradient id="cnt-grad-wm" gradientUnits="userSpaceOnUse" x1="0" y1="13.8" x2="0" y2="170.216">' +
          '<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".0897"/></linearGradient>' +
        '<path d="' + window.MARCA.WM + '" fill="url(#cnt-grad-wm)"/>' +
      '</svg></div></div>';
  }
  function borda(i) {
    return '<svg class="cnt-borda" viewBox="0 0 380 200" preserveAspectRatio="none" aria-hidden="true">' +
      '<linearGradient id="cnt-borda-' + i + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#fff" stop-opacity=".46"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/>' +
        '<stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient>' +
      '<rect x=".5" y=".5" width="379" height="199" rx="37.5" fill="none" stroke="url(#cnt-borda-' + i + ')" stroke-width="1"/></svg>';
  }
  function fixo(txt, cls) {
    return '<span class="cnt-fixo"><span class="cnt-fantasma">' + txt + '</span><span class="' + cls + '">' + txt + '</span></span>';
  }
  /* carga a granel (conteineres.imagem = "navio"): navio visto de cima, print de 23/12 */
  function navio(c, F) {
    var t = c.total, n = F.num(t.n, t.casas), suf = (t.suf || "").trim();
    /* largura estimada do número em 160 px; acima de 330 encostaria no navio */
    var larg = n.replace(/[^0-9]/g, "").length * 90 + (/[.,]/.test(n) ? 40 : 0) + (suf ? 10 + suf.length * 36 : 0);
    var extras = [c.linhaVar, c.linhaTipo].concat((c.cartoes || []).map(function (k) { return F.num(k.n, k.casas) + (k.suf || "") + " " + k.rot; })).filter(Boolean);
    /* "de" e a unidade não ficam sozinhos no fim ou no começo da linha */
    function linha(x) { return F.esc(x).replace(/ de /g, " de\u00a0").replace(/(\d) (?=(t|mil|m³)( |$))/g, "$1\u00a0"); }
    function wm(cls) {
      return '<svg class="cnt-nv-wm ' + cls + '" viewBox="0 0 ' + WM_L + ' ' + WM_A + '"><path d="' + window.MARCA.WM + '"/></svg>';
    }
    return '' +
'<div class="palco cnt-navio">' +
  '<div class="cnt-nv-mar" aria-hidden="true"><img src="assets/img/mar-escuro.webp" alt="" draggable="false"></div>' +
  '<div class="cnt-nv-marcas" aria-hidden="true">' + wm("cnt-nv-wm-alto") + wm("cnt-nv-wm-baixo") + '</div>' +
  '<p class="so-leitor">' + F.esc(c.sub1 + ": " + n + (t.suf || "") + " " + c.sub2 + ". " + extras.map(function (x) { return x + "."; }).join(" ")) + '</p>' +
  '<div class="cnt-camada cnt-nv-par" aria-hidden="true"><div class="cnt-camada cnt-nv-chega"><img class="cnt-nv-img" src="assets/img/navio-granel.webp" alt="" draggable="false"></div></div>' +
  '<div class="cnt-camada cnt-nv-esq" aria-hidden="true">' +
    '<p class="cnt-nv-sub1" data-base="515.6"><span>' + F.esc(c.sub1).replace(" a granel", "<br>a granel") + '</span></p>' +
    '<p class="cnt-nv-total" data-base="784" style="--cabe:' + Math.min(1, 330 / larg).toFixed(3) + '"><span>' + fixo(n, "cnt-n-total") + (suf ? '<small>' + F.esc(suf) + '</small>' : '') + '</span></p>' +
    '<svg class="cnt-seta cnt-nv-seta" viewBox="0 0 1080 1920">' +
      '<path class="cnt-seta-diag" pathLength="1" d="M149.5 962 298 1108.6"/>' +
      '<path class="cnt-seta-braco" pathLength="1" d="M298.4 1108.6V921"/>' +
      '<path class="cnt-seta-braco" pathLength="1" d="M298.4 1108.6H109.6"/>' +
    '</svg>' +
  '</div>' +
  '<div class="cnt-nv-dir" aria-hidden="true">' +
    '<p class="cnt-nv-sub2" data-base="46"><span>' + F.esc(c.sub2) + '</span></p>' +
    (extras.length ? '<div class="cnt-nv-risco"></div>' : '') +
    extras.map(function (x, i) { return '<p class="cnt-nv-extra" style="--i:' + i + '" data-base="33"><span>' + linha(x) + '</span></p>'; }).join("") +
  '</div>' +
'</div>';
  }
  Retro.slide("conteineres", {
    html: function (d, F) {
      var c = d.conteineres || {}, carga = c.modo === "carga", t = c.total;
      if (c.imagem === "navio") return navio(c, F);
      var comImg = !carga || c.imagem === true;
      var totalTxt = F.num(t.n, t.casas) + (t.suf || ""), longo = totalTxt.length > 5;
      var cartoes = (c.cartoes || []).map(function (k, i) {
        return '<div class="cnt-cartao" style="--i:' + i + '">' + borda(i) +
          '<div class="cnt-cartao-txt">' +
            '<p class="cnt-cartao-n" data-base="53.76"><span>' + fixo(F.num(k.n, k.casas), "cnt-n-c" + i) + F.esc(k.suf || "") + '</span></p>' +
            '<p class="cnt-cartao-rot" data-base="24.16"><span>' + F.esc(k.rot) + '</span></p>' +
          '</div></div>';
      }).join("");
      var leitor = c.sub1 + ": " + totalTxt + " " + c.sub2 + ". " + (c.linhaVar ? c.linhaVar + ". " : "") + (c.linhaTipo ? c.linhaTipo + ". " : "") +
        (c.cartoes || []).map(function (k) { return F.num(k.n, k.casas) + (k.suf || "") + " " + k.rot + "."; }).join(" ");
      return '' +
'<div class="palco' + (comImg ? '' : ' cnt-carga') + '">' +
  '<div class="cnt-fundo" aria-hidden="true"></div>' +
  marca() +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  '<div class="cnt-camada cnt-par-carga" aria-hidden="true"><div class="cnt-camada cnt-desce"><div class="cnt-camada cnt-balanco">' +
    (comImg ? '<i class="cnt-cabo"></i><i class="cnt-cabo cnt-cabo-2"></i>' +
      '<img class="cnt-img" src="assets/img/conteiner.webp" alt="" draggable="false">' : '') +
    '<div class="cnt-camada cnt-conteudo">' +
      '<p class="cnt-sub1" data-base="672"><span>' + F.esc(c.sub1) + '</span></p>' +
      '<p class="cnt-total' + (longo ? " cnt-longo" : "") + '" data-base="827.9"><span>' + fixo(F.num(t.n, t.casas), "cnt-n-total") + F.esc(t.suf || "") + '</span></p>' +
      '<p class="cnt-sub2" data-base="897"><span>' + F.esc(c.sub2) + '</span></p>' +
      '<svg class="cnt-seta" viewBox="0 0 1080 1920" aria-hidden="true">' +
        '<path class="cnt-seta-diag" pathLength="1" d="M921.3 644.7 758 808"/>' +
        '<path class="cnt-seta-braco" pathLength="1" d="M757.7 809.4V649.1"/>' +
        '<path class="cnt-seta-braco" pathLength="1" d="M757.7 809.4H917.2"/>' +
      '</svg>' +
    '</div>' +
  '</div></div></div>' +
  ((c.linhaVar || c.linhaTipo) ? '<div class="cnt-info' + (c.linhaVar && c.linhaTipo ? '' : ' cnt-so1') + '" aria-hidden="true">' +
    (c.linhaVar ? '<p class="cnt-linha1" data-base="34.92"><span>' + F.esc(c.linhaVar) + '</span></p>' : '') +
    (c.linhaVar && c.linhaTipo ? '<div class="cnt-divisa"></div>' : '') +
    (c.linhaTipo ? '<p class="cnt-linha2" data-base="34.92"><span>' + F.esc(c.linhaTipo) + '</span></p>' : '') +
  '</div>' : '') +
  (cartoes ? '<div class="cnt-cartoes' + ({ 1: ' cnt-um', 3: ' cnt-tres' }[(c.cartoes || []).length] || '') + '" aria-hidden="true">' + cartoes + '</div>' : '') +
'</div>';
    },
    entrar: function (el, d) {
      var c = d.conteineres || {};
      Retro.contar(el, el.querySelector(".cnt-n-total"), Number(c.total.n) || 0, c.total.casas || 0, 1350, 1300);
      if (c.imagem === "navio") return;
      (c.cartoes || []).forEach(function (k, i) {
        Retro.contar(el, el.querySelector(".cnt-n-c" + i), Number(k.n) || 0, k.casas || 0, 2350 + i * 120, 1200);
      });
    }
  });
})();
