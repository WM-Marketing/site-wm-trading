/* =====================================================================
   Página 10 · A sua carga, no ritmo da WM
   Fundo laranja com brilho radial e dois "WM" da marca cortados (no alto e
   embaixo). Título e até 4 blocos (barra branca, número grande, frase e,
   quando houver, quantos dias a menos que no ano anterior).
   O print veio em 1070 × 1904: quadro 1080 × 1920 em escala 0,9925
   (a mesma da página 9). Medidas já convertidas.
   Dados usados: tempos (transitoMaritimoDias e diferença, registroALiberacaoDias,
   embarqueAEntregaDias e diferença, canalVerdePct) e periodo.anoAnterior
   ===================================================================== */
(function () {
  /* "WM" de js/marca.js encaixado no print. Cor quase lisa, um pouco mais clara
     perto do meio da tela (acompanha o brilho do fundo): degradê vertical medido. */
  var WM_L = 607.305, WM_A = 171.216;
  var MARCAS = [
    { cls: "topo", tx: 147.72, ty: -219.87, s: 3.1464, y1: 70.14, c1: "rgb(242.5,85.2,10.4)", y2: 169.73, c2: "rgb(241.5,87.5,13.5)" },
    { cls: "base", tx: -856.97, ty: 1612.67, s: 3.1576, y1: 1.03, c1: "rgb(241.4,87.3,13.1)", y2: 96.75, c2: "rgb(242.6,85.3,10.5)" }
  ];
  function marca(m) {
    return '<div class="rit-wm rit-wm-' + m.cls + '" aria-hidden="true" style="--x:' + m.tx + ';--y:' + m.ty +
        ';--w:' + (WM_L * m.s).toFixed(2) + ';--h:' + (WM_A * m.s).toFixed(2) + '"><div class="rit-wm-entra"><div class="rit-wm-vai">' +
      '<svg viewBox="0 0 ' + WM_L + ' ' + WM_A + '">' +
        '<linearGradient id="rit-grad-' + m.cls + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + m.y1 + '" x2="0" y2="' + m.y2 + '">' +
          '<stop offset="0" stop-color="' + m.c1 + '"/><stop offset="1" stop-color="' + m.c2 + '"/></linearGradient>' +
        '<path d="' + window.MARCA.WM + '" fill="url(#rit-grad-' + m.cls + ')"/>' +
      '</svg></div></div></div>';
  }

  function fixo(txt) {
    return '<span class="rit-fixo"><span class="rit-fantasma">' + txt + '</span><span class="rit-n">' + txt + '</span></span>';
  }
  function casas(v) { return Math.round(v * 10) % 10 === 0 ? 0 : 1; }
  function dias(v) { return v < 2 ? "dia" : "dias"; }  // 1,2 dia · 40 dias

  Retro.slide("tempos", {
    referencia: "_referencia/10-tempos.png",
    tema: "laranja",

    html: function (d, F) {
      var t = d.tempos || {}, per = d.periodo || {};
      var ano = per.anoAnterior || (per.ano ? per.ano - 1 : "");
      function num(v) { return v != null && v !== "" && !isNaN(Number(v)); }
      /* só mostra a diferença quando o tempo caiu (é a boa notícia da página) */
      function menos(dif) {
        if (!num(dif) || Number(dif) >= 0) return "";
        var n = Math.abs(Number(dif));
        return F.num(n, casas(n)) + " " + dias(n) + " a menos que em " + ano;
      }

      /*   segura as palavras que, no print, quebram juntas para a 2ª linha */
      var blocos = [
        { v: t.transitoMaritimoDias, unid: "dias", frase: "de trânsito marítimo, em média, do embarque à chegada", dif: menos(t.transitoMaritimoDiferencaDias) },
        { v: t.registroALiberacaoDias, unid: "dias", frase: "da declaração registrada à carga liberada, em média" },
        { v: t.embarqueAEntregaDias, unid: "dias", frase: "do embarque na origem à entrega, em média", dif: menos(t.embarqueAEntregaDiferencaDias) },
        { v: t.canalVerdePct, unid: "%", frase: "das declarações no canal verde" }
      ].filter(function (b) { return num(b.v); });

      var leitor = ["A sua carga, no ritmo da WM."];
      var html = blocos.map(function (b, i) {
        var v = Number(b.v), c = casas(v), txt = F.num(v, c);
        var unid = b.unid === "%" ? "%" : " " + dias(v);
        leitor.push(txt + unid + " " + b.frase.replace(/ /g, " ") + (b.dif ? " (" + b.dif + ")" : "") + ".");
        return '<div class="rit-bloco" style="--i:' + i + '" data-fim="' + v + '" data-casas="' + c + '">' +
          '<i class="rit-barra"></i>' +
          '<p class="rit-num" data-base="84"><span>' + fixo(txt) + unid + '</span></p>' +
          '<p class="rit-frase" data-base="27.2"><span>' + F.esc(b.frase) + '</span></p>' +
          (b.dif ? '<p class="rit-dif" data-base="27.2"><span>' + F.esc(b.dif) + '</span></p>' : '') +
        '</div>';
      }).join("");

      return '' +
'<div class="palco">' +
  '<div class="rit-fundo" aria-hidden="true"></div>' +
  MARCAS.map(marca).join("") +
  '<p class="so-leitor">' + F.esc(leitor.join(" ")) + '</p>' +
  '<div class="rit-grupo" aria-hidden="true" style="--n:' + blocos.length + '">' +
    '<div class="rit-titulo-par"><p class="rit-titulo" data-base="33.6"><span>A sua carga, no ritmo da WM</span></p></div>' +
    html +
  '</div>' +
'</div>';
    },

    entrar: function (el) {
      /* cada número conta junto com a entrada do seu bloco (ver a sequência no CSS) */
      var blocos = el.querySelectorAll(".rit-bloco");
      for (var i = 0; i < blocos.length; i++) {
        var b = blocos[i];
        Retro.contar(el, b.querySelector(".rit-n"), Number(b.getAttribute("data-fim")), Number(b.getAttribute("data-casas")), 600 + i * 220, 1100);
      }
    }
  });
})();
