/* Formatação pt-BR usada por todas as páginas */
(function () {
  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var MESES_ABREV = ["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."];

  var F = {
    MESES: MESES,
    MESES_ABREV: MESES_ABREV,

    /* escapa texto vindo do arquivo de dados antes de entrar no HTML */
    esc: function (s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    },

    /* 1550 → "1.550" · 4.5 → "4,5" */
    num: function (v, casas) {
      casas = casas == null ? 0 : casas;
      return Number(v).toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
    },

    /* 62.3, "US$" → "US$ 62,3 milhões" · 1.4 → "US$ 1,4 milhão" */
    milhoes: function (v, moeda) {
      var txt = F.num(v, 1);
      return (moeda ? moeda + " " : "") + txt + (v < 2 ? " milhão" : " milhões");
    },
    /* { pre, n, casas, suf } → "US$ 8,3 milhões" */
    valor: function (o) { return (o.pre || "") + F.num(o.n, o.casas || 0) + (o.suf || ""); },

    /* "2026-01-01" → "1º de jan. de 2026" */
    dataCurta: function (iso) {
      var p = iso.split("-"), dia = parseInt(p[2], 10), mes = parseInt(p[1], 10) - 1;
      return (dia === 1 ? "1º" : dia) + " de " + MESES_ABREV[mes] + " de " + p[0];
    },

    /* "2026-01-01" → "01 de jan. de 2026" (dia com dois dígitos, como no print da página 3) */
    dataDia2: function (iso) {
      var p = iso.split("-");
      return p[2] + " de " + MESES_ABREV[parseInt(p[1], 10) - 1] + " de " + p[0];
    },

    /* "2026-09-25" → "25 de setembro" */
    diaMes: function (iso) {
      var p = iso.split("-");
      return parseInt(p[2], 10) + " de " + MESES[parseInt(p[1], 10) - 1];
    },

    /* "2022-08" → "agosto de 2022" */
    mesAno: function (aaaamm) {
      var p = aaaamm.split("-");
      return MESES[parseInt(p[1], 10) - 1] + " de " + p[0];
    },

    /* 10 → "outubro" */
    mes: function (n) { return MESES[n - 1]; }
  };

  window.F = F;
})();
