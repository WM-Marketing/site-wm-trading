/* Página "resumo" · versão para vários clientes (22/12/2026) */
(function () {
  var FITAS = [
    "M-812.9 -720.4L-29.5 188.6C57.7 289.7 161.9 299.9 235.3 296.0C308.7 292.0 351.4 273.8 430.3 252.7C509.1 231.5 624.2 207.4 721.8 203.5C819.4 199.5 899.5 215.8 945.1 252.9C990.8 289.9 1001.9 347.8 998.3 396.8C994.7 445.9 976.3 486.0 973.9 563.7C971.6 641.4 985.3 756.6 1098.9 845.3L2045.1 1583.4",
    "M-1296.2 2099.5L-188.1 1639.1C170.8 1490.0 244.3 1516.9 300.5 1528.3C356.6 1539.6 395.4 1535.4 415.9 1551.5C436.5 1567.6 438.8 1604.0 479.3 1668.2C519.7 1732.3 598.3 1824.1 680.5 1837.1C762.7 1850.1 848.6 1784.3 895.7 1784.7C942.8 1785.2 951.1 1851.9 1134.9 1628.6L1897.4 702.0"
  ];
  var PONTA = 1200;
  var FITA_CORES = [63.3, 55.1, 56.9, 58.5, 56.4, 54.6, 51.0, 39.1, 32.2, 22.6, 7.8];
  var CW = 855.53, CH = 1306.78;
  var BORDA = [.68, .47, .32, .09, .03, .02, .09, .19, .38, .7, .95];
  var WM = { x: 858.42, y: 770.77, s: 1.2658, r: 90.09 };
  function fixo(txt) {
    return '<span class="rs-fixo"><span class="rs-fantasma">' + txt + '</span><span class="rs-n">' + txt + '</span></span>';
  }
  function maiuscula(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
  function dataBR(iso) { var p = String(iso || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : ""; }
  function num(v) { return v != null && v !== "" && !isNaN(Number(v)); }
  function vetor(graus, w, h) {
    var t = graus * Math.PI / 180, dx = Math.sin(t), dy = -Math.cos(t), L = Math.abs(w * dx) + Math.abs(h * dy);
    return 'x1="' + (w / 2 - dx * L / 2).toFixed(2) + '" y1="' + (h / 2 - dy * L / 2).toFixed(2) +
           '" x2="' + (w / 2 + dx * L / 2).toFixed(2) + '" y2="' + (h / 2 + dy * L / 2).toFixed(2) + '"';
  }
  function paradas(lista, cor) {
    return lista.map(function (v, i) {
      return '<stop offset="' + (i / (lista.length - 1)).toFixed(2) + '" ' + cor(v) + '/>';
    }).join("");
  }
  Retro.slide("resumo", {
    html: function (d, F) {
      var cli = d.cliente || {}, per = d.periodo || {};
      var R = d.resumo || {}, denso = !!R.denso;
      var itens = (R.itens || []).map(function (it) {
        if (it.tipo === "usd") return { rot: it.rot, fim: it.n, casas: it.casas, leitor: "US$ " + F.num(it.n, it.casas) + " " + it.unid,
          val: '<span class="rs-linha-val">US$ ' + fixo(F.num(it.n, it.casas)) + '</span><span class="rs-linha-val">' + F.esc(it.unid) + '</span>' };
        if (it.tipo === "num") return { rot: it.rot, fim: it.n, casas: it.casas || 0, leitor: F.num(it.n, it.casas || 0) + (it.suf || ""),
          val: fixo(F.num(it.n, it.casas || 0)) + F.esc(it.suf || "") };
        return { rot: it.rot, leitor: it.v, val: F.esc(it.v), largo: !!it.largo, escuro: !!it.escuro };
      });
      var curtos = itens.filter(function (it) { return !it.largo; }).length;
      var grade = itens.map(function (it, i) {
        var largo = it.largo || (curtos % 2 === 1 && i === curtos - 1);
        return '<div class="rs-item' + (largo ? ' rs-largo' : '') + '" style="--i:' + i + '"' +
          (it.fim != null ? ' data-fim="' + it.fim + '" data-casas="' + it.casas + '"' : '') + '>' +
          '<p class="rs-rot" data-base="' + (denso ? 26.5 : 30.88) + '"><span>' + F.esc(it.rot) + '</span></p>' +
          '<p class="rs-val' + (it.escuro ? ' rs-escuro' : '') + '" data-base="' + (denso ? 38.6 : 46.97) + '"><span>' + it.val + '</span></p>' +
        '</div>';
      }).join("");
      var leitor = ["Meu " + (per.ano || "") + " com a WM Trading", cli.nome || ""].concat(itens.map(function (it) {
        return it.rot + ": " + it.leitor;
      }));
      var datas = per.inicio && per.fim ? dataBR(per.inicio) + " a " + dataBR(per.fim) + " • " : "";
      var fitas = FITAS.map(function (c, i) { return '<path class="rs-fita" style="--f:' + i + '" d="' + c + '"/>'; }).join("");
      return '' +
'<div class="palco' + (denso ? ' rs-denso' : '') + '" style="--n:' + itens.length + '">' +
  '<div class="rs-fundo" aria-hidden="true"></div>' +
  '<svg class="rs-fitas" viewBox="0 0 1080 1920" aria-hidden="true">' +
    '<linearGradient id="rs-grad-fita" gradientUnits="userSpaceOnUse" ' + vetor(150.64, 1080, 1920) + '>' +
      paradas(FITA_CORES, function (v) { return 'stop-color="rgb(' + v + ',' + v + ',' + v + ')"'; }) + '</linearGradient>' +
    fitas +
  '</svg>' +
  '<p class="so-leitor">' + F.esc(leitor.join(". ")) + '.</p>' +
  '<div class="rs-cena" aria-hidden="true"><div class="rs-inclina"><div class="rs-entra"><div class="rs-cartao">' +
    '<div class="rs-cartao-fundo"></div>' +
    '<svg class="rs-cartao-wm" viewBox="0 0 ' + CW + ' ' + CH + '">' +
      '<path d="' + window.MARCA.WM + '" transform="translate(' + WM.x + ' ' + WM.y + ') rotate(' + WM.r + ') scale(' + WM.s + ')"/></svg>' +
    '<div class="rs-brilho"></div>' +
    '<svg class="rs-contorno" viewBox="0 0 ' + CW + ' ' + CH + '">' +
      '<linearGradient id="rs-grad-borda" gradientUnits="userSpaceOnUse" ' + vetor(150, CW, CH) + '>' +
        paradas(BORDA, function (v) { return 'stop-color="#fff" stop-opacity="' + v + '"'; }) + '</linearGradient>' +
      '<rect x=".75" y=".75" width="' + (CW - 1.5) + '" height="' + (CH - 1.5) + '" rx="39.75"/></svg>' +
    '<div class="rs-conteudo">' +
      '<p class="rs-meu" data-base="33.6"><span>Meu ' + F.esc(per.ano || "") + ' com a</span></p>' +
      '<p class="rs-wm" data-base="' + (denso ? 60.5 : 73.08) + '"><span>WM Trading</span></p>' +
      (cli.nome ? '<p class="rs-cliente" data-base="' + (denso ? 38.6 : 46.97) + '"><span>' + F.esc(cli.nome) + '</span></p>' : '') +
      (R.conceito ? '<p class="rs-conceito" data-base="26.5"><span>' + F.esc(R.conceito) + '</span></p>' : '') +
      '<i class="rs-divisor"></i>' +
      '<div class="rs-grade">' + grade + '</div>' +
      '<p class="rs-rodape" data-base="18.8"><span>' + datas + 'wmtrading.com.br</span></p>' +
    '</div>' +
  '</div>' +
  '<div class="rs-verso">' +
    '<div class="rs-cartao-fundo"></div>' +
    '<div class="rs-verso-marca">' +
      '<svg viewBox="0 0 607.305 171.216"><path d="' + window.MARCA.WM + '"/></svg>' +
      '<p>Retrospectiva ' + F.esc(per.ano || "") + '</p>' +
    '</div>' +
    '<svg class="rs-contorno" viewBox="0 0 ' + CW + ' ' + CH + '">' +
      '<rect x=".75" y=".75" width="' + (CW - 1.5) + '" height="' + (CH - 1.5) + '" rx="39.75"/></svg>' +
  '</div>' +
  '</div></div></div>' +
'</div>';
    },
    entrar: function (el) {
      var fitas = el.querySelectorAll(".rs-fita");
      for (var f = 0; f < fitas.length; f++) {
        var L = fitas[f].getTotalLength();
        fitas[f].style.strokeDasharray = L + "px " + L + "px";
        fitas[f].style.setProperty("--de", (L - PONTA) + "px");
      }
      var itens = el.querySelectorAll(".rs-item[data-fim]");
      for (var i = 0; i < itens.length; i++) {
        var it = itens[i], alvo = it.querySelector(".rs-n"), k = Number(it.style.getPropertyValue("--i")) || 0;
        if (alvo) Retro.contar(el, alvo, Number(it.getAttribute("data-fim")), Number(it.getAttribute("data-casas")), 1400 + k * 110, 1500);
      }
    }
  });
})();
