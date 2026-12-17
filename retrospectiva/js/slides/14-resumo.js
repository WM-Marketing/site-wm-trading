/* =====================================================================
   Página 14 · Cartão-resumo
   Fundo escuro (o mesmo da página 13) com duas faixas cinza largas passando
   por trás de um cartão laranja com o resumo do ano.
   O print veio em 1084 × 1926: quadro 1080 × 1920 em escala 1,0037 × 1,0031,
   sem corte. Medidas já convertidas.
   Cartão 855,5 × 1306,8 com cantos de 40,5: degradê laranja tirado do próprio
   print (assets/img/resumo-cartao.webp, 107 × 163, liso, sem textos), contorno
   branco em degradê (forte no alto à esquerda, some no meio, volta embaixo à
   direita) e o "WM" da marca girado 90° no canto de baixo, em preto a 7,8%.
   Dados usados: cliente.nome, periodo (ano, inicio, fim), embarcado.usdMi,
   processos.total, conteineres.total, meses.pico.mes, produtos.top[0].nome,
   personalidade.nome. Item sem dado some e o resto se reorganiza.
   ===================================================================== */
(function () {
  /* faixas do fundo: traços de 86,3 encaixados nas bordas do print (erro 0,25 px),
     prolongados 1200 em linha reta nas pontas para telas mais largas */
  var FITAS = [
    "M-812.9 -720.4L-29.5 188.6C57.7 289.7 161.9 299.9 235.3 296.0C308.7 292.0 351.4 273.8 430.3 252.7C509.1 231.5 624.2 207.4 721.8 203.5C819.4 199.5 899.5 215.8 945.1 252.9C990.8 289.9 1001.9 347.8 998.3 396.8C994.7 445.9 976.3 486.0 973.9 563.7C971.6 641.4 985.3 756.6 1098.9 845.3L2045.1 1583.4",
    "M-1296.2 2099.5L-188.1 1639.1C170.8 1490.0 244.3 1516.9 300.5 1528.3C356.6 1539.6 395.4 1535.4 415.9 1551.5C436.5 1567.6 438.8 1604.0 479.3 1668.2C519.7 1732.3 598.3 1824.1 680.5 1837.1C762.7 1850.1 848.6 1784.3 895.7 1784.7C942.8 1785.2 951.1 1851.9 1134.9 1628.6L1897.4 702.0"
  ];
  var PONTA = 1200; /* trecho reto de fora do quadro no começo de cada faixa */
  /* cor das faixas: degradê próprio na diagonal do quadro (cinza, 11 paradas) */
  var FITA_CORES = [63.3, 55.1, 56.9, 58.5, 56.4, 54.6, 51.0, 39.1, 32.2, 22.6, 7.8];

  /* cartão (px do quadro) e contorno: opacidade do branco ao longo da diagonal de 150° */
  var CW = 855.53, CH = 1306.78;
  var BORDA = [.68, .47, .32, .09, .03, .02, .09, .19, .38, .7, .95];
  /* "WM" da marca no canto do cartão: origem, escala e giro, em px do cartão */
  var WM = { x: 858.42, y: 770.77, s: 1.2658, r: 90.09 };

  function fixo(txt) {
    return '<span class="rs-fixo"><span class="rs-fantasma">' + txt + '</span><span class="rs-n">' + txt + '</span></span>';
  }
  function maiuscula(s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); }
  /* "2026-01-01" → "01/01/2026" */
  function dataBR(iso) { var p = String(iso || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : ""; }
  function num(v) { return v != null && v !== "" && !isNaN(Number(v)); }
  /* degradê na direção de um ângulo CSS, em coordenadas da caixa w × h */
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
    referencia: "_referencia/14-resumo.png",

    html: function (d, F) {
      var cli = d.cliente || {}, per = d.periodo || {};
      var itens = [];
      /* valor embarcado: "US$ 62,3" numa linha e a unidade embaixo, como no print */
      if (d.embarcado && num(d.embarcado.usdMi)) {
        var v = Number(d.embarcado.usdMi);
        itens.push({ rot: "Embarquei", fim: v, casas: 1, leitor: F.milhoes(v, "US$"),
          val: '<span class="rs-linha-val">US$ ' + fixo(F.num(v, 1)) + '</span><span class="rs-linha-val">' + (v < 2 ? "milhão" : "milhões") + '</span>' });
      }
      if (d.processos && num(d.processos.total)) {
        var p = Number(d.processos.total);
        itens.push({ rot: "Processos", fim: p, casas: 0, leitor: F.num(p), val: fixo(F.num(p)) });
      }
      if (d.conteineres && num(d.conteineres.total)) {
        var c = Number(d.conteineres.total);
        itens.push({ rot: "Contêineres", fim: c, casas: 0, leitor: F.num(c), val: fixo(F.num(c)) });
      }
      if (d.meses && d.meses.pico && d.meses.pico.mes) {
        var mes = maiuscula(F.mes(d.meses.pico.mes));
        itens.push({ rot: "Mês mais intenso", leitor: mes, val: F.esc(mes) });
      }
      if (d.produtos && d.produtos.top && d.produtos.top[0] && d.produtos.top[0].nome)
        itens.push({ rot: "Produto mais tocado", leitor: d.produtos.top[0].nome, val: F.esc(d.produtos.top[0].nome), largo: true });
      if (d.personalidade && d.personalidade.nome)
        itens.push({ rot: "Personalidade", leitor: d.personalidade.nome, val: F.esc(d.personalidade.nome), largo: true, escuro: true });

      /* nas duas primeiras linhas os itens vão em dupla; um item sem par ocupa a linha toda */
      var curtos = itens.filter(function (it) { return !it.largo; }).length;
      var grade = itens.map(function (it, i) {
        var largo = it.largo || (curtos % 2 === 1 && i === curtos - 1);
        return '<div class="rs-item' + (largo ? ' rs-largo' : '') + '" style="--i:' + i + '"' +
          (it.fim != null ? ' data-fim="' + it.fim + '" data-casas="' + it.casas + '"' : '') + '>' +
          '<p class="rs-rot" data-base="30.88"><span>' + it.rot + '</span></p>' +
          '<p class="rs-val' + (it.escuro ? ' rs-escuro' : '') + '" data-base="46.97"><span>' + it.val + '</span></p>' +
        '</div>';
      }).join("");

      var leitor = ["Meu " + (per.ano || "") + " com a WM Trading", cli.nome || ""].concat(itens.map(function (it) {
        return it.rot + ": " + it.leitor;
      }));
      var datas = per.inicio && per.fim ? dataBR(per.inicio) + " a " + dataBR(per.fim) + " • " : "";
      var fitas = FITAS.map(function (c, i) { return '<path class="rs-fita" style="--f:' + i + '" d="' + c + '"/>'; }).join("");

      return '' +
'<div class="palco" style="--n:' + itens.length + '">' +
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
      '<p class="rs-wm" data-base="73.08"><span>WM Trading</span></p>' +
      (cli.nome ? '<p class="rs-cliente" data-base="46.97"><span>' + F.esc(cli.nome) + '</span></p>' : '') +
      '<i class="rs-divisor"></i>' +
      '<div class="rs-grade">' + grade + '</div>' +
      '<p class="rs-rodape" data-base="18.8"><span>' + datas + 'wmtrading.com.br</span></p>' +
    '</div>' +
  '</div>' +
  /* verso: aparece só no giro de entrada (o mesmo laranja espelhado, "WM" da marca em branco) */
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
      /* faixas se desenham a partir da borda do quadro (o trecho de fora já entra pronto) */
      var fitas = el.querySelectorAll(".rs-fita");
      for (var f = 0; f < fitas.length; f++) {
        var L = fitas[f].getTotalLength();
        fitas[f].style.strokeDasharray = L + "px " + L + "px";
        fitas[f].style.setProperty("--de", (L - PONTA) + "px");
      }
      /* números contam junto com a entrada de cada item (ver a sequência no CSS) */
      var itens = el.querySelectorAll(".rs-item[data-fim]");
      for (var i = 0; i < itens.length; i++) {
        var it = itens[i], alvo = it.querySelector(".rs-n"), k = Number(it.style.getPropertyValue("--i")) || 0;
        if (alvo) Retro.contar(el, alvo, Number(it.getAttribute("data-fim")), Number(it.getAttribute("data-casas")), 1400 + k * 110, 1500);
      }
    }
  });
})();
