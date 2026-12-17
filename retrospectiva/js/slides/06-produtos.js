/* =====================================================================
   Página 6 · Produtos mais importados ("músicas mais tocadas")
   Cinco degraus que alargam de cima para baixo, do cinza ao laranja.
   O print veio em 1084 × 1922 (esticado de leve): medidas convertidas para 1080 × 1920.
   Dados usados: produtos (top: nome, detalhe, usdMi, processos, ncm; totalNcm;
   ncmAMaisQueAnoAnterior) e periodo.anoAnterior
   ===================================================================== */
(function () {
  /* largura (px do print) e cor de cada degrau, de cima para baixo */
  var DEGRAUS = [
    { larg: 932.9, cor: "#B2B2B2" },
    { larg: 968.8, cor: "#A2A2A2" },
    { larg: 1004.2, cor: "#FF9233" },
    { larg: 1040.1, cor: "#FF7C3F" },
    { larg: 1078.3, cor: "#FC5000" }
  ];

  function fixo(txt, cls) {
    return '<span class="prd-fixo"><span class="prd-fantasma">' + txt + '</span><span class="' + cls + '">' + txt + '</span></span>';
  }
  function processos(n, F) { return F.num(n) + (n === 1 ? " processo" : " processos"); }

  Retro.slide("produtos", {
    tema: "claro",
    referencia: "_referencia/06-produtos.png",

    html: function (d, F) {
      var p = d.produtos, top = (p.top || []).slice(0, DEGRAUS.length), n = top.length;
      var ano = d.periodo.anoAnterior;
      var sub = n === 1 ? "o produto que você mais importou, pelo valor" : "os " + n + " produtos que você mais importou, pelo valor";

      var dif = Number(p.ncmAMaisQueAnoAnterior) || 0;
      var rodapeFim = dif === 0 ? ", como em " + ano :
        ' - <b>' + fixo(F.num(Math.abs(dif)), "prd-n-dif") + '</b> ' + (dif > 0 ? "a mais" : "a menos") + " que em " + ano;

      var leitor = "Seus produtos mais importados, pelo valor. " + top.map(function (t, i) {
        return (i + 1) + ". " + t.nome + " (" + t.detalhe + "): " + F.milhoes(t.usdMi, "US$") + " em " + processos(t.processos, F) + ", NCM " + t.ncm + ".";
      }).join(" ") + " Ao todo, " + F.num(p.totalNcm) + " tipos de produto (NCM)" +
        (dif === 0 ? ", como em " + ano : ", " + F.num(Math.abs(dif)) + (dif > 0 ? " a mais" : " a menos") + " que em " + ano) + ".";

      var degraus = top.map(function (t, i) {
        var g = DEGRAUS[i + DEGRAUS.length - n]; // com menos de 5, usa os degraus de baixo
        return '<div class="prd-degrau' + (i < n - 1 ? " prd-segue" : "") + '" style="--larg:' + g.larg + ';--cor:' + g.cor + ';--i:' + i + ';--ordem:' + (n - 1 - i) + '">' +
          '<p class="prd-num" data-base="179.9"><span>' + (i + 1) + '</span></p>' +
          '<p class="prd-nome" data-base="33.6"><span>' + F.esc(t.nome) + '</span></p>' +
          '<p class="prd-det" data-base="27.2"><span>' + F.esc(t.detalhe) + '<br>' +
            F.milhoes(t.usdMi, "US$") + ' • em ' + processos(t.processos, F) + ' • NCM ' + F.esc(t.ncm) + '</span></p>' +
        '</div>';
      }).join("");

      return '' +
'<div class="palco">' +
  '<div class="prd-fundo" aria-hidden="true"></div>' +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  '<div class="par par-topo" aria-hidden="true">' +
    '<p class="prd-titulo" data-base="242"><span>Seus produtos mais importados</span></p>' +
    '<p class="prd-sub" data-base="297.99"><span>' + sub + '</span></p>' +
  '</div>' +
  '<div class="prd-degraus" aria-hidden="true">' + degraus + '</div>' +
  '<div class="par par-rodape" aria-hidden="true">' +
    '<p class="prd-rodape" data-base="1750.22">Ao todo, <b>' + fixo(F.num(p.totalNcm), "prd-n-total") + '</b> tipos de produto (NCM)' + rodapeFim + '</p>' +
  '</div>' +
'</div>';
    },

    entrar: function (el, d) {
      var p = d.produtos, dif = el.querySelector(".prd-n-dif");
      Retro.contar(el, el.querySelector(".prd-n-total"), Number(p.totalNcm) || 0, 0, 1750, 1200);
      if (dif) Retro.contar(el, dif, Math.abs(Number(p.ncmAMaisQueAnoAnterior) || 0), 0, 1950, 1000);
    }
  });
})();
