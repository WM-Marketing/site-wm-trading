/* =====================================================================
   Página 12 · Para ter uma ideia…
   Fundo claro, título e até 4 comparações (ícone 3D, número grande em
   laranja e frase), separadas por riscos cinza.
   O print veio em 988 × 1750: quadro 1080 × 1920 em escala 0,9108, sem
   corte (as últimas colunas/linhas eram borda). Medidas já convertidas.
   Ícones: PNGs mandados pelo usuário (ponte, contêiner e os emojis 🏊🏻 e ⚙️),
   recortados em assets/img/cmp-*.webp e encaixados no print.
   Dados usados: comparacoes (filaConteineresKm, referenciaFila,
   intervaloEntreConteineres, piscinasOlimpicas, pecasNoAnoMi, pecasPorDia)
   ===================================================================== */
(function () {
  var NB = " ";  // segura palavras juntas para quebrar as linhas como no print

  function fixo(txt) {
    return '<span class="cmp-fixo"><span class="cmp-fantasma">' + txt + '</span><span class="cmp-n">' + txt + '</span></span>';
  }
  function casas(v) { return Math.round(v * 10) % 10 === 0 ? 0 : 1; }
  function num(v) { return v != null && v !== "" && !isNaN(Number(v)); }
  function plural(n, um, varios) { return n < 2 ? um : varios; }

  /* "5h21" → { h: 5, m: 21 } */
  function intervalo(txt) {
    var m = /^\s*(\d+)\s*h\s*(\d{1,2})?\s*$/i.exec(String(txt || ""));
    return m ? { h: Number(m[1]), m: Number(m[2] || 0) } : null;
  }

  /* Ícones: caixa no layout (x, largura, altura) e quanto o centro fica acima (−)
     ou abaixo (+) do meio do bloco de texto, medidos no print. */
  var ICONES = {
    ponte:      { x: 101.58, w: 163.94, h: 143.55, dy: -2.49 },
    conteiner:  { x: 105.83, w: 154.39, h: 93.97,  dy: 3.76 },
    nadador:    { x: 119.01, w: 138.09, h: 104.11, dy: 9.62 },
    engrenagem: { x: 119.01, w: 138.10, h: 138.10, dy: -16.73 }
  };
  function icone(nome) {
    var c = ICONES[nome];
    return '<div class="cmp-icone cmp-icone-' + nome + '" style="--x:' + c.x + ';--w:' + c.w + ';--h:' + c.h + ';--dy:' + c.dy + '">' +
      '<div class="cmp-icone-entra"><img src="assets/img/cmp-' + nome + '.webp" alt="" draggable="false"></div></div>';
  }

  Retro.slide("comparacoes", {
    referencia: "_referencia/12-comparacoes.png",
    tema: "claro",

    html: function (d, F) {
      var c = d.comparacoes || {};
      var blocos = [];

      /* 1 · fila de contêineres */
      if (num(c.filaConteineresKm)) {
        var km = Number(c.filaConteineresKm), kmTxt = F.num(km, casas(km));
        var ref = c.referenciaFila || {}, frase = "Enfileirados, seus contêineres formariam" + NB + "uma" + NB + "fila de " + kmTxt + NB + "km";
        if (ref.nome && num(ref.km)) {
          var rkm = Number(ref.km), art = ref.artigo || "a", rTxt = F.esc(ref.nome) + " (" + F.num(rkm, casas(rkm)) + NB + "km).";
          frase += km >= rkm
            ? NB + "– mais longa" + NB + "que" + NB + art + " " + rTxt
            : NB + "– " + F.num(Math.round(km / rkm * 100)) + "% da extensão d" + art + " " + rTxt;
        } else frase += ".";
        blocos.push({ ic: "ponte", fim: km, casas: casas(km), grande: fixo(kmTxt) + " km", frase: frase });
      }

      /* 2 · intervalo entre contêineres */
      if (c.intervaloEntreConteineres) {
        var iv = intervalo(c.intervaloEntreConteineres), quando;
        if (iv) {
          var partes = [];
          if (iv.h) partes.push(iv.h + " " + plural(iv.h, "hora", "horas"));
          if (iv.m) partes.push(iv.m + " " + plural(iv.m, "minuto", "minutos"));
          quando = partes.join(" e ") || "0 minuto";
        } else quando = F.esc(c.intervaloEntreConteineres);
        blocos.push({ ic: "conteiner", grande: '<span class="cmp-junto">a cada ' + F.esc(String(c.intervaloEntreConteineres).replace(/\s+/g, "")) + '</span>',
          frase: "Em média, um contêiner seu embarcou a" + NB + "cada " + quando + ", o ano todo." });
      }

      /* 3 · piscinas olímpicas */
      if (num(c.piscinasOlimpicas)) {
        var p = Number(c.piscinasOlimpicas), pTxt = F.num(p, casas(p));
        blocos.push({ ic: "nadador", fim: p, casas: casas(p), grande: fixo(pTxt) + " " + plural(p, "piscina", "piscinas"),
          frase: "O volume da sua carga encheria " + pTxt + " " + plural(p, "piscina" + NB + "olímpica.", "piscinas" + NB + "olímpicas.") });
      }

      /* 4 · peças */
      if (num(c.pecasPorDia)) {
        var pd = Number(c.pecasPorDia), pdTxt = F.num(pd);
        var fr = "";
        if (num(c.pecasNoAnoMi)) {
          var mi = Number(c.pecasNoAnoMi);
          var ano = mi >= 1 ? F.num(mi, casas(mi)) + " " + plural(mi, "milhão", "milhões") + " de peças" : F.num(Math.round(mi * 1000)) + " mil peças";
          fr = "Foram " + ano + " no ano" + NB + "– " + pdTxt + NB + "por" + NB + "dia, todos os dias.";
        } else fr = pdTxt + " " + plural(pd, "peça", "peças") + " por dia, todos os dias.";
        /* quebra sempre como no print: "8.551 peças" / "por dia" */
        blocos.push({ ic: "engrenagem", fim: pd, casas: 0, frase: fr,
          grande: '<span class="cmp-junto">' + fixo(pdTxt) + " " + plural(pd, "peça", "peças") + '</span> <span class="cmp-junto">por dia</span>' });
      }

      var leitor = ["Para ter uma ideia:"];
      var html = blocos.map(function (b, i) {
        leitor.push(b.frase.replace(/ /g, " ").replace(/<[^>]+>/g, ""));
        return (i ? '<i class="cmp-risco" style="--i:' + i + '"></i>' : '') +
          '<div class="cmp-bloco" style="--i:' + i + '"' + (b.fim != null ? ' data-fim="' + b.fim + '" data-casas="' + b.casas + '"' : '') + '>' +
            icone(b.ic) +
            '<p class="cmp-num" data-base="87"><span>' + b.grande + '</span></p>' +
            '<p class="cmp-texto" data-base="32.7"><span>' + b.frase + '</span></p>' +
          '</div>';
      }).join("");

      return '' +
'<div class="palco">' +
  '<div class="cmp-fundo" aria-hidden="true"></div>' +
  '<p class="so-leitor">' + leitor.join(" ") + '</p>' +
  '<div class="cmp-grupo" aria-hidden="true">' +
    '<p class="cmp-titulo" data-base="33.6"><span>Para ter uma ideia…</span></p>' +
    html +
  '</div>' +
'</div>';
    },

    entrar: function (el) {
      /* cada número conta junto com a entrada do seu bloco (ver a sequência no CSS) */
      var blocos = el.querySelectorAll(".cmp-bloco");
      for (var i = 0; i < blocos.length; i++) {
        var b = blocos[i], alvo = b.querySelector(".cmp-n");
        if (alvo) Retro.contar(el, alvo, Number(b.getAttribute("data-fim")), Number(b.getAttribute("data-casas")), 550 + i * 260, 1300);
      }
    }
  });
})();
