/* Página "chegada" · versão para vários clientes (22/12/2026) */
(function () {
  var MAX = 5;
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
  function fixo(txt, cls) {
    return '<span class="chg-fixo"><span class="chg-fantasma">' + txt + '</span><span class="' + cls + '">' + txt + '</span></span>';
  }
  function locais(c) {
    return (c.locais || []).slice().sort(function (a, b) { return (b.processos || 0) - (a.processos || 0); }).slice(0, MAX);
  }
  Retro.slide("chegada", {
    tema: "claro",
    html: function (d, F) {
      var c = d.chegada || {}, lista = locais(c), r = c.rota, rod = c.rodape;
      var partes = [], partesLeitor = [];
      if (rod && rod.tudo) { partes.push(F.esc(rod.tudo)); partesLeitor.push(rod.tudo); }
      else if (rod) {
        partes.push('<b>' + fixo(F.num(rod.pct, rod.casas), "chg-n-mar") + '%</b> ' + F.esc(rod.modal));
        partesLeitor.push(F.num(rod.pct, rod.casas) + "% " + rod.modal);
        (rod.outros || []).forEach(function (o, i) {
          partes.push('<b>' + fixo(F.num(o.n), "chg-n-outro") + '</b> ' + F.esc(o.texto));
          partesLeitor.push(F.num(o.n) + " " + o.texto);
        });
      }
      var rotaHtml = "", leitor = "";
      if (r) {
        var via = r.origem + " → " + r.destino, longa = via.length > 22;
        rotaHtml = '<div class="chg-rota" aria-hidden="true">' +
          '<p class="chg-rota-rot" data-base="232"><span>' + F.esc(r.titulo) + '</span></p>' +
          '<p class="chg-rota-via' + (longa ? ' chg-rota-longa' : '') + '" data-base="318"><span>' + F.esc(r.origem) + ' <b>→</b> ' + F.esc(r.destino) + '</span></p>' +
          '<p class="chg-rota-n" data-base="372"><span>' + F.num(r.processos) + (r.processos === 1 ? ' processo fez' : ' processos fizeram') + ' esse caminho</span></p>' +
        '</div>';
        leitor = r.titulo + ": " + via + ", " + F.num(r.processos) + (r.processos === 1 ? " processo fez" : " processos fizeram") + " esse caminho. ";
      }
      leitor += c.titulo + ": " + c.sub + ". " + lista.map(function (l) { return l.nome + ": " + F.num(l.processos) + "."; }).join(" ") +
        (partesLeitor.length ? " " + partesLeitor.join(" e ") + "." : "");
      var linhas = lista.map(function (l, i) {
        var nome = String(l.nome), longo = nome.length > 24;
        return '<div class="chg-linha' + (longo ? " chg-longo" : "") + '" style="--i:' + i + '">' +
          '<p class="chg-nome" data-base="' + (longo ? "35.6" : "44.5") + '"><span>' + F.esc(nome) + '</span></p>' +
          '<p class="chg-num" data-base="50.24"><span>' + fixo(F.num(l.processos), "chg-n") + '</span></p>' +
          '<i class="chg-risco"></i>' +
        '</div>';
      }).join("");
      /* título e subtítulo: com lista, ficam logo acima da primeira linha (medidas a partir do topo dela) */
      function topo(b1, b2) {
        return '<div class="chg-topo" aria-hidden="true">' +
          '<p class="chg-titulo" data-base="' + b1 + '"><span>' + F.esc(c.titulo) + '</span></p>' +
          '<p class="chg-sub" data-base="' + b2 + '"><span>' + F.esc(c.sub) + '</span></p>' +
        '</div>';
      }
      /* rota, título e lista formam um bloco só: distância fixa entre eles, e o bloco inteiro
         desce um pouco conforme sobra altura (metade do caminho até o centro da área livre) */
      var fim = 620.43 + 163 * lista.length + (partes.length ? 90 : 0);
      var desce = c.mapa ? 46 : Math.max(0, Math.round((951 - (205 + fim) / 2) / 2));
      return '' +
'<div class="palco">' +
  '<div class="chg-fundo" aria-hidden="true"></div>' +
  MARCAS.map(marca).join("") +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  '<div class="chg-bloco" style="--desce:' + desce + '">' + rotaHtml + (c.mapa ? '</div>' : '') +
  (c.mapa ? topo(541, 603) + window.RETRO_MAPA.montar(c.mapa, F) :
  '<div class="chg-lista" aria-hidden="true" style="--n:' + lista.length + '">' + topo(-125.56, -63.58) + linhas +
    (partes.length ? '<div class="chg-rodape-caixa"><p class="chg-rodape" data-base="33.6">' + partes.join(" e ") + '</p></div>' : '') +
  '</div></div>') +
'</div>';
    },
    entrar: function (el, d) {
      var c = d.chegada || {}, lista = locais(c), rod = c.rodape;
      if (c.mapa) return window.RETRO_MAPA.navegar(el);
      var ns = el.querySelectorAll(".chg-n");
      lista.forEach(function (l, i) { if (ns[i]) Retro.contar(el, ns[i], Number(l.processos) || 0, 0, 650 + i * 140, 1000); });
      var tFim = 550 + Math.max(0, lista.length - 1) * 140 + 1000;
      if (rod && !rod.tudo) {
        Retro.contar(el, el.querySelector(".chg-n-mar"), Number(rod.pct) || 0, rod.casas || 0, tFim - 200, 1300);
        var outros = el.querySelectorAll(".chg-n-outro");
        (rod.outros || []).forEach(function (o, i) { if (outros[i]) Retro.contar(el, outros[i], Number(o.n) || 0, 0, tFim - 50 + i * 120, 1000); });
      }
    }
  });
})();
