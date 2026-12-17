/* =====================================================================
   Página 9 · Seus contêineres
   O contêiner (assets/img/conteiner.webp, recortado do PNG do usuário) desce
   pendurado no guindaste; o conteúdo dele (título, número, frase e seta) é filho
   do mesmo grupo — como um objeto nulo — e surge no finalzinho da descida.
   Embaixo: variação sobre o ano anterior, tipo de contêiner e dois cartões
   (peso bruto e volume).
   O print veio em 1064 × 1870: é o quadro de 1080 × 1920 em escala 0,9925,
   cortado (x + 1,8; y + 17,8). Medidas já convertidas.
   Dados usados: conteineres (total, anoAnterior, variacaoPct, pct40Pes, observacao,
   pesoBrutoToneladas, volumeM3) e periodo.anoAnterior
   ===================================================================== */
(function () {
  /* "WM" da marca (js/marca.js), enorme e cortado no alto: aparece a 2ª metade do W
     e o M. Branco com opacidade de 0 a 9% de cima para baixo (medido no print). */
  var WM = { tx: -604.2, ty: -53.87, s: 3.1542 }, WM_L = 607.305, WM_A = 171.216;
  function marca() {
    return '<div class="cnt-wm" aria-hidden="true" style="--x:' + WM.tx + ';--y:' + WM.ty +
        ';--w:' + (WM_L * WM.s).toFixed(2) + ';--h:' + (WM_A * WM.s).toFixed(2) + '"><div class="cnt-wm-entra">' +
      '<svg viewBox="0 0 ' + WM_L + ' ' + WM_A + '">' +
        '<linearGradient id="cnt-grad-wm" gradientUnits="userSpaceOnUse" x1="0" y1="13.8" x2="0" y2="170.216">' +
          '<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".0897"/></linearGradient>' +
        '<path d="' + window.MARCA.WM + '" fill="url(#cnt-grad-wm)"/>' +
      '</svg></div></div>';
  }

  /* contorno de 1 px dos cartões: claro no canto de cima à esquerda, sumindo na diagonal */
  function borda(i) {
    return '<svg class="cnt-borda" viewBox="0 0 380 200" preserveAspectRatio="none" aria-hidden="true">' +
      '<linearGradient id="cnt-borda-' + i + '" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#fff" stop-opacity=".46"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/>' +
        '<stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient>' +
      '<rect x=".5" y=".5" width="379" height="199" rx="37.5" fill="none" stroke="url(#cnt-borda-' + i + ')" stroke-width="1"/></svg>';
  }

  function fixo(txt, cls) {
    return '<span class="cnt-fixo"><span class="cnt-fantasma">' + txt + '</span><span class="' + cls + '">' + txt + '</span></span>';
  }
  function casas(v) { return Math.round(v * 10) % 10 === 0 ? 0 : 1; }
  /* 5619 → 0 casas · 18,4 → 1 casa (abaixo de 100) */
  function casasPeq(v) { return v < 100 ? casas(v) : 0; }

  /* volume: 79000 → 79 "mil" · 1500 → 1,5 "mil" · 2400000 → 2,4 "mi" · 850 → 850 */
  function volume(v) {
    if (v >= 1e6) { var m = v / 1e6; return { n: m, casas: m < 10 ? casas(m) : 0, sufixo: " mi" }; }
    if (v >= 1e4) return { n: Math.round(v / 1000), casas: 0, sufixo: " mil" };
    if (v >= 1000) { var k = v / 1000; return { n: k, casas: casas(k), sufixo: " mil" }; }
    return { n: v, casas: casasPeq(v), sufixo: "" };
  }

  Retro.slide("conteineres", {
    referencia: "_referencia/09-conteineres.png",

    html: function (d, F) {
      var c = d.conteineres || {}, total = Number(c.total) || 0, per = d.periodo || {};
      var ano = per.anoAnterior || (per.ano ? per.ano - 1 : "");
      var varPct = Number(c.variacaoPct), temVar = c.variacaoPct != null && !isNaN(varPct);
      var totalTxt = F.num(total), longo = totalTxt.length > 5; // 12.345 em diante: número menor, não encosta na seta

      /* o ano e o número entre parênteses ficam juntos se a frase quebrar */
      var linhaVar = temVar ? (varPct >= 0 ? "+" : "−") + F.num(Math.abs(varPct)) + "% sobre o mesmo período de " + ano +
        (c.anoAnterior != null ? "\u00a0(" + F.num(c.anoAnterior) + ")" : "") : "";
      var linhaTipo = c.pct40Pes != null ? F.num(c.pct40Pes, casas(c.pct40Pes)) + "% de 40 pés" + (c.observacao ? ", " + c.observacao : "") : "";

      var peso = Number(c.pesoBrutoToneladas) || 0, vol = volume(Number(c.volumeM3) || 0), pesoTxt = F.num(peso, casasPeq(peso));
      var cartoes = [
        { n: fixo(pesoTxt, "cnt-n-peso"), rot: (peso === 1 ? "tonelada" : "toneladas") + " de peso bruto" },
        { n: fixo(F.num(vol.n, vol.casas), "cnt-n-vol") + vol.sufixo, rot: "m³ de volume" }
      ].map(function (k, i) {
        return '<div class="cnt-cartao" style="--i:' + i + '">' + borda(i) +
          '<div class="cnt-cartao-txt">' +
            '<p class="cnt-cartao-n" data-base="53.76"><span>' + k.n + '</span></p>' +
            '<p class="cnt-cartao-rot" data-base="24.16"><span>' + k.rot + '</span></p>' +
          '</div></div>';
      }).join("");

      var leitor = "Seus contêineres: " + totalTxt + (total === 1 ? " contêiner" : " contêineres") + " com a sua carga. " +
        (linhaVar ? linhaVar + ". " : "") + (linhaTipo ? linhaTipo + ". " : "") +
        pesoTxt + (peso === 1 ? " tonelada" : " toneladas") + " de peso bruto e " + F.num(vol.n, vol.casas) + vol.sufixo + " m³ de volume.";

      return '' +
'<div class="palco">' +
  '<div class="cnt-fundo" aria-hidden="true"></div>' +
  marca() +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  /* grupo do contêiner: arraste (gira no gancho) > descida > balanço > imagem + conteúdo */
  '<div class="cnt-camada cnt-par-carga" aria-hidden="true"><div class="cnt-camada cnt-desce"><div class="cnt-camada cnt-balanco">' +
    '<i class="cnt-cabo"></i><i class="cnt-cabo cnt-cabo-2"></i>' +
    '<img class="cnt-img" src="assets/img/conteiner.webp" alt="" draggable="false">' +
    '<div class="cnt-camada cnt-conteudo">' +
      '<p class="cnt-sub1" data-base="672"><span>Seus contêineres</span></p>' +
      '<p class="cnt-total' + (longo ? " cnt-longo" : "") + '" data-base="827.9"><span class="cnt-n-total">' + totalTxt + '</span></p>' +
      '<p class="cnt-sub2" data-base="897"><span>' + (total === 1 ? "contêiner" : "contêineres") + ' com a sua carga</span></p>' +
      '<svg class="cnt-seta" viewBox="0 0 1080 1920" aria-hidden="true">' +
        '<path class="cnt-seta-diag" pathLength="1" d="M921.3 644.7 758 808"/>' +
        '<path class="cnt-seta-braco" pathLength="1" d="M757.7 809.4V649.1"/>' +
        '<path class="cnt-seta-braco" pathLength="1" d="M757.7 809.4H917.2"/>' +
      '</svg>' +
    '</div>' +
  '</div></div></div>' +
  /* com as duas frases: frase, linha, frase. Com uma só: ela fica no meio, sem linha */
  '<div class="cnt-info' + (linhaVar && linhaTipo ? '' : ' cnt-so1') + '" aria-hidden="true">' +
    (linhaVar ? '<p class="cnt-linha1" data-base="34.92"><span>' + F.esc(linhaVar) + '</span></p>' : '') +
    (linhaVar && linhaTipo ? '<div class="cnt-divisa"></div>' : '') +
    (linhaTipo ? '<p class="cnt-linha2" data-base="34.92"><span>' + F.esc(linhaTipo) + '</span></p>' : '') +
  '</div>' +
  '<div class="cnt-cartoes" aria-hidden="true">' + cartoes + '</div>' +
'</div>';
    },

    entrar: function (el, d) {
      var c = d.conteineres || {}, vol = volume(Number(c.volumeM3) || 0), peso = Number(c.pesoBrutoToneladas) || 0;
      /* o número conta quando o contêiner está pousando (ver a sequência no CSS) */
      Retro.contar(el, el.querySelector(".cnt-n-total"), Number(c.total) || 0, 0, 1350, 1300);
      Retro.contar(el, el.querySelector(".cnt-n-peso"), peso, casasPeq(peso), 2350, 1200);
      Retro.contar(el, el.querySelector(".cnt-n-vol"), vol.n, vol.casas, 2470, 1200);
    }
  });
})();
