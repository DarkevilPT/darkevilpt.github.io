// Language bar (Google Translate), "Copy" buttons and "Copy link".
// To edit the guide you only need index.html — the text is in English there.

var IDIOMA = (document.cookie.match(/googtrans=\/en\/([a-z-]+)/) || [])[1] || "en";

// Optional: ?lang=pt in the address switches language directly.
var pedido = new URLSearchParams(location.search).get("lang");
if (pedido && pedido !== IDIOMA) {
  mudarIdioma(pedido);
}

function mudarIdioma(codigo) {
  if (codigo === "en") {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + location.hostname;
  } else {
    document.cookie = "googtrans=/en/" + codigo + "; path=/";
    document.cookie = "googtrans=/en/" + codigo + "; path=/; domain=" + location.hostname;
  }
  try { localStorage.setItem("idioma", codigo); } catch (e) {}
  location.reload();
}

document.querySelectorAll(".idiomas button").forEach(function (botao) {
  botao.setAttribute("aria-pressed", botao.dataset.lang === IDIOMA ? "true" : "false");
  botao.addEventListener("click", function () { mudarIdioma(botao.dataset.lang); });
});

window.googleTranslateElementInit = function () {
  new google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "google_translate_element");
};

function copiar(texto, botao) {
  var etiqueta = botao.getAttribute("data-rotulo") || botao.textContent;
  navigator.clipboard.writeText(texto).then(function () {
    botao.textContent = "Copied ✓";
    setTimeout(function () { botao.textContent = etiqueta; }, 1500);
  });
}

if (navigator.clipboard) {
  document.querySelectorAll(".cooked pre").forEach(function (pre) {
    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "copiar";
    botao.textContent = "Copy";
    botao.addEventListener("click", function () { copiar(pre.querySelector("code").textContent.trim(), botao); });
    pre.appendChild(botao);
  });

  var partilhar = document.getElementById("partilhar");
  partilhar.hidden = false;
  partilhar.addEventListener("click", function () { copiar(location.href.split("#")[0], partilhar); });
}
