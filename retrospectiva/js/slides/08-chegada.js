/* =====================================================================
   Página 8 · Onde sua carga chegou
   Lista dos portos/aeroportos de chegada (até 5) com o nº de processos,
   e o rodapé com a parte por mar e os embarques aéreos.
   O print veio em 1068 × 1890: é o quadro de 1080 × 1920 em escala 0,9923,
   cortado (x + 4,46; y + 7,6). Medidas já convertidas.
   Dados usados: chegada (locais, pctMaritimo, embarquesAereos)
   ===================================================================== */
(function () {
  var MAX = 5; // o print tem 5 linhas; com mais locais, ficam os 5 maiores

  /* "WM" da marca (js/marca.js) em cinza claro, cortado no alto (à direita) e
     embaixo (à esquerda). Posição e escala medidas no print (erro < 1 px).
     Cada um é um SVG do tamanho do desenho (607,3 × 171,2 × escala), preso ao
     canto da tela em que é cortado (--sobra-x/--sobra-y), para continuar
     cortado igual em telas mais compridas ou mais largas que 9:16.
     O degradê do preenchimento segue a diagonal do quadro, 250 no canto de cima
     → 213,8 no de baixo; o gradiente fica no sistema do desenho (conta pela escala). */
  var WM_L = 607.305, WM_A = 171.216;
  var MARCAS = [
    { cls: "topo", tx: 205.44, ty: -28.01, s: 2.1233 },
    { cls: "base", tx: -388.88, ty: 1640.59, s: 2.1213 }
  ];
  function marca(m) {
    var x1 = -m.tx / m.s, y1 = -m.ty / m.s, x2 = (1080 - m.tx) / m.s, y2 = (1920 - m.ty) / m.s;
    return '<div class="chg-wm chg-wm-' + m.cls + '" aria-hidden="true" style="--x:' + m.tx + ';--y:' + m.ty +
        ';--w:' + (WM_L * m.s).toFixed(2) + ';--h:' + (WM_A * m.s).toFixed(2) + '">' +
      '<div class="chg-wm-entra"><div class="chg-wm-mare">' +
        '<svg viewBox="0 0 ' + WM_L + ' ' + WM_A + '">' +
          '<linearGradient id="chg-grad-' + m.cls + '" gradientUnits="userSpaceOnUse" x1="' + x1.toFixed(3) + '" y1="' + y1.toFixed(3) +
            '" x2="' + x2.toFixed(3) + '" y2="' + y2.toFixed(3) + '">' +
            '<stop offset="0" stop-color="rgb(249.98,249.98,249.98)"/><stop offset="1" stop-color="rgb(213.83,213.83,213.83)"/></linearGradient>' +
          '<path d="' + window.MARCA.WM + '" fill="url(#chg-grad-' + m.cls + ')"/>' +
        '</svg>' +
      '</div></div>' +
    '</div>';
  }

  /* número que conta sem mexer a largura: o fantasma guarda o espaço do valor final */
  function fixo(txt, cls) {
    return '<span class="chg-fixo"><span class="chg-fantasma">' + txt + '</span><span class="' + cls + '">' + txt + '</span></span>';
  }
  function casas(v) { return Math.round(v * 10) % 10 === 0 ? 0 : 1; }
  function locais(c) {
    return (c.locais || []).slice().sort(function (a, b) { return (b.processos || 0) - (a.processos || 0); }).slice(0, MAX);
  }

  Retro.slide("chegada", {
    tema: "claro",
    referencia: "_referencia/08-chegada.png",

    html: function (d, F) {
      var c = d.chegada || {}, lista = locais(c);
      var pct = Number(c.pctMaritimo) || 0, aereos = Number(c.embarquesAereos) || 0;

      /* rodapé: "99,1% por mar e 14 embarques aéreos" (cada parte some se for zero) */
      var partes = [], partesLeitor = [];
      if (pct > 0) {
        partes.push('<b>' + fixo(F.num(pct, casas(pct)), "chg-n-mar") + '%</b> por mar');
        partesLeitor.push(F.num(pct, casas(pct)) + "% por mar");
      }
      if (aereos > 0) {
        var emb = aereos === 1 ? " embarque aéreo" : " embarques aéreos";
        partes.push('<b>' + fixo(F.num(aereos), "chg-n-aereo") + '</b>' + emb);
        partesLeitor.push(F.num(aereos) + emb);
      }

      var leitor = "Onde sua carga chegou: processos por porto ou aeroporto de chegada no Brasil. " +
        lista.map(function (l) { return l.nome + ": " + F.num(l.processos) + "."; }).join(" ") +
        (partesLeitor.length ? " " + partesLeitor.join(" e ") + "." : "");

      /* linha: 163 de altura, risco de 2 px no fim. Nome e número centralizados na
         linha como no print (a base do número fica 3,2 px abaixo da do nome). */
      var linhas = lista.map(function (l, i) {
        var nome = String(l.nome), longo = nome.length > 24; // nome comprido: letra menor, até 2 linhas
        return '<div class="chg-linha' + (longo ? " chg-longo" : "") + '" style="--i:' + i + '">' +
          '<p class="chg-nome" data-base="' + (longo ? "35.6" : "44.5") + '"><span>' + F.esc(nome) + '</span></p>' +
          '<p class="chg-num" data-base="50.24"><span>' + fixo(F.num(l.processos), "chg-n") + '</span></p>' +
          '<i class="chg-risco"></i>' +
        '</div>';
      }).join("");

      return '' +
'<div class="palco">' +
  '<div class="chg-fundo" aria-hidden="true"></div>' +
  MARCAS.map(marca).join("") +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  '<div class="chg-topo" aria-hidden="true">' +
    '<p class="chg-titulo" data-base="454.87"><span>Onde sua carga chegou</span></p>' +
    '<p class="chg-sub" data-base="516.85"><span>processos por porto ou aeroporto de chegada no Brasil</span></p>' +
  '</div>' +
  '<div class="chg-lista" aria-hidden="true" style="--n:' + lista.length + '">' + linhas +
    (partes.length ? '<div class="chg-rodape-caixa"><p class="chg-rodape" data-base="33.6">' + partes.join(" e ") + '</p></div>' : '') +
  '</div>' +
'</div>';
    },

    entrar: function (el, d) {
      var c = d.chegada || {}, lista = locais(c);
      var ns = el.querySelectorAll(".chg-n");
      /* cada número conta enquanto o risco da linha dele corre (ver o CSS: .55 s + .14 s por linha) */
      lista.forEach(function (l, i) { if (ns[i]) Retro.contar(el, ns[i], Number(l.processos) || 0, 0, 650 + i * 140, 1000); });
      var tFim = 550 + Math.max(0, lista.length - 1) * 140 + 1000;
      var pct = Number(c.pctMaritimo) || 0, mar = el.querySelector(".chg-n-mar"), aereo = el.querySelector(".chg-n-aereo");
      if (mar) Retro.contar(el, mar, pct, casas(pct), tFim - 200, 1300);
      if (aereo) Retro.contar(el, aereo, Number(c.embarquesAereos) || 0, 0, tFim - 50, 1000);
    }
  });
})();
