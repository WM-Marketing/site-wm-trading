/* =====================================================================
   Página 7 · Fornecedores favoritos ("artistas favoritos")
   Cartão laranja com a bandeira do país principal e o % de processos,
   lista dos 3 maiores fornecedores e os portos de saída.
   O print veio em 1066 × 1878: é o quadro de 1080 × 1920 em escala 0,9905,
   cortado (x + 0,7; y + 11,9). Medidas já convertidas.
   Dados usados: origem (paisPrincipal, pctProcessosPaisPrincipal, fornecedores,
   portosSaida)
   ===================================================================== */
(function () {
  /* "saíram da China", "do Japão", "dos Estados Unidos"... (sem a lista: "de") */
  var PREPOSICAO = {
    "China": "da", "Índia": "da", "Alemanha": "da", "Itália": "da", "França": "da", "Coreia do Sul": "da",
    "Tailândia": "da", "Indonésia": "da", "Malásia": "da", "Espanha": "da", "Turquia": "da", "Argentina": "da",
    "Holanda": "da", "Bélgica": "da", "Suécia": "da", "Suíça": "da", "Áustria": "da", "Polônia": "da",
    "Japão": "do", "Vietnã": "do", "México": "do", "Canadá": "do", "Chile": "do", "Paraguai": "do",
    "Uruguai": "do", "Reino Unido": "do", "Estados Unidos": "dos", "Países Baixos": "dos"
  };

  /* bandeiras desenhadas aqui (viewBox 30 × 20). País fora da lista: o cartão fica sem bandeira. */
  function estrela(cx, cy, r, mira) {
    var giro = mira ? Math.atan2(mira[1] - cy, mira[0] - cx) : -Math.PI / 2, p = [];
    for (var k = 0; k < 10; k++) {
      var a = giro + k * Math.PI / 5, rr = k % 2 ? r * .382 : r;
      p.push((cx + rr * Math.cos(a)).toFixed(3) + "," + (cy + rr * Math.sin(a)).toFixed(3));
    }
    return '<polygon points="' + p.join(" ") + '"/>';
  }
  function faixasH(cores) {
    var h = 20 / cores.length;
    return cores.map(function (c, i) { return '<rect y="' + (i * h) + '" width="30" height="' + (h + .05) + '" fill="' + c + '"/>'; }).join("");
  }
  function faixasV(cores) {
    return cores.map(function (c, i) { return '<rect x="' + (i * 10) + '" width="10.05" height="20" fill="' + c + '"/>'; }).join("");
  }
  var BANDEIRAS = {
    "China": function () {
      return '<rect width="30" height="20" fill="#D33345"/><g fill="#FFD143">' + estrela(5, 5, 3) +
        [[10, 2], [12, 4], [12, 7], [10, 9]].map(function (p) { return estrela(p[0], p[1], 1, [5, 5]); }).join("") + '</g>';
    },
    "Vietnã": function () { return '<rect width="30" height="20" fill="#D52B2B"/><g fill="#FFD143">' + estrela(15, 10, 6) + '</g>'; },
    "Japão": function () { return '<rect width="30" height="20" fill="#F4F4F4"/><circle cx="15" cy="10" r="6" fill="#C8102E"/>'; },
    "Alemanha": function () { return faixasH(["#1A1A1A", "#D0202A", "#F6C21C"]); },
    "Holanda": function () { return faixasH(["#C1272D", "#F4F4F4", "#21468B"]); },
    "Países Baixos": function () { return faixasH(["#C1272D", "#F4F4F4", "#21468B"]); },
    "Indonésia": function () { return faixasH(["#D0202A", "#F4F4F4"]); },
    "Itália": function () { return faixasV(["#159447", "#F4F4F4", "#D0202A"]); },
    "França": function () { return faixasV(["#1F3C8C", "#F4F4F4", "#D0202A"]); },
    "Índia": function () { return faixasH(["#F39A2C", "#F4F4F4", "#138845"]) + '<circle cx="15" cy="10" r="2.6" fill="none" stroke="#1C2B7F" stroke-width=".45"/>'; },
    "Tailândia": function () {
      return '<rect width="30" height="20" fill="#C1272D"/><rect y="3.33" width="30" height="13.34" fill="#F4F4F4"/><rect y="6.67" width="30" height="6.66" fill="#2D2A4A"/>';
    }
  };
  var FAIXAS = 16, LARG = 93; // a bandeira ondula em 16 fatias verticais

  function bandeira(pais) {
    var desenho = BANDEIRAS[pais];
    if (!desenho) return "";
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" preserveAspectRatio="none">' + desenho() + '</svg>';
    var url = "url('data:image/svg+xml," + encodeURIComponent(svg) + "')", h = "";
    for (var i = 0; i < FAIXAS; i++) {
      var meio = (i + .5) / FAIXAS;
      /* fase da onda: o brilho máximo fica em 52% da largura, como no print */
      h += '<i style="--i:' + i + ';--fase:' + ((meio - .52) * 360).toFixed(1) + 'deg;--amp:' + (1.6 + 1.6 * meio).toFixed(2) + '"></i>';
    }
    return '<div class="frn-bandeira" aria-hidden="true" style="--svg:' + url + '">' + h + '</div>';
  }

  function fixo(txt, cls) {
    return '<span class="frn-fixo"><span class="frn-fantasma">' + txt + '</span><span class="' + cls + '">' + txt + '</span></span>';
  }
  function processos(n, F) { return F.num(n) + (n === 1 ? " processo" : " processos"); }
  function casas(v) { return Math.round(v * 10) % 10 === 0 ? 0 : 1; }

  Retro.slide("fornecedores", {
    referencia: "_referencia/07-fornecedores.png",

    html: function (d, F) {
      var o = d.origem, pais = o.paisPrincipal, pct = Number(o.pctProcessosPaisPrincipal) || 0;
      var prep = PREPOSICAO[pais] || "de";
      var forn = (o.fornecedores || []).slice(0, 3), portos = o.portosSaida || [];

      var leitor = "Seus fornecedores favoritos. " + F.num(pct, casas(pct)) + "% dos seus processos saíram " + prep + " " + pais + ". " +
        forn.map(function (f, i) { return (i + 1) + ". " + f.nome + ": " + processos(f.processos, F) + ", " + F.milhoes(f.usdMi, "US$") + "."; }).join(" ") +
        (portos.length ? " " + (portos.length === 1 ? "Porto" : "Portos") + " de saída: " + portos.map(function (p) { return p.nome + " " + F.num(p.processos); }).join(", ") + "." : "");

      var linhas = forn.map(function (f, i) {
        var longo = String(f.nome).length > 30; // nome comprido: letra menor, até 2 linhas
        return '<div class="frn-linha' + (longo ? " frn-longo" : "") + '" style="--i:' + i + '">' +
          '<p class="frn-num" data-base="134.03"><span>' + (i + 1) + '</span></p>' +
          '<p class="frn-nome" data-base="' + (longo ? "30.08" : "37.6") + '"><span>' + F.esc(f.nome) + '</span></p>' +
          '<p class="frn-det" data-base="25.2"><span>' + processos(f.processos, F) + ' • ' + F.milhoes(f.usdMi, "US$") + '</span></p>' +
        '</div>';
      }).join("");

      var rodape = portos.length ? '<p class="frn-rodape" data-base="27.23">' + (portos.length === 1 ? "Porto" : "Portos") + " de saída: " +
        portos.map(function (p, i) { return F.esc(p.nome) + ' <b>' + fixo(F.num(p.processos), "frn-n-porto") + '</b>'; }).join(" • ") + '</p>' : "";

      return '' +
'<div class="palco">' +
  '<div class="frn-fundo" aria-hidden="true"></div>' +
  '<p class="so-leitor">' + F.esc(leitor) + '</p>' +
  '<div class="par par-cartao" aria-hidden="true">' +
    '<div class="frn-cartao">' + /* textos com data-base medido a partir do topo do cartão (368,8) */
      bandeira(pais) +
      '<p class="frn-titulo" data-base="233.35"><span>Seus fornecedores favoritos</span></p>' +
      '<p class="frn-pct" data-base="401.84"><span>' + fixo(F.num(pct, casas(pct)), "frn-n-pct") + '%</span></p>' +
      '<p class="frn-frase" data-base="470.85"><span>dos seus processos saíram ' + prep + ' <b>' + F.esc(pais) + '</b></span></p>' +
    '</div>' +
  '</div>' +
  '<div class="frn-baixo" aria-hidden="true">' + linhas +
    '<div class="frn-divisa"></div>' +
    (rodape ? '<div class="frn-rodape-caixa">' + rodape + '</div>' : '') +
  '</div>' +
'</div>';
    },

    entrar: function (el, d) {
      var o = d.origem, pct = Number(o.pctProcessosPaisPrincipal) || 0;
      Retro.contar(el, el.querySelector(".frn-n-pct"), pct, casas(pct), 850, 1400);
      var ns = el.querySelectorAll(".frn-n-porto");
      (o.portosSaida || []).forEach(function (p, i) { if (ns[i]) Retro.contar(el, ns[i], Number(p.processos) || 0, 0, 2050 + i * 120, 1000); });
    }
  });
})();
