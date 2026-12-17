/* Ordem das páginas da retrospectiva.
   Cada página ainda sem layout aparece como um "rascunho" que mostra
   os dados extraídos — assim dá para conferir tudo enquanto criamos
   o design uma por uma. Quando a página ganha layout (js/slides/…),
   o rascunho some sozinho. */
(function () {
  var F = window.F;

  window.RETRO_PAGINAS = [
    { id: "capa", titulo: "Capa" },

    { id: "embarcado", titulo: "Valor embarcado", rascunho: function (d) {
      var e = d.embarcado;
      return [["Embarcado", F.milhoes(e.usdMi, "US$")], ["Como", e.descricao],
              ["Variação", "+" + e.variacaoPct + "% sobre " + d.periodo.anoAnterior + " (" + F.milhoes(e.anoAnteriorUsdMi, "US$") + ")"]];
    } },

    { id: "faturamento", titulo: "Faturamento", rascunho: function (d) {
      var f = d.faturamento;
      return [["A WM faturou", F.milhoes(f.brlMi, "R$")], ["Como", f.descricao + ", de " + F.dataCurta(d.periodo.inicio) + " a " + F.dataCurta(d.periodo.fim)],
              ["Variação", "+" + f.variacaoPct + "% sobre " + d.periodo.anoAnterior + " (" + F.milhoes(f.anoAnteriorBrlMi, "R$") + ")"]];
    } },

    { id: "processos", titulo: "Processos", rascunho: function (d) {
      var p = d.processos;
      return [["Processos embarcados", F.num(p.total)], ["Média", F.num(p.mediaPorDia, 1) + " por dia"],
              ["Dias com embarque", F.num(p.diasComEmbarque)], [d.periodo.anoAnterior, F.num(p.anoAnterior) + " (mais que o dobro)"]];
    } },

    { id: "mes", titulo: "Mês mais intenso", rascunho: function (d) {
      var m = d.meses;
      return [["Mês mais intenso", F.mes(m.pico.mes)], ["No mês", F.milhoes(m.pico.usdMi, "US$") + " em " + m.pico.processos + " processos"],
              ["Recorde de processos", F.mes(m.recordeProcessos.mes) + ": " + m.recordeProcessos.processos],
              ["Dia mais movimentado", F.diaMes(m.diaMaisMovimentado.data) + ", " + m.diaMaisMovimentado.processos + " processos"],
              ["Série mensal (estimada)", m.serieUsdMiEstimada.map(function (v) { return F.num(v, 1); }).join(" · ")]];
    } },

    { id: "produtos", titulo: "Produtos mais importados", rascunho: function (d) {
      var linhas = d.produtos.top.map(function (p, i) {
        return [(i + 1) + ". " + p.nome, F.milhoes(p.usdMi, "US$") + " · " + F.num(p.processos) + " processos · NCM " + p.ncm];
      });
      return linhas.concat([["Tipos de produto (NCM)", d.produtos.totalNcm + " (+" + d.produtos.ncmAMaisQueAnoAnterior + ")"]]);
    } },

    { id: "fornecedores", titulo: "Fornecedores favoritos", rascunho: function (d) {
      var o = d.origem;
      return [[o.paisPrincipal, F.num(o.pctProcessosPaisPrincipal, 1) + "% dos processos"]]
        .concat(o.fornecedores.map(function (f, i) { return [(i + 1) + ". " + f.nome, F.num(f.processos) + " processos · " + F.milhoes(f.usdMi, "US$")]; }))
        .concat([["Portos de saída", o.portosSaida.map(function (p) { return p.nome + " " + F.num(p.processos); }).join(" · ")]]);
    } },

    { id: "chegada", titulo: "Onde sua carga chegou", rascunho: function (d) {
      var c = d.chegada;
      return c.locais.map(function (l) { return [l.nome, F.num(l.processos)]; })
        .concat([["Modal", F.num(c.pctMaritimo, 1) + "% por mar · " + c.embarquesAereos + " embarques aéreos"]]);
    } },

    { id: "conteineres", titulo: "Seus contêineres", rascunho: function (d) {
      var c = d.conteineres;
      return [["Contêineres", F.num(c.total)], ["Variação", "+" + c.variacaoPct + "% sobre " + d.periodo.anoAnterior + " (" + F.num(c.anoAnterior) + ")"],
              ["Tipo", F.num(c.pct40Pes, 1) + "% de 40 pés, " + c.observacao],
              ["Peso bruto", F.num(c.pesoBrutoToneladas) + " t"], ["Volume", F.num(c.volumeM3 / 1000) + " mil m³"]];
    } },

    { id: "tempos", titulo: "A sua carga, no ritmo da WM", rascunho: function (d) {
      var t = d.tempos;
      return [["Trânsito marítimo", t.transitoMaritimoDias + " dias (" + Math.abs(t.transitoMaritimoDiferencaDias) + " a menos)"],
              ["Registro → liberação", F.num(t.registroALiberacaoDias, 1) + " dia"],
              ["Embarque → entrega", t.embarqueAEntregaDias + " dias (" + Math.abs(t.embarqueAEntregaDiferencaDias) + " a menos)"],
              ["Canal verde", F.num(t.canalVerdePct, 1) + "%"]];
    } },

    { id: "personalidade", titulo: "Sua personalidade de importador", rascunho: function (d) {
      var p = d.personalidade;
      return [["Personalidade", p.nome], ["Texto", p.texto]]
        .concat(p.comparativo.map(function (c) { return [c.rotulo, F.milhoes(c.usdMiPorMes, "US$") + "/mês"]; }));
    } },

    { id: "comparacoes", titulo: "Para ter uma ideia…", rascunho: function (d) {
      var c = d.comparacoes;
      return [["Fila de contêineres", F.num(c.filaConteineresKm, 1) + " km (" + c.referenciaFila.nome + ": " + F.num(c.referenciaFila.km, 1) + " km)"],
              ["Um contêiner a cada", c.intervaloEntreConteineres],
              ["Piscinas olímpicas", c.piscinasOlimpicas],
              ["Peças", F.num(c.pecasNoAnoMi, 1) + " milhões no ano · " + F.num(c.pecasPorDia) + " por dia"]];
    } },

    { id: "ranking", titulo: "E tem mais", rascunho: function (d) {
      return [["Frase", d.ranking.frase], ["Agradecimento", d.ranking.agradecimento]];
    } },

    { id: "resumo", titulo: "Cartão-resumo", rascunho: function (d) {
      return [["Embarquei", F.milhoes(d.embarcado.usdMi, "US$")], ["Processos", F.num(d.processos.total)],
              ["Contêineres", F.num(d.conteineres.total)], ["Mês mais intenso", F.mes(d.meses.pico.mes)],
              ["Produto mais tocado", d.produtos.top[0].nome], ["Personalidade", d.personalidade.nome]];
    } },

    { id: "proximo", titulo: "Até o próximo ano" }
  ];
})();
