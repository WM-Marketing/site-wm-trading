/* =====================================================================
   Página 13 · E tem mais
   Fundo escuro com o "WM" da marca enorme e cortado nas laterais; título,
   a frase grande com três selos laranja (🤩, 🎉 e 🧡) entre as palavras e
   o agradecimento embaixo.
   O print veio em 958 × 1704: quadro 1080 × 1920 em escala 0,8870, sem
   corte. Medidas já convertidas.
   Selos: formas medidas no print (estrela de 8 ondas, retângulo arredondado
   e triângulo arredondado); emojis = PNGs da Apple mandados pelo usuário
   (assets/img/rk-*.webp), centrados nos selos.
   Dados usados: ranking (titulo opcional, frase, agradecimento).
   Na frase, os selos podem ser marcados com {estrela}, {festa} e {coracao};
   sem marcas, entram como no print: 🤩 depois da 2ª palavra, 🎉 antes de
   "da WM Trading" e 🧡 no fim.
   ===================================================================== */
(function () {
  /* Cada selo ocupa uma "vaga" na linha: largura da vaga (w), centro do selo a
     partir do começo da vaga (dx) e acima da linha de base (dy). Caixa da forma
     em volta do centro (l, t, largura, altura) e emoji (lado, ex, ey). */
  var SELOS = {
    estrela: { w: 113.45, dx: 61.14, dy: -26.14, caixa: [-66.6, -66.6, 133.2, 133.2],
      forma: '<path d="M66.6 .0C66.6 1.4 66.5 2.9 65.8 4.3C65.1 5.7 63.9 7.1 62.3 8.2C60.8 9.4 58.4 10.3 56.5 11.2C54.6 12.1 52.4 12.8 50.9 13.6C49.4 14.4 48.3 15.2 47.4 16.1C46.5 17.0 46.1 17.9 45.7 18.9C45.3 19.9 44.9 20.9 44.9 22.2C44.9 23.4 45.1 24.7 45.6 26.3C46.1 28.0 47.2 30.0 47.9 32.0C48.6 34.0 49.7 36.4 50.0 38.3C50.2 40.2 50.0 42.0 49.6 43.5C49.1 44.9 48.1 46.1 47.1 47.1C46.1 48.1 44.9 49.1 43.5 49.6C42.0 50.0 40.2 50.2 38.3 49.9C36.4 49.6 34.0 48.6 32.0 47.9C30.0 47.2 28.0 46.1 26.3 45.6C24.7 45.1 23.4 44.9 22.1 44.9C20.9 44.9 19.9 45.2 18.9 45.7C17.9 46.1 17.0 46.6 16.1 47.4C15.2 48.3 14.4 49.3 13.6 50.8C12.8 52.3 12.1 54.6 11.2 56.5C10.3 58.4 9.4 60.9 8.2 62.4C7.1 64.0 5.7 65.1 4.3 65.8C2.9 66.5 1.4 66.6 .0 66.6C-1.4 66.6 -2.9 66.5 -4.3 65.8C-5.7 65.1 -7.1 63.9 -8.2 62.3C-9.4 60.8 -10.3 58.4 -11.2 56.5C-12.1 54.6 -12.8 52.4 -13.6 50.9C-14.4 49.4 -15.2 48.3 -16.1 47.4C-17.0 46.5 -17.9 46.1 -18.9 45.7C-19.9 45.3 -20.9 44.9 -22.2 44.9C-23.4 44.9 -24.7 45.1 -26.3 45.6C-28.0 46.1 -30.0 47.2 -32.0 47.9C-34.0 48.6 -36.4 49.7 -38.3 50.0C-40.2 50.2 -42.0 50.0 -43.5 49.6C-44.9 49.1 -46.1 48.1 -47.1 47.1C-48.1 46.1 -49.1 44.9 -49.6 43.5C-50.0 42.0 -50.2 40.2 -49.9 38.3C-49.6 36.4 -48.6 34.0 -47.9 32.0C-47.2 30.0 -46.1 28.0 -45.6 26.3C-45.1 24.7 -44.9 23.4 -44.9 22.1C-44.9 20.9 -45.2 19.9 -45.7 18.9C-46.1 17.9 -46.6 17.0 -47.4 16.1C-48.3 15.2 -49.3 14.4 -50.8 13.6C-52.3 12.8 -54.6 12.1 -56.5 11.2C-58.4 10.3 -60.9 9.4 -62.4 8.2C-64.0 7.1 -65.1 5.7 -65.8 4.3C-66.5 2.9 -66.6 1.4 -66.6 .0C-66.6 -1.4 -66.5 -2.9 -65.8 -4.3C-65.1 -5.7 -63.9 -7.1 -62.3 -8.2C-60.8 -9.4 -58.4 -10.3 -56.5 -11.2C-54.6 -12.1 -52.4 -12.8 -50.9 -13.6C-49.4 -14.4 -48.3 -15.2 -47.4 -16.1C-46.5 -17.0 -46.1 -17.9 -45.7 -18.9C-45.3 -19.9 -44.9 -20.9 -44.9 -22.2C-44.9 -23.4 -45.1 -24.7 -45.6 -26.3C-46.1 -28.0 -47.2 -30.0 -47.9 -32.0C-48.6 -34.0 -49.7 -36.4 -50.0 -38.3C-50.2 -40.2 -50.0 -42.0 -49.6 -43.5C-49.1 -44.9 -48.1 -46.1 -47.1 -47.1C-46.1 -48.1 -44.9 -49.1 -43.5 -49.6C-42.0 -50.0 -40.2 -50.2 -38.3 -49.9C-36.4 -49.6 -34.0 -48.6 -32.0 -47.9C-30.0 -47.2 -28.0 -46.1 -26.3 -45.6C-24.7 -45.1 -23.4 -44.9 -22.1 -44.9C-20.9 -44.9 -19.9 -45.2 -18.9 -45.7C-17.9 -46.1 -17.0 -46.6 -16.1 -47.4C-15.2 -48.3 -14.4 -49.3 -13.6 -50.8C-12.8 -52.3 -12.1 -54.6 -11.2 -56.5C-10.3 -58.4 -9.4 -60.9 -8.2 -62.4C-7.1 -64.0 -5.7 -65.1 -4.3 -65.8C-2.9 -66.5 -1.4 -66.6 0 -66.6C1.4 -66.6 2.9 -66.5 4.3 -65.8C5.7 -65.1 7.1 -63.9 8.2 -62.3C9.4 -60.8 10.3 -58.4 11.2 -56.5C12.1 -54.6 12.8 -52.4 13.6 -50.9C14.4 -49.4 15.2 -48.3 16.1 -47.4C17.0 -46.5 17.9 -46.1 18.9 -45.7C19.9 -45.3 20.9 -44.9 22.2 -44.9C23.4 -44.9 24.7 -45.1 26.3 -45.6C28.0 -46.1 30.0 -47.2 32.0 -47.9C34.0 -48.6 36.4 -49.7 38.3 -50.0C40.2 -50.2 42.0 -50.0 43.5 -49.6C44.9 -49.1 46.1 -48.1 47.1 -47.1C48.1 -46.1 49.1 -44.9 49.6 -43.5C50.0 -42.0 50.2 -40.2 49.9 -38.3C49.6 -36.4 48.6 -34.0 47.9 -32.0C47.2 -30.0 46.1 -28.0 45.6 -26.3C45.1 -24.7 44.9 -23.4 44.9 -22.1C44.9 -20.9 45.2 -19.9 45.7 -18.9C46.1 -17.9 46.6 -17.0 47.4 -16.1C48.3 -15.2 49.3 -14.4 50.8 -13.6C52.3 -12.8 54.6 -12.1 56.5 -11.2C58.4 -10.3 60.9 -9.4 62.4 -8.2C64.0 -7.1 65.1 -5.7 65.8 -4.3C66.5 -2.9 66.6 -1.4 66.6 .0Z"/>', emoji: [71.77, -0.79, 0.77] },
    festa:   { w: 170.99, dx: 95.99, dy: -23.52, caixa: [-76.4, -52.03, 152.8, 104.05],
      forma: '<rect x="-76.4" y="-52.03" width="152.8" height="104.05" rx="31.08"/>', emoji: [68.62, -0.26, -0.44] },
    coracao: { w: 112.53, dx: 57.53, dy: -32.51, caixa: [-58.8, -51.1, 109.8, 110],
      forma: '<path d="M46.6 .0C46.2 1.4 45.8 2.7 45.5 4.0C45.1 5.3 44.7 6.6 44.4 7.8C44.1 9.1 43.8 10.4 43.5 11.6C43.1 12.9 42.9 14.2 42.5 15.5C42.2 16.8 41.9 18.1 41.5 19.4C41.2 20.7 40.8 22.0 40.4 23.3C40.0 24.7 39.6 26.0 39.2 27.5C38.8 28.9 38.5 30.4 38.1 31.9C37.7 33.5 37.3 35.1 36.7 36.7C36.2 38.3 35.6 40.0 34.8 41.5C34.1 43.0 33.2 44.6 32.2 46.0C31.2 47.4 30.0 48.7 28.8 49.9C27.6 51.1 26.2 52.2 24.8 53.2C23.4 54.2 21.9 55.1 20.3 55.9C18.8 56.6 17.1 57.3 15.5 57.7C13.8 58.2 12.1 58.5 10.3 58.7C8.6 58.8 6.9 58.8 5.1 58.7C3.4 58.6 1.7 58.3 .0 57.8C-1.7 57.4 -3.3 56.8 -4.9 56.0C-6.5 55.3 -8.0 54.4 -9.4 53.4C-10.8 52.4 -12.2 51.2 -13.4 50.1C-14.7 48.9 -15.8 47.7 -17.0 46.6C-18.1 45.4 -19.1 44.3 -20.2 43.2C-21.2 42.2 -22.2 41.2 -23.2 40.2C-24.2 39.2 -25.2 38.3 -26.1 37.3C-27.1 36.4 -28.0 35.4 -29.0 34.5C-29.9 33.6 -30.8 32.6 -31.7 31.7C-32.6 30.8 -33.6 29.9 -34.5 28.9C-35.4 28.0 -36.3 27.1 -37.3 26.1C-38.2 25.2 -39.2 24.2 -40.2 23.2C-41.2 22.2 -42.2 21.2 -43.3 20.2C-44.3 19.1 -45.4 18.1 -46.6 16.9C-47.7 15.8 -48.9 14.7 -50.0 13.4C-51.1 12.1 -52.2 10.8 -53.2 9.4C-54.2 8.0 -55.2 6.5 -55.9 4.9C-56.7 3.3 -57.3 1.7 -57.8 .0C-58.2 -1.7 -58.5 -3.4 -58.6 -5.1C-58.8 -6.9 -58.7 -8.6 -58.6 -10.3C-58.4 -12.0 -58.1 -13.8 -57.6 -15.4C-57.2 -17.1 -56.6 -18.8 -55.8 -20.3C-55.1 -21.9 -54.3 -23.4 -53.3 -24.9C-52.4 -26.3 -51.3 -27.7 -50.1 -28.9C-48.9 -30.1 -47.5 -31.3 -46.1 -32.3C-44.7 -33.3 -43.1 -34.1 -41.5 -34.8C-40.0 -35.6 -38.3 -36.2 -36.7 -36.7C-35.1 -37.3 -33.5 -37.7 -32.0 -38.1C-30.4 -38.5 -29.0 -38.9 -27.5 -39.3C-26.1 -39.7 -24.7 -40.0 -23.3 -40.4C-21.9 -40.7 -20.6 -41.0 -19.3 -41.4C-18.0 -41.7 -16.7 -42.0 -15.4 -42.4C-14.1 -42.7 -12.9 -43.1 -11.6 -43.4C-10.4 -43.8 -9.1 -44.2 -7.9 -44.5C-6.6 -44.9 -5.3 -45.2 -4.0 -45.6C-2.7 -45.9 -1.4 -46.2 0 -46.6C1.4 -47.0 2.7 -47.3 4.2 -47.7C5.6 -48.1 7.1 -48.5 8.6 -48.9C10.2 -49.3 11.8 -49.8 13.4 -50.1C15.1 -50.4 16.8 -50.8 18.5 -50.9C20.2 -51.0 22.0 -51.0 23.7 -50.9C25.4 -50.7 27.2 -50.4 28.8 -50.0C30.5 -49.5 32.2 -48.9 33.7 -48.2C35.3 -47.4 36.8 -46.5 38.2 -45.5C39.6 -44.5 41.0 -43.4 42.2 -42.2C43.4 -40.9 44.5 -39.6 45.5 -38.2C46.5 -36.7 47.3 -35.2 48.1 -33.7C48.8 -32.1 49.4 -30.5 49.9 -28.8C50.4 -27.2 50.7 -25.4 50.8 -23.7C51.0 -22.0 51.0 -20.2 50.9 -18.5C50.7 -16.8 50.4 -15.1 50.1 -13.4C49.8 -11.8 49.4 -10.2 49.0 -8.6C48.6 -7.1 48.2 -5.6 47.8 -4.2C47.4 -2.7 47.0 -1.4 46.6 .0Z"/>', emoji: [64.04, -0.13, -0.21] }
  };

  /* confetes do 🎉: sempre os mesmos (sorteio com semente fixa), saindo da boca
     do cone (em cima, à direita) num leque para cima e para a direita */
  var CORES = ["#FC5000", "#FF8A3D", "#FFC56B", "#FFFFFF", "#FFB088"];
  function confetes() {
    var s = 7, h = "";
    function sorte() { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }
    for (var i = 0; i < 26; i++) {
      var ang = (-150 + sorte() * 175) * Math.PI / 180, dist = 130 + sorte() * 230;
      var x = Math.cos(ang) * dist, y = Math.sin(ang) * dist;
      var redondo = sorte() < .35;
      h += '<i class="rk-confete' + (redondo ? ' rk-bolinha' : '') + '" style="--x:' + x.toFixed(1) + ';--y:' + y.toFixed(1) +
        ';--r:' + Math.round(sorte() * 720 - 360) + 'deg;--c:' + CORES[i % CORES.length] + ';--d:' + (sorte() * .12).toFixed(3) + 's"></i>';
    }
    return '<span class="rk-confetes" aria-hidden="true">' + h + '</span>';
  }

  function selo(nome, i) {
    var c = SELOS[nome], k = c.caixa, e = c.emoji;
    return '<span class="rk-vaga rk-v-' + nome + '" style="--w:' + c.w + ';--dx:' + c.dx + ';--dy:' + c.dy + ';--i:' + i + '">' +
      '<span class="rk-selo"><span class="rk-selo-entra"><span class="rk-selo-vive">' +
        '<svg class="rk-forma" viewBox="' + k.join(" ") + '" style="--l:' + k[0] + ';--t:' + k[1] + ';--sw:' + k[2] + ';--sh:' + k[3] + '">' + c.forma + '</svg>' +
        '<span class="rk-emoji" style="--e:' + e[0] + ';--ex:' + e[1] + ';--ey:' + e[2] + '">' +
          '<img src="assets/img/rk-' + nome + '.webp" alt="" draggable="false"></span>' +
      '</span>' + (nome === "festa" ? confetes() : "") + '</span></span></span>';
  }

  /* palavras + selos, cada um com seu índice na sequência de entrada */
  function frase(txt, F) {
    var partes = String(txt || "").trim().split(/\s+/), itens = [];
    var marcado = /\{(estrela|festa|coracao)\}/.test(txt);
    if (marcado) {
      partes.forEach(function (p) {
        var m = /^\{(estrela|festa|coracao)\}$/.exec(p);
        itens.push(m ? { selo: m[1] } : { txt: p });
      });
    } else {
      itens = partes.map(function (p) { return { txt: p }; });
      var n = itens.length;
      /* 🎉 antes de "da WM…" (ou antes de "WM"); sem "WM", antes das 3 últimas palavras */
      var iWM = partes.indexOf("WM"), iFesta = iWM > 0 ? (/^(da|de|do)$/i.test(partes[iWM - 1]) ? iWM - 1 : iWM) : n - 3;
      if (n >= 4) itens.splice(n, 0, { selo: "coracao" });
      if (n >= 6 && iFesta >= 4) itens.splice(iFesta, 0, { selo: "festa" });
      if (n >= 3) itens.splice(2, 0, { selo: "estrela" });
    }
    /* selo nunca fica sozinho numa linha: 🤩 e 🧡 presos à palavra de antes,
       🎉 à de depois (como no print: "está 🤩", "🎉 da", "2026. 🧡").
       O par vai num trecho sem quebra (espaço não separável não basta:
       o Chrome quebra ao lado de inline-block). */
    var partesHtml = itens.map(function (it, i) {
      return it.selo ? selo(it.selo, i) : '<span class="rk-palavra" style="--i:' + i + '">' + F.esc(it.txt) + '</span>';
    });
    var grupos = [];
    itens.forEach(function (it, i) {
      var colaAntes = it.selo && it.selo !== "festa" && i > 0 && grupos.length;
      var colaDepois = i > 0 && itens[i - 1].selo === "festa" && grupos.length;
      if (colaAntes || colaDepois) grupos[grupos.length - 1].push(partesHtml[i]);
      else grupos.push([partesHtml[i]]);
    });
    var html = grupos.map(function (g) {
      return g.length > 1 ? '<span class="rk-junto">' + g.join(" ") + '</span>' : g[0];
    }).join(" ");
    return { n: itens.length, html: html };
  }

  /* "WM" da marca (js/marca.js) encaixado no print: escala 6,5856, preto a 12,7% */
  var WM = { x: -1212.72, y: 401.33, s: 6.58557 }, WM_L = 607.305, WM_A = 171.216;

  Retro.slide("ranking", {
    referencia: "_referencia/13-ranking.png",

    html: function (d, F) {
      var r = d.ranking || {};
      var titulo = r.titulo || "E tem mais";
      var limpa = String(r.frase || "").replace(/\{(estrela|festa|coracao)\}/g, "").replace(/\s+/g, " ").trim();
      var longa = limpa.length > 80; // frase bem maior que a do print: letra menor (72 em vez de 88)
      var fr = frase(r.frase, F);
      return '' +
'<div class="palco">' +
  '<div class="rk-fundo" aria-hidden="true"></div>' +
  '<div class="rk-wm" aria-hidden="true" style="--x:' + WM.x + ';--y:' + WM.y + ';--w:' + (WM_L * WM.s).toFixed(2) + ';--h:' + (WM_A * WM.s).toFixed(2) + '">' +
    '<div class="rk-wm-entra"><svg viewBox="0 0 ' + WM_L + ' ' + WM_A + '"><path d="' + window.MARCA.WM + '"/></svg></div></div>' +
  '<p class="so-leitor">' + F.esc(titulo) + ': ' + F.esc(limpa) + (r.agradecimento ? ' ' + F.esc(r.agradecimento) : '') + '</p>' +
  '<div class="rk-grupo" aria-hidden="true" style="--n:' + fr.n + '">' +
    '<p class="rk-titulo" data-base="33.6"><span>' + F.esc(titulo) + '</span></p>' +
    '<p class="rk-frase' + (longa ? ' rk-longa' : '') + '" data-base="' + (longa ? 69.68 : 85.16) + '"><span>' + fr.html + '</span></p>' +
    (r.agradecimento ? '<p class="rk-obrigado" data-base="39.15"><span>' + F.esc(r.agradecimento) + '</span></p>' : '') +
  '</div>' +
'</div>';
    }
  });
})();
