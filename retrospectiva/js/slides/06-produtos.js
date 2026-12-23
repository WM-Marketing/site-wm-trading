/* Página "produtos" · versão para vários clientes (22/12/2026) */
(function () {
  var DEGRAUS = [
    { larg: 932.9, cor: "#B2B2B2" },
    { larg: 968.8, cor: "#A2A2A2" },
    { larg: 1004.2, cor: "#FF9233" },
    { larg: 1040.1, cor: "#FF7C3F" },
    { larg: 1078.3, cor: "#FC5000" }
  ];
  /* 1 ou 2 produtos: blocos altos, com o número em cima do nome (print de 23/12) */
  var BLOCOS = [{ larg: 933, cor: "#FF7C3F", alt: 533 }, { larg: 1080, cor: "#FC5000", alt: 572 }];
  /* 4 produtos: o último degrau desce até o fim da tela (print de 23/12) */
  var QUATRO = [{ larg: 968, cor: "#B2B2B2" }, { larg: 1004.7, cor: "#A2A2A2" }, { larg: 1042.9, cor: "#FF7C3F" }, { larg: 1080, cor: "#FC5000" }];
  function fixo(txt, cls) {
    return '<span class="prd-fixo"><span class="prd-fantasma">' + txt + '</span><span class="' + cls + '">' + txt + '</span></span>';
  }
  function processos(n, F) { return F.num(n) + (n === 1 ? " processo" : " processos"); }
  /* um produto só, com foto (produtos.foto): layout do print de 23/12 */
  function comFoto(p, t, F) {
    var linhas = "";
    for (var i = -2; i < 7; i++) linhas += '<use href="#prd-wm" y="' + (-23.1 + i * 396.9).toFixed(1) + '"/>';
    return '' +
'<div class="palco prd-foto">' +
  '<div class="prd-luz" aria-hidden="true"></div>' +
  '<svg class="prd-marcas" viewBox="0 0 1080 1920" aria-hidden="true"><defs><g id="prd-wm"><path transform="translate(-128 0) scale(2.2)" d="' + window.MARCA.WM + '"/></g></defs>' + linhas + '</svg>' +
  '<p class="so-leitor">' + F.esc("O produto que você mais importou: " + t.nome + (t.detalhe ? " (" + t.detalhe + ")" : "") + ". " + t.valor + " em " + processos(t.processos, F) + ", NCM " + t.ncm + ".") + '</p>' +
  '<p class="prd-f-titulo" aria-hidden="true" data-base="435"><span>O <b>produto</b> que você</span><br><span>mais importou</span></p>' +
  '<div class="prd-f-quadro" aria-hidden="true"><i></i><div><img src="' + F.esc(p.foto) + '" alt=""></div></div>' +
  '<div class="prd-f-textos" aria-hidden="true">' +
    '<p class="prd-f-nome" data-base="1413"><span>' + F.esc(t.nome) + '</span></p>' +
    '<p class="prd-f-det" data-base="1470"><span>' + (t.detalhe ? F.esc(t.detalhe) + '<br>' : '') +
      F.esc(t.valor) + ' • em ' + processos(t.processos, F) + '<br>NCM ' + F.esc(t.ncm) + '</span></p>' +
  '</div>' +
'</div>';
  }
  Retro.slide("produtos", {
    tema: "claro",
    html: function (d, F) {
      var p = d.produtos, top = (p.top || []).slice(0, DEGRAUS.length), n = top.length, r = p.rodape;
      if (n === 1 && p.foto) return comFoto(p, top[0], F);
      var ano = d.periodo.anoAnterior;
      var leitor = p.titulo + ". " + top.map(function (t, i) {
        return (i + 1) + ". " + t.nome + (t.detalhe ? " (" + t.detalhe + ")" : "") + ": " + t.valor + " em " + processos(t.processos, F) + ", NCM " + t.ncm + ".";
      }).join(" ") + (r ? " Ao todo, " + F.num(r.total) + " tipos de produto (NCM)" + (r.dif > 0 ? ", " + F.num(r.dif) + " a mais que no mesmo período de " + ano : "") + "." : "");
      var poucos = n <= BLOCOS.length, quatro = n === 4, modelos = poucos ? BLOCOS : quatro ? QUATRO : DEGRAUS;
      var degraus = top.map(function (t, i) {
        var g = modelos[i + modelos.length - n];
        return '<div class="prd-degrau' + (i < n - 1 ? " prd-segue" : "") + '" style="--larg:' + g.larg + ';--cor:' + g.cor + (g.alt ? ';--alt:' + g.alt : '') + ';--i:' + i + ';--ordem:' + (n - 1 - i) + '">' +
          '<p class="prd-num" data-base="' + (poucos ? (i + 2 - n ? 200 : 183) : 179.9) + '"><span>' + (i + 1) + '</span></p>' +
          '<p class="prd-nome" data-base="33.6"><span>' + F.esc(t.nome) + '</span></p>' +
          '<p class="prd-det" data-base="27.2"><span>' + (t.detalhe ? F.esc(t.detalhe) + '<br>' : '') +
            F.esc(t.valor) + ' • em ' + processos(t.processos, F) + ' • NCM ' + F.esc(t.ncm) + '</span></p>' +
        '</div>';
      }).join("");
      return '' +
'<div class="palco' + (poucos ? ' prd-poucos' : quatro ? ' prd-quatro' : '') + '">' +
  '<div class="prd-fundo" aria-hidden="true"></div>' +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  '<div class="par par-topo" aria-hidden="true">' +
    '<p class="prd-titulo" data-base="' + (quatro ? 300 : 242) + '"><span>' + F.esc(p.titulo) + '</span></p>' +
    '<p class="prd-sub" data-base="' + (quatro ? 355.6 : 297.99) + '"><span>' + F.esc(p.sub) + '</span></p>' +
  '</div>' +
  '<div class="prd-degraus" aria-hidden="true">' + degraus + '</div>' +
  (r ? '<div class="par par-rodape" aria-hidden="true">' +
    '<p class="prd-rodape" data-base="' + (poucos ? 1640 : 1750.22) + '">Ao todo, <b>' + fixo(F.num(r.total), "prd-n-total") + '</b> tipos de produto (NCM)' +
      (r.dif > 0 ? ', <b>' + fixo(F.num(r.dif), "prd-n-dif") + '</b> a mais que no mesmo período de ' + ano : '') + '</p>' +
  '</div>' : '') +
'</div>';
    },
    entrar: function (el, d) {
      var r = d.produtos.rodape;
      if (!r) return;
      Retro.contar(el, el.querySelector(".prd-n-total"), Number(r.total) || 0, 0, 1750, 1200);
      if (r.dif > 0) Retro.contar(el, el.querySelector(".prd-n-dif"), Number(r.dif) || 0, 0, 1950, 1000);
    }
  });
})();
