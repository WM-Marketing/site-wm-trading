/* Página "processos" · versão para vários clientes (22/12/2026) */
(function () {
  Retro.slide("processos", {
    html: function (d, F) {
      var p = d.processos, um = p.total === 1, c2 = p.c2, c3 = p.c3;
      var verbo = um ? "Foi" : "Foram";
      var texto = um ? "Processo de importação<br>embarcado" : "Processos de importação<br>embarcados";
      var leitor = verbo + " " + F.num(p.total) + " " + texto.replace("<br>", " ").toLowerCase() + ". " +
        (p.nota ? p.nota + ". " : "") +
        (c2 ? c2.rotulo + " " + F.num(c2.n, c2.casas) + " " + c2.unid + ". " : "") +
        (c3 ? "Em " + F.num(c3.n) + (c3.n === 1 ? " dia diferente de embarque." : " dias diferentes de embarque.") : "");
      var h = '' +
'<div class="palco' + (c2 || c3 ? '' : ' pro-so1') + '">' +
  '<div class="pro-fundo" aria-hidden="true"></div>' +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  '<div class="par par-c1" aria-hidden="true"><div class="pro-cartao pro-c1">' +
    '<p class="pro-rotulo" data-base="125.54"><span>' + verbo + '</span></p>' +
    '<p class="pro-num" data-base="286.24"><span class="pro-num-1">' + F.num(p.total) + '</span></p>' +
    '<p class="pro-texto" data-base="361.14"><span>' + texto + '</span></p>' +
    (p.nota ? '<i class="pro-linha"></i><p class="pro-nota" data-base="521.84">' + F.esc(p.nota) + '</p>' : '') +
  '</div></div>';
      if (c2) {
        var n2 = F.num(c2.n, c2.casas);
        h += '<div class="par par-c2" aria-hidden="true"><div class="pro-cartao pro-c2">' +
    '<p class="pro-rotulo" data-base="125.4"><span>' + F.esc(c2.rotulo) + '</span></p>' +
    '<p class="pro-num" data-base="282.1"><span class="pro-fixo"><span class="pro-fantasma">' + n2 + '</span>' +
      '<span class="pro-num-2">' + n2 + '</span></span><span class="pro-unid">' + F.esc(c2.unid) + '</span></p>' +
  '</div></div>';
      }
      if (c3) {
        h += '<div class="par par-c3" aria-hidden="true"><div class="pro-cartao pro-c3">' +
    '<p class="pro-rotulo" data-base="147.6"><span>Em</span></p>' +
    '<p class="pro-num" data-base="315.4"><span class="pro-num-3">' + F.num(c3.n) + '</span></p>' +
    '<p class="pro-texto" data-base="390.4"><span>' + (c3.n === 1 ? "dia diferente<br>de embarque" : "dias diferentes<br>de embarque") + '</span></p>' +
  '</div></div>';
      }
      return h + '</div>';
    },
    entrar: function (el, d) {
      var p = d.processos;
      Retro.contar(el, el.querySelector(".pro-num-1"), Number(p.total) || 0, 0, 650, 1500);
      if (p.c2) Retro.contar(el, el.querySelector(".pro-num-2"), Number(p.c2.n) || 0, p.c2.casas || 0, 1050, 1300);
      if (p.c3) Retro.contar(el, el.querySelector(".pro-num-3"), Number(p.c3.n) || 0, 0, 1450, 1300);
    }
  });
})();
