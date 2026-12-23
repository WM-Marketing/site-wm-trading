/* Página "comparacoes" · versão para vários clientes (22/12/2026) */
(function () {
  var ICONES = {
    aviao: {"x": 105.0, "w": 176.0, "h": 89.38, "dy": 0, "src": "assets/img/cmp-aviao.webp"},
    campo: {"x": 106.0, "w": 160.0, "h": 110.77, "dy": 0, "src": "assets/img/cmp-campo.svg"},
    carretel: {"x": 106.0, "w": 160.0, "h": 139.13, "dy": 0, "src": "assets/img/cmp-carretel.svg"},
    carro: {"x": 106.0, "w": 160.0, "h": 88.0, "dy": 0, "src": "assets/img/cmp-carro.svg"},
    conteiner: {"x": 105.83, "w": 154.39, "h": 93.97, "dy": 3.76, "src": "assets/img/cmp-conteiner.webp"},
    cubo: {"x": 119.33, "w": 133.33, "h": 140.0, "dy": 0, "src": "assets/img/cmp-cubo.svg"},
    estrada: {"x": 106.0, "w": 160.0, "h": 120.0, "dy": 0, "src": "assets/img/cmp-estrada.svg"},
    nadador: {"x": 119.01, "w": 138.09, "h": 104.11, "dy": 9.62, "src": "assets/img/cmp-nadador.webp"},
    placa: {"x": 125.13, "w": 121.74, "h": 140.0, "dy": 0, "src": "assets/img/cmp-placa.svg"},
    ponte: {"x": 101.58, "w": 163.94, "h": 143.55, "dy": -2.49, "src": "assets/img/cmp-ponte.webp"},
    torre: {"x": 141.2, "w": 89.6, "h": 140.0, "dy": 0, "src": "assets/img/cmp-torre.svg"}
  };
  function fixo(txt) {
    return '<span class="cmp-fixo"><span class="cmp-fantasma">' + txt + '</span><span class="cmp-n">' + txt + '</span></span>';
  }
  /* bloco.foto ({src, x, w, h}): imagem do cliente no lugar do ícone padrão */
  function icone(nome, foto) {
    var c = foto || ICONES[nome];
    return '<div class="cmp-icone cmp-icone-' + nome + '" style="--x:' + c.x + ';--w:' + c.w + ';--h:' + c.h + ';--dy:' + (c.dy || 0) + '">' +
      '<div class="cmp-icone-entra"><img src="' + c.src + '" alt="" draggable="false"></div></div>';
  }
  Retro.slide("comparacoes", {
    tema: "claro",
    html: function (d, F) {
      var c = d.comparacoes || {}, leitor = [c.titulo || ""];
      var html = (c.blocos || []).map(function (b, i) {
        var grande = b.grande ? '<span class="cmp-junto">' + F.esc(b.grande) + '</span>' :
          '<span class="cmp-junto">' + fixo(F.num(b.n, b.casas)) + F.esc(b.big || "") + '</span>' +
          (b.small ? ' <span class="cmp-u">' + F.esc(b.small) + '</span>' : '');
        leitor.push(b.texto);
        return (i ? '<i class="cmp-risco" style="--i:' + i + '"></i>' : '') +
          '<div class="cmp-bloco" style="--i:' + i + '"' + (b.grande ? '' : ' data-fim="' + b.n + '" data-casas="' + b.casas + '"') + '>' +
            icone(b.icone, b.foto) +
            '<p class="cmp-num" data-base="87"><span>' + grande + '</span></p>' +
            '<p class="cmp-texto" data-base="32.7"><span>' + F.esc(b.texto) + '</span></p>' +
          '</div>';
      }).join("");
      return '' +
'<div class="palco">' +
  '<div class="cmp-fundo" aria-hidden="true"></div>' +
  '<p class="so-leitor">' + F.esc(leitor.join(" ")) + '</p>' +
  '<div class="cmp-grupo" aria-hidden="true">' +
    '<p class="cmp-titulo" data-base="33.6"><span>' + F.esc(c.titulo || "") + '</span></p>' +
    html +
  '</div>' +
'</div>';
    },
    entrar: function (el) {
      var blocos = el.querySelectorAll(".cmp-bloco");
      for (var i = 0; i < blocos.length; i++) {
        var b = blocos[i], alvo = b.querySelector(".cmp-n");
        if (alvo) Retro.contar(el, alvo, Number(b.getAttribute("data-fim")), Number(b.getAttribute("data-casas")), 550 + i * 260, 1300);
      }
    }
  });
})();
