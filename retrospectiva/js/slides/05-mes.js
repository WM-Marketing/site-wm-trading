/* =====================================================================
   Página 5 · Mês mais intenso
   Cartão cinza com o mês de pico e o gráfico dos 12 meses; embaixo, recorde de
   processos e dia mais movimentado. Medidas do print (1080 × 1920, já no tamanho).
   Textos com data-base: linha de base do print, contada do topo do bloco pai.
   Dados usados: meses (pico, recordeProcessos, diaMaisMovimentado, série mensal)
   ===================================================================== */
(function () {
  var MAX_ALTURA = 694;   // barra do maior mês (topo a 60 px do topo da trilha)
  var LARG_BARRA = 63.8;  // a barra nunca fica mais baixa que larga (vira um círculo)

  /* número que conta sem empurrar o texto: o fantasma invisível guarda a largura final */
  function fixo(txt, cls) {
    return '<span class="mes-fixo"><span class="mes-fantasma">' + txt + '</span><span class="' + cls + '">' + txt + '</span></span>';
  }
  function processos(n) { return n === 1 ? "processo" : "processos"; }

  Retro.slide("mes", {
    tema: "claro",
    referencia: "_referencia/05-mes.png",

    html: function (d, F) {
      var m = d.meses;
      var serie = m.serieUsdMi || m.serieUsdMiEstimada || [];
      var maior = Math.max.apply(null, serie.concat([0.0001]));
      var nomeMes = F.mes(m.pico.mes);
      var Mes = nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1);
      var usd = F.milhoes(m.pico.usdMi, "US$");                 // "US$ 8,3 milhões"
      var usdNum = F.num(m.pico.usdMi, 1);

      var rec = m.recordeProcessos;
      var recInicio = rec.mes === m.pico.mes ? "E ainda bateu o recorde de processos: " : "E " + F.mes(rec.mes) + " bateu o recorde de processos: ";

      var dia = m.diaMaisMovimentado, p = dia.data.split("-");
      var abrev = F.MESES_ABREV[parseInt(p[1], 10) - 1];        // "set." · "maio"
      var ponto = abrev.slice(-1) === "." ? "." : "";
      var diaTxt = parseInt(p[2], 10) + " de " + abrev.replace(/\.$/, "");

      var leitor = "Seu mês mais intenso foi " + nomeMes + ": " + usd + " embarcados em " + F.num(m.pico.processos) + " " + processos(m.pico.processos) + ". " +
        recInicio + F.num(rec.processos) + ". Dia mais movimentado: " + F.diaMes(dia.data) + ", com " + F.num(dia.processos) + " " + processos(dia.processos) + " embarcados.";

      var colunas = serie.map(function (v, i) {
        var h = Math.max(LARG_BARRA, v / maior * MAX_ALTURA);
        return '<div class="mes-col' + (i + 1 === m.pico.mes ? " mes-pico" : "") + '" style="--i:' + i + ';--h:' + h.toFixed(2) + '">' +
          '<div class="mes-trilha"><i class="mes-listras"></i><i class="mes-barra"></i></div>' +
          '<span class="mes-rotulo" data-base="787">' + F.MESES[i].slice(0, 3) + '</span></div>';
      }).join("");

      return '' +
'<div class="palco">' +
  '<div class="mes-fundo" aria-hidden="true"></div>' +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +

  '<div class="par par-cartao" aria-hidden="true"><div class="mes-cartao">' +
    '<p class="mes-titulo" data-base="118.04"><span>Seu mês mais intenso foi</span></p>' +
    '<p class="mes-nome" data-base="248.96"><span>' + F.esc(Mes) + '</span></p>' +
    '<p class="mes-sub" data-base="332.83"><span>' + usd.replace(usdNum, fixo(usdNum, "mes-n-usd")) + ' embarcados em ' +
      fixo(F.num(m.pico.processos), "mes-n-proc") + ' ' + processos(m.pico.processos) + '</span></p>' +
    '<div class="mes-grafico">' + colunas + '</div>' +
  '</div></div>' +

  '<div class="par par-rodape" aria-hidden="true">' +
    '<p class="mes-rec" data-base="1601.03">' + F.esc(recInicio) + '<b>' + fixo(F.num(rec.processos), "mes-n-rec") + '</b></p>' +
    '<p class="mes-dia" data-base="1666.96">Dia mais movimentado: <b>' + diaTxt + '</b>' + ponto + ' com <b>' +
      fixo(F.num(dia.processos), "mes-n-dia") + '</b> ' + processos(dia.processos) + ' embarcados</p>' +
  '</div>' +
'</div>';
    },

    entrar: function (el, d) {
      var m = d.meses;
      Retro.contar(el, el.querySelector(".mes-n-usd"), Number(m.pico.usdMi) || 0, 1, 750, 1300);
      Retro.contar(el, el.querySelector(".mes-n-proc"), Number(m.pico.processos) || 0, 0, 750, 1300);
      Retro.contar(el, el.querySelector(".mes-n-rec"), Number(m.recordeProcessos.processos) || 0, 0, 2500, 1100);
      Retro.contar(el, el.querySelector(".mes-n-dia"), Number(m.diaMaisMovimentado.processos) || 0, 0, 2700, 1100);
    }
  });
})();
