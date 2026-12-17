/* Acesso por código (só na versão do site).
   Cada cliente tem um código de 12 letras/números (ex.: K7QM-4XPT-9HCW). O link
   que ele recebe traz o código depois do # — essa parte nunca vai ao servidor.
   Do código saem:
   - o nome do arquivo dos dados: d/<SHA-256 de PREFIXO+código, 32 hex>.bin
   - a chave que decifra o arquivo (PBKDF2-SHA256 → AES-256-GCM).
   Sem o código não há como achar nem ler os dados. Arquivo: sal(16) | iv(12) | cifra+tag.
   ALFABETO, TAMANHO, PREFIXO e VOLTAS têm de ser iguais aos de ferramentas/publicar.mjs.
   O código sai do endereço logo na entrada e fica só nesta aba (sessionStorage),
   para recarregar a página sem pedir de novo. */
(function () {
  var ALFABETO = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // sem 0, 1, I e O
  var TAMANHO = 12, PREFIXO = "retrospectiva-wm:", VOLTAS = 200000, GUARDA = "retro-codigo";
  var te = new TextEncoder();

  function normalizar(txt) {
    txt = String(txt || "");
    var h = txt.lastIndexOf("#");
    if (h >= 0) txt = txt.slice(h + 1);
    return txt.toUpperCase().replace(/[^0-9A-Z]/g, "");
  }
  function valido(c) {
    if (c.length !== TAMANHO) return false;
    for (var i = 0; i < c.length; i++) if (ALFABETO.indexOf(c[i]) < 0) return false;
    return true;
  }
  function formatar(c) { return c.replace(/(.{4})(?=.)/g, "$1-"); }
  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) { return (b < 16 ? "0" : "") + b.toString(16); }).join("");
  }
  function guardar(c) { try { c ? sessionStorage.setItem(GUARDA, c) : sessionStorage.removeItem(GUARDA); } catch (e) {} }
  function guardado() { try { return sessionStorage.getItem(GUARDA) || ""; } catch (e) { return ""; } }

  function erro(tipo) { var e = new Error(tipo); e.tipo = tipo; return e; }

  function abrir(codigo) {
    var sub = window.crypto && window.crypto.subtle;
    if (!sub) return Promise.reject(erro("inseguro"));
    return sub.digest("SHA-256", te.encode(PREFIXO + codigo)).then(function (h) {
      return fetch("d/" + hex(h).slice(0, 32) + ".bin", { cache: "no-store" })
        .catch(function () { throw erro("rede"); });
    }).then(function (r) {
      if (r.status >= 500) throw erro("rede");
      if (!r.ok) throw erro("codigo");
      return r.arrayBuffer();
    }).then(function (buf) {
      var b = new Uint8Array(buf);
      if (b.length < 16 + 12 + 17) throw erro("codigo");
      return sub.importKey("raw", te.encode(codigo), "PBKDF2", false, ["deriveKey"]).then(function (base) {
        return sub.deriveKey({ name: "PBKDF2", salt: b.subarray(0, 16), iterations: VOLTAS, hash: "SHA-256" },
          base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      }).then(function (k) {
        return sub.decrypt({ name: "AES-GCM", iv: b.subarray(16, 28) }, k, b.subarray(28));
      }).then(function (claro) {
        return JSON.parse(new TextDecoder().decode(claro));
      }, function () { throw erro("codigo"); });
    });
  }

  var MENSAGEM = {
    vazio: "Digite o código de acesso.",
    formato: "O código tem 12 letras e números, como no link que você recebeu.",
    codigo: "Código não encontrado. Confira se digitou igual ao que recebeu.",
    rede: "Não foi possível abrir agora. Confira a conexão e tente de novo.",
    inseguro: "Abra pelo endereço seguro (https://) que você recebeu."
  };

  function iniciar(ligar) {
    var app = document.getElementById("app");
    var ano = (document.title.match(/\d{4}/) || [""])[0];
    var marca = window.MARCA ? window.MARCA.WM : "";

    // código no link: guarda e tira do endereço antes de o motor ler o # como página
    var doLink = normalizar(location.hash);
    if (valido(doLink)) {
      guardar(doLink);
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    }
    var codigo = guardado();

    var tela = document.createElement("div");
    tela.className = "acesso" + (codigo ? " abrindo" : "");
    tela.innerHTML =
      '<div class="acesso-fundo" aria-hidden="true"><svg class="acesso-wm" viewBox="0 0 607.305 171.216"><path d="' + marca + '"/></svg></div>' +
      '<form class="acesso-caixa" novalidate>' +
        '<svg class="acesso-marca" viewBox="0 0 607.305 171.216" role="img" aria-label="WM Trading"><path d="' + marca + '"/></svg>' +
        '<h1 class="acesso-titulo">Retrospectiva ' + ano + '</h1>' +
        '<p class="acesso-texto">Digite o código de acesso que você recebeu da WM Trading.</p>' +
        '<label class="so-leitor" for="acesso-codigo">Código de acesso</label>' +
        '<input id="acesso-codigo" class="acesso-campo" type="text" placeholder="XXXX-XXXX-XXXX" ' +
          'autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go">' +
        '<button class="acesso-botao" type="submit">Ver minha retrospectiva</button>' +
        '<p class="acesso-erro" role="alert"></p>' +
        '<p class="acesso-status" aria-live="polite">Abrindo sua retrospectiva…</p>' +
      '</form>' +
      '<p class="acesso-rodape">wmtrading.com.br</p>';
    app.appendChild(tela);

    var form = tela.querySelector("form"), campo = tela.querySelector(".acesso-campo"),
        botao = tela.querySelector(".acesso-botao"), aviso = tela.querySelector(".acesso-erro");
    var ocupado = false;

    function mostrarErro(tipo) {
      ocupado = false;
      tela.classList.remove("abrindo");
      botao.disabled = false; botao.textContent = "Ver minha retrospectiva";
      aviso.textContent = MENSAGEM[tipo] || MENSAGEM.rede;
      form.classList.remove("com-erro"); void form.offsetWidth; form.classList.add("com-erro");
    }

    function tentar(c) {
      ocupado = true;
      botao.disabled = true; botao.textContent = "Abrindo…"; aviso.textContent = "";
      abrir(c).then(function (dados) {
        guardar(c);
        return ligar(dados).then(function () {
          tela.classList.add("saindo");
          setTimeout(function () { tela.remove(); }, 700);
        });
      }).catch(function (e) {
        if (e && e.tipo === "codigo") guardar("");
        mostrarErro(e && e.tipo);
      });
    }

    campo.addEventListener("input", function () {
      var c = normalizar(campo.value).slice(0, TAMANHO), f = formatar(c);
      if (f !== campo.value) campo.value = f;
      aviso.textContent = ""; form.classList.remove("com-erro");
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (ocupado) return;
      var c = normalizar(campo.value);
      if (!c) return mostrarErro("vazio");
      if (!valido(c)) return mostrarErro("formato");
      campo.blur();
      tentar(c);
    });

    if (codigo) tentar(codigo);
    else if (window.matchMedia && matchMedia("(pointer: fine)").matches) campo.focus();
  }

  window.RetroAcesso = { iniciar: iniciar, normalizar: normalizar, valido: valido };
})();
