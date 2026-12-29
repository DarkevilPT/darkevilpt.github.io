(function () {
  "use strict";
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  // Tema claro/escuro (por omissão segue o sistema)
  var root = document.documentElement;
  $("#tema-btn").addEventListener("click", function () {
    var escuro = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = escuro ? "light" : "dark";
    try { localStorage.setItem("tema", root.dataset.theme); } catch (e) {}
  });

  // Página inicial: menu no telemóvel, filtro por categoria e procura
  var lista = $("#lista-topicos");
  if (lista) {
    var categoria = "";
    var caixa = $("#q");
    var filtrar = function () {
      var termo = caixa.value.trim().toLowerCase();
      var visiveis = 0;
      $$("tr", lista).forEach(function (tr) {
        var ok = (!categoria || tr.dataset.cat === categoria) &&
                 tr.textContent.toLowerCase().indexOf(termo) !== -1;
        tr.hidden = !ok;
        if (ok) visiveis++;
      });
      $("#sem-resultados").hidden = visiveis > 0;
    };
    $$("[data-filtro]").forEach(function (b) {
      b.addEventListener("click", function () {
        categoria = b.dataset.filtro;
        $$("[data-filtro]").forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        filtrar();
      });
    });
    caixa.addEventListener("input", filtrar);
    $(".procura").addEventListener("submit", function (e) { e.preventDefault(); filtrar(); });
    caixa.value = new URLSearchParams(location.search).get("q") || "";
    if (caixa.value) filtrar();
    $("#menu-btn").addEventListener("click", function () {
      var aberta = $(".lateral").classList.toggle("aberta");
      this.setAttribute("aria-expanded", String(aberta));
    });
  }

  // Gostos
  $$(".gosto").forEach(function (b) {
    b.addEventListener("click", function () {
      var ativo = b.getAttribute("aria-pressed") !== "true";
      var n = $("span", b);
      n.textContent = Number(n.textContent) + (ativo ? 1 : -1);
      b.setAttribute("aria-pressed", String(ativo));
    });
  });

  // Saltar para um post e destacá-lo
  function destacar(id) {
    var post = document.getElementById(id);
    if (!post || !post.classList.contains("post")) return;
    post.classList.add("destacado");
    setTimeout(function () { post.classList.remove("destacado"); }, 1600);
  }
  $$('a[href^="#post-"]').forEach(function (a) {
    a.addEventListener("click", function () { destacar(a.getAttribute("href").slice(1)); });
  });
  if (location.hash) destacar(location.hash.slice(1));

  // Responder
  var compositor = $("#compositor");
  $$(".responder").forEach(function (b) {
    b.addEventListener("click", function () {
      compositor.hidden = false;
      $("#resposta-a").textContent = b.dataset.para || "ao tópico";
      compositor.scrollIntoView({ block: "center" });
    });
  });

  // Partilhar e sinalizar
  function aviso(botao, texto) {
    var antes = botao.innerHTML;
    botao.textContent = texto;
    botao.disabled = true;
    setTimeout(function () { botao.innerHTML = antes; botao.disabled = false; }, 1400);
  }
  $$(".partilhar").forEach(function (b) {
    b.addEventListener("click", function () {
      var url = location.href.split("#")[0] + "#" + b.closest(".post").id;
      if (!navigator.clipboard) return aviso(b, "Usa o endereço da barra");
      navigator.clipboard.writeText(url).then(
        function () { aviso(b, "Ligação copiada"); },
        function () { aviso(b, "Não foi possível copiar"); });
    });
  });
  $$(".sinalizar").forEach(function (b) {
    b.addEventListener("click", function () { aviso(b, "Exemplo: sem moderação"); });
  });

  // Botão "copiar" nos blocos de código
  $$(".cooked pre").forEach(function (pre) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "copiar";
    b.textContent = "copiar";
    b.addEventListener("click", function () {
      if (!navigator.clipboard) return aviso(b, "selecciona e copia");
      navigator.clipboard.writeText($("code", pre).textContent).then(
        function () { aviso(b, "copiado"); },
        function () { aviso(b, "falhou"); });
    });
    pre.appendChild(b);
  });

  // Cronologia à direita
  var trilho = $("#trilho");
  if (trilho) {
    var posts = $$(".post");
    var pega = $(".pega", trilho);
    var atualizar = function () {
      var atual = 0;
      posts.forEach(function (p, i) { if (p.getBoundingClientRect().top < innerHeight * 0.4) atual = i; });
      if (innerHeight + scrollY >= document.body.scrollHeight - 4) atual = posts.length - 1;
      pega.style.top = (atual / (posts.length - 1)) * (trilho.clientHeight - pega.offsetHeight) + "px";
      $("b", pega).textContent = (atual + 1) + " / " + posts.length;
      $("small", pega).textContent = $("time", posts[atual]).textContent;
    };
    trilho.addEventListener("click", function (e) {
      var r = trilho.getBoundingClientRect();
      var i = Math.round(((e.clientY - r.top) / r.height) * (posts.length - 1));
      posts[i].scrollIntoView();
      destacar(posts[i].id);
    });
    addEventListener("scroll", atualizar, { passive: true });
    addEventListener("resize", atualizar);
    atualizar();
  }
})();
