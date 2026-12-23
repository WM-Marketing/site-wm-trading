/* Página "mes" · versão para vários clientes (22/12/2026) */
(function () {
  var MAX_ALTURA = 694, LARG_BARRA = 63.8, PASSO = 77.636;
  function fixo(txt, cls) {
    return '<span class="mes-fixo"><span class="mes-fantasma">' + txt + '</span><span class="' + cls + '">' + txt + '</span></span>';
  }
  function processos(n) { return n === 1 ? "processo" : "processos"; }
  Retro.slide("mes", {
    tema: "claro",
    html: function (d, F) {
      var m = d.meses, serie = m.serie || [];
      var maior = Math.max.apply(null, serie.concat([0.0001]));
      var nomeMes = F.mes(m.pico.mes), Mes = nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1);
      var u = m.pico.usd, usdNum = F.num(u.n, u.casas), usd = (u.pre || "") + usdNum + (u.suf || "");
      var emb = /milhão$/.test(u.suf || "") ? " embarcado em " : " embarcados em "; // "US$ 1,0 milhão embarcado"
    var esquerda = 32.07 + (12 - serie.length) * PASSO / 2;
      var colunas = serie.map(function (v, i) {
        var zero = !(v > 0), h = zero ? 0 : Math.max(LARG_BARRA, v / maior * MAX_ALTURA);
        return '<div class="mes-col' + (i + 1 === m.pico.mes ? " mes-pico" : "") + (zero ? " mes-zero" : "") + '" style="--i:' + i + ';--h:' + h.toFixed(2) + '">' +
          '<div class="mes-trilha"><i class="mes-listras"></i><i class="mes-barra"></i></div>' +
          '<span class="mes-rotulo" data-base="787">' + F.MESES[i].slice(0, 3) + '</span></div>';
      }).join("");
      var rec = m.recorde, dia = m.dia, rodape = "", leitor = m.titulo + " " + nomeMes + ": " + usd + emb + F.num(m.pico.processos) + " " + processos(m.pico.processos) + ".";
      if (rec) {
        rodape += '<p class="mes-rec" data-base="1601.03">E ' + F.mes(rec.mes) + ' bateu o recorde de processos: <b>' + fixo(F.num(rec.processos), "mes-n-rec") + '</b></p>';
        leitor += " E " + F.mes(rec.mes) + " bateu o recorde de processos: " + F.num(rec.processos) + ".";
      }
      if (dia) {
        var p = dia.data.split("-"), abrev = F.MESES_ABREV[parseInt(p[1], 10) - 1];
        var ponto = abrev.slice(-1) === "." ? "." : "", diaTxt = parseInt(p[2], 10) + " de " + abrev.replace(/\.$/, "");
        rodape += '<p class="mes-dia" data-base="' + (rec ? 1666.96 : 1601.03) + '">Dia mais movimentado: <b>' + diaTxt + '</b>' + ponto + ' com <b>' +
          fixo(F.num(dia.processos), "mes-n-dia") + '</b> ' + processos(dia.processos) + ' embarcados</p>';
        leitor += " Dia mais movimentado: " + F.diaMes(dia.data) + ", com " + F.num(dia.processos) + " " + processos(dia.processos) + " embarcados.";
      }
      return '' +
'<div class="palco">' +
  '<div class="mes-fundo" aria-hidden="true"></div>' +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  '<div class="par par-cartao" aria-hidden="true"><div class="mes-cartao">' +
    '<p class="mes-titulo" data-base="118.04"><span>' + F.esc(m.titulo) + '</span></p>' +
    '<p class="mes-nome" data-base="248.96"><span>' + F.esc(Mes) + '</span></p>' +
    '<p class="mes-sub" data-base="332.83"><span>' + F.esc(u.pre || "") + fixo(usdNum, "mes-n-usd") + F.esc(u.suf || "") + emb +
      fixo(F.num(m.pico.processos), "mes-n-proc") + ' ' + processos(m.pico.processos) + '</span></p>' +
    '<div class="mes-grafico" style="left:calc(' + esquerda.toFixed(3) + ' * var(--px))">' + colunas + '</div>' +
  '</div></div>' +
  (rodape ? '<div class="par par-rodape" aria-hidden="true">' + rodape + '</div>' : '') +
'</div>';
    },
    entrar: function (el, d) {
      var m = d.meses;
      Retro.contar(el, el.querySelector(".mes-n-usd"), Number(m.pico.usd.n) || 0, m.pico.usd.casas || 0, 750, 1300);
      Retro.contar(el, el.querySelector(".mes-n-proc"), Number(m.pico.processos) || 0, 0, 750, 1300);
      if (m.recorde) Retro.contar(el, el.querySelector(".mes-n-rec"), Number(m.recorde.processos) || 0, 0, 2500, 1100);
      if (m.dia) Retro.contar(el, el.querySelector(".mes-n-dia"), Number(m.dia.processos) || 0, 0, m.recorde ? 2700 : 2500, 1100);
    }
  });
})();
