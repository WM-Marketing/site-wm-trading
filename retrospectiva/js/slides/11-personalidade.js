/* =====================================================================
   Página 11 · Sua personalidade de importador
   Fundo claro com três faixas laranja (no alto, embaixo à esquerda e embaixo
   à direita), título, nome da personalidade, texto e um gráfico de duas
   barras com a linha branca que sobe e termina numa seta.
   O print veio em 1072 × 1906: quadro 1080 × 1920 em escala 0,9926, sem
   corte. Medidas já convertidas.
   Dados usados: personalidade (nome, texto, comparativo[0..1] com rótulo e
   usdMiPorMes)
   ===================================================================== */
(function () {
  /* Faixas: linha central encaixada no print (erro < 1 px), traço de 55.
     Cada caminho começa e termina 1200 fora do quadro, em linha reta, para
     continuar até a borda em telas mais largas que 9:16.
     Cor: degradê linear medido ao longo da faixa (erro médio ~1 nível). */
  var EXT = 1200;
  var FITAS = [
    { cls: "topo", curva: 1639.0,
      d: "M-783.9 -857.6L-11.9 61.1C10.7 88.0 39.3 109.6 70.8 125.0C101.5 140.0 135.0 149.1 169.0 153.3C203.1 157.4 237.7 156.6 271.7 152.0C288.6 149.6 305.5 146.3 322.1 142.3C338.0 138.5 353.7 134.1 369.5 129.6C402.5 120.2 435.5 110.9 468.8 102.6C502.0 94.3 535.5 87.0 569.3 80.9C636.0 68.8 703.6 61.1 771.4 63.1C805.7 64.1 840.1 67.6 872.9 77.5C889.5 82.4 905.7 89.0 920.7 97.6C935.6 106.1 949.3 116.7 960.6 129.3C971.9 141.9 980.7 156.6 986.8 172.4C993.0 188.4 996.5 205.6 997.6 222.8C999.8 256.3 993.4 289.6 986.8 322.6C983.4 339.4 980.0 356.2 977.6 373.0C975.1 389.9 973.5 407.0 973.0 424.1C972.1 457.7 975.2 491.4 982.9 524.1C990.7 557.4 1003.1 589.8 1021.3 618.7C1039.6 648.0 1063.7 673.9 1091.8 693.8L2070.6 1388.1",
      g: [40.4, 51.8, 738.5, 945.2],
      cores: [[0, "rgb(252,80,1)"], [.636, "rgb(252,80,0)"], [.727, "rgb(210,72,8)"], [.818, "rgb(164,64,17)"], [.909, "rgb(115,55,27)"], [1, "rgb(62,45,37)"]] },
    { cls: "esq", curva: 745.8,
      d: "M-1149.7 2045.9L-12.0 1664.2C47.3 1644.3 108.2 1629.6 170.1 1621.0C201.3 1616.8 232.7 1614.1 264.2 1614.8C295.1 1615.4 326.1 1619.4 355.6 1628.9C370.5 1633.7 385.1 1639.9 398.6 1647.9C405.4 1651.8 411.9 1656.2 418.0 1660.9C424.1 1665.7 429.9 1670.8 435.4 1676.4C457.0 1698.4 472.5 1726.0 483.8 1754.9C506.2 1812.3 512.1 1874.6 534.2 1932.2L962.7 3053.1",
      g: [66.2, 2.3, 605.8, 21.2],
      cores: [[0, "rgb(252,55,1)"], [.273, "rgb(253,68,0)"], [.545, "rgb(251,74,0)"], [.727, "rgb(252,76,1)"], [1, "rgb(251,77,1)"]] },
    { cls: "dir", curva: 343.9,
      d: "M-196.4 2578.2L814.9 1932.3C911.6 1870.5 1002.8 1800.8 1092.0 1728.8L2026.2 975.6",
      g: [1013.8, -35.4, 760.3, -26.5],
      cores: [[0, "rgb(110,43,11)"], [1, "rgb(253,81,1)"]] }
  ];
  function fita(f) {
    var total = f.curva + 2 * EXT;
    return '<linearGradient id="per-g-' + f.cls + '" gradientUnits="userSpaceOnUse" x1="' + f.g[0] + '" y1="' + f.g[1] + '" x2="' + f.g[2] + '" y2="' + f.g[3] + '">' +
        f.cores.map(function (c) { return '<stop offset="' + c[0] + '" stop-color="' + c[1] + '"/>'; }).join("") +
      '</linearGradient>' +
      '<path class="per-fita per-fita-' + f.cls + '" d="' + f.d + '" stroke="url(#per-g-' + f.cls + ')"' +
        ' style="--total:' + (total + 2) + ';--ini:' + (f.curva + EXT) + ';--meio:' + EXT + '"/>';
  }
  function fitas(cls, lista) {
    return '<div class="per-fitas per-fitas-' + cls + '" aria-hidden="true"><svg viewBox="0 0 1080 1920">' +
      lista.map(fita).join("") + '</svg></div>';
  }

  /* ---------- gráfico ----------
     Barras de 388 com vão de 25,6, base a 1371, cantos de 80 (o de baixo, do
     lado de onde a linha sai, é reto). A maior mede 466,5; a outra é
     proporcional ao valor com um piso de 7,22% (no print, 4,4 × 7,2 dá
     298,2 de altura, e não 285). */
  var BASE = 1371, ALT = 466.5, PISO = .0722;
  var X1 = 140.7, X2 = 554.3, LARG = 388;
  /* Linha branca de 9 medida no print, presa às barras:
     sai do canto de baixo da 1ª barra, sobe até 59,73% da altura dela,
     segue reta e sobe de novo até 38,55 acima do canto de cima da 2ª,
     onde a seta (dois braços de 61,6) fecha em ângulo reto.
     Se o valor cair, o desenho todo é espelhado e a seta aponta para baixo. */
  function linha(h1, h2, cai) {
    var cx = (X1 + X2 + LARG) / 2;
    var baixa = cai ? h2 : h1, alta = cai ? h1 : h2;
    var nivel = BASE - .5973 * baixa;
    var pts = [
      [X1, BASE - .9],
      [X1 + .5691 * LARG, nivel],
      [X2 + .2268 * LARG, nivel],
      [X2 + LARG - .54, BASE - alta - 38.55]
    ];
    if (cai) pts = pts.map(function (p) { return [2 * cx - p[0], p[1]]; }).reverse();
    var ponta = pts[3], braco = 61.6;
    var d = "M" + pts.map(function (p) { return p[0].toFixed(2) + " " + p[1].toFixed(2); }).join("L");
    var seta = "M" + (ponta[0] - braco).toFixed(2) + " " + ponta[1].toFixed(2) +
      "H" + ponta[0].toFixed(2) + "V" + (ponta[1] + (cai ? -braco : braco)).toFixed(2);
    return '<svg class="per-linha" viewBox="0 0 1080 1920" aria-hidden="true">' +
      '<path class="per-traco" pathLength="1" d="' + d + '"/>' +
      '<path class="per-seta" d="' + seta + '"/>' +
    '</svg>';
  }

  function fixo(txt) {
    return '<span class="per-fixo"><span class="per-fantasma">' + txt + '</span><span class="per-n">' + txt + '</span></span>';
  }

  Retro.slide("personalidade", {
    referencia: "_referencia/11-personalidade.png",
    tema: "claro",
    barraContorno: true,  // a faixa de cima passa por baixo da barra de progresso

    html: function (d, F) {
      var p = d.personalidade || {};
      var comp = (p.comparativo || []).filter(function (c) {
        return c && c.usdMiPorMes != null && c.usdMiPorMes !== "" && !isNaN(Number(c.usdMiPorMes)) && Number(c.usdMiPorMes) >= 0;
      }).slice(0, 2);
      var maior = comp.length === 2 ? Math.max(Number(comp[0].usdMiPorMes), Number(comp[1].usdMiPorMes)) : 0;
      var temGrafico = maior > 0;

      var leitor = ["Sua personalidade de importador: " + (p.nome || "") + ".", p.texto || ""];
      var grafico = "";
      if (temGrafico) {
        var v = comp.map(function (c) { return Number(c.usdMiPorMes); });
        var h = v.map(function (x) { return ALT * (PISO + (1 - PISO) * x / maior); });
        var cai = v[1] < v[0];
        grafico = '<div class="per-grafico' + (cai ? " per-cai" : "") + '" aria-hidden="true">' +
          comp.map(function (c, i) {
            var x = i ? X2 : X1, val = v[i];
            leitor.push(c.rotulo + ": US$ " + F.num(val, 1) + (val < 2 ? " milhão" : " milhões") + " por mês.");
            return '<div class="per-barra" style="--i:' + i + ';--x:' + x + ';--h:' + h[i].toFixed(2) + '"><i></i></div>' +
              '<p class="per-rotulo" style="--i:' + i + ';--x:' + x + '" data-base="1445.85"><span>' + F.esc(c.rotulo) + '</span></p>' +
              '<p class="per-valor" style="--i:' + i + ';--x:' + x + '" data-base="1494.66" data-fim="' + val + '"><span>US$ ' +
                fixo(F.num(val, 1)) + (val < 2 ? " milhão" : " milhões") + '/mês</span></p>';
          }).join("") +
          linha(h[0], h[1], cai) +
        '</div>';
      }

      return '' +
'<div class="palco' + (temGrafico ? "" : " per-sem-grafico") + '">' +
  '<div class="per-fundo" aria-hidden="true"></div>' +
  fitas("topo", [FITAS[0]]) +
  fitas("base", [FITAS[1], FITAS[2]]) +
  '<p class="so-leitor">' + F.esc(leitor.join(" ")) + '</p>' +
  '<div class="per-topo" aria-hidden="true">' +
    '<p class="per-titulo" data-base="33.6"><span>Sua personalidade de importador</span></p>' +
    '<div class="per-nome-par"><p class="per-nome" data-base="84"><span>' + F.esc(p.nome || "") + '</span></p></div>' +
    '<p class="per-texto" data-base="32.7"><span>' + F.esc(p.texto || "") + '</span></p>' +
  '</div>' +
  grafico +
'</div>';
    },

    entrar: function (el) {
      /* nome comprido: diminui (sem mudar a linha de base) até caber na largura do texto */
      var par = el.querySelector(".per-nome-par"), nome = el.querySelector(".per-nome > span");
      function ajustar() {
        var w = nome.offsetWidth, max = par.clientWidth;
        par.style.setProperty("--k", w > max && w ? (max / w).toFixed(4) : 1);
      }
      ajustar();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustar);

      /* valores contam junto com a subida de cada barra (ver a sequência no CSS) */
      var valores = el.querySelectorAll(".per-valor");
      for (var i = 0; i < valores.length; i++) {
        Retro.contar(el, valores[i].querySelector(".per-n"), Number(valores[i].getAttribute("data-fim")), 1, 1000 + i * 150, 1300);
      }
    }
  });
})();
