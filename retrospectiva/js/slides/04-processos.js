/* =====================================================================
   Página 4 · Processos
   Três cartões empilhados (laranja, laranja claro, branco) que sangram
   pela borda de baixo. Medidas do print (856 px de largura → × 1,2617).
   Textos com data-base: linha de base do print, contada do topo do cartão.
   Dados usados: processos (total, mediaPorDia, diasComEmbarque, anoAnterior)
   e periodo.anoAnterior
   ===================================================================== */
(function () {
  /* "Mais que o dobro de 2025: eram 710" — muda com a proporção entre os anos */
  function comparacao(total, antes, ano, F) {
    var eram = ": " + (antes === 1 ? "era " : "eram ") + F.num(antes);
    if (!antes) return "";
    var r = total / antes;
    if (r > 3) return "Mais que o triplo de " + ano + eram;
    if (r === 3) return "O triplo de " + ano + eram;
    if (r > 2) return "Mais que o dobro de " + ano + eram;
    if (r === 2) return "O dobro de " + ano + eram;
    if (r === 1) return "Igual a " + ano + eram;
    var pct = Math.round(Math.abs(r - 1) * 100);
    return (r > 1 ? "+" : "−") + pct + "% sobre " + ano + eram;
  }

  Retro.slide("processos", {
    referencia: "_referencia/04-processos.png",

    html: function (d, F) {
      var p = d.processos;
      var um = p.total === 1;
      var verbo = um ? "Foi" : "Foram";
      var texto = um ? "Processo de importação<br>embarcado" : "Processos de importação<br>embarcados";
      var dias = p.diasComEmbarque === 1 ? "dia diferente<br>de embarque" : "dias diferentes<br>de embarque";
      var nota = comparacao(p.total, p.anoAnterior, d.periodo.anoAnterior, F);
      var media = F.num(p.mediaPorDia, 1);
      var leitor = verbo + " " + F.num(p.total) + " " + texto.replace("<br>", " ").toLowerCase() + ". " +
        (nota ? nota + ". " : "") + "Em média, " + media + " por dia. Em " + F.num(p.diasComEmbarque) + " " + dias.replace("<br>", " ") + ".";

      return '' +
'<div class="palco">' +
  '<div class="pro-fundo" aria-hidden="true"></div>' +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +

  /* cartão 1: total de processos */
  '<div class="par par-c1" aria-hidden="true"><div class="pro-cartao pro-c1">' +
    '<p class="pro-rotulo" data-base="125.54"><span>' + verbo + '</span></p>' +
    '<p class="pro-num" data-base="286.24"><span class="pro-num-1">' + F.num(p.total) + '</span></p>' +
    '<p class="pro-texto" data-base="361.14"><span>' + texto + '</span></p>' +
    (nota ? '<i class="pro-linha"></i><p class="pro-nota" data-base="521.84">' + F.esc(nota) + '</p>' : '') +
  '</div></div>' +

  /* cartão 2: média por dia. O número fantasma guarda a largura final para o
     "por dia" não tremer enquanto a contagem passa */
  '<div class="par par-c2" aria-hidden="true"><div class="pro-cartao pro-c2">' +
    '<p class="pro-rotulo" data-base="125.4"><span>Em média</span></p>' +
    '<p class="pro-num" data-base="282.1"><span class="pro-fixo"><span class="pro-fantasma">' + media + '</span>' +
      '<span class="pro-num-2">' + media + '</span></span><span class="pro-unid">por dia</span></p>' +
  '</div></div>' +

  /* cartão 3: dias com embarque */
  '<div class="par par-c3" aria-hidden="true"><div class="pro-cartao pro-c3">' +
    '<p class="pro-rotulo" data-base="147.6"><span>Em</span></p>' +
    '<p class="pro-num" data-base="315.4"><span class="pro-num-3">' + F.num(p.diasComEmbarque) + '</span></p>' +
    '<p class="pro-texto" data-base="390.4"><span>' + dias + '</span></p>' +
  '</div></div>' +
'</div>';
    },

    /* cada número conta quando o seu cartão assenta */
    entrar: function (el, d) {
      var p = d.processos;
      Retro.contar(el, el.querySelector(".pro-num-1"), Number(p.total) || 0, 0, 650, 1500);
      Retro.contar(el, el.querySelector(".pro-num-2"), Number(p.mediaPorDia) || 0, 1, 1050, 1300);
      Retro.contar(el, el.querySelector(".pro-num-3"), Number(p.diasComEmbarque) || 0, 0, 1450, 1300);
    }
  });
})();
