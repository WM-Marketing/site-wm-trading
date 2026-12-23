/* Carrega os dados do cliente e liga a retrospectiva.
   - No computador (desenvolvimento): index.html?c=byd  →  dados/byd.js, aberto.
   - No site (pasta montada por ferramentas/publicar.mjs, que troca PUBLICADO
     para true): só com o código do cliente — no link, depois do #, ou digitado
     na tela de acesso. Ver js/acesso.js. */
(function () {
  var PUBLICADO = true; // a ferramenta de publicação troca para true na cópia do site

  function falha(msg) {
    document.getElementById("app").innerHTML = '<p class="erro">' + msg + "</p>";
  }

  /* espera as fontes (para as animações não começarem com fonte provisória) e liga;
     a promessa resolve quando a primeira página já está montada */
  function ligar(dados) {
    return new Promise(function (resolve) {
      var pronto = false;
      function liga() {
        if (pronto) return;
        pronto = true;
        var so = dados.paginas; // páginas deste cliente; sem a lista, mostra todas
        window.Retro.iniciar(dados, window.RETRO_PAGINAS.filter(function (p) { return !so || so.indexOf(p.id) >= 0; }));
        resolve();
      }
      if (document.fonts && document.fonts.load) {
        Promise.all([
          document.fonts.load('400 1em "Blauer Nue"'),
          document.fonts.load('600 1em "Blauer Nue"'),
          document.fonts.load('800 1em "Blauer Nue"'),
          document.fonts.load('300 1em "Blauer Nue"'),
          document.fonts.load('700 1em "Blauer Nue"')
        ]).then(liga, liga);
        setTimeout(liga, 2500);
      } else liga();
    });
  }

  var params = new URLSearchParams(location.search);

  if (PUBLICADO || params.has("acesso")) {
    // ?acesso no computador mostra a tela de acesso (só para conferir o visual)
    window.RetroAcesso.iniciar(ligar);
    return;
  }

  var slug = (params.get("c") || "byd").toLowerCase();
  if (!/^[a-z0-9-]{1,40}$/.test(slug)) slug = "byd";
  var s = document.createElement("script");
  s.src = "dados/" + slug + ".js";
  s.onerror = function () { falha("Não encontrei os dados deste cliente."); };
  s.onload = function () {
    if (!window.RETRO_DADOS) return falha("O arquivo de dados está vazio.");
    ligar(window.RETRO_DADOS);
  };
  document.head.appendChild(s);
})();
