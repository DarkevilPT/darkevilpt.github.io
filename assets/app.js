// Barra de idiomas (Google Translate), botões "Copiar" e "Copiar ligação".
// Não é preciso mexer aqui para editar o guia: o texto está no index.html.

var IDIOMA = (document.cookie.match(/googtrans=\/pt\/([a-z]+)/) || [])[1] || "pt";
if (IDIOMA === "pt-PT") IDIOMA = "pt";

function guardarIdioma(codigo) {
  try { localStorage.setItem("idioma", codigo); } catch (e) {}
}

function mudarIdioma(codigo) {
  if (codigo === "pt") {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + location.hostname;
  } else {
    document.cookie = "googtrans=/pt/" + codigo + "; path=/";
    document.cookie = "googtrans=/pt/" + codigo + "; path=/; domain=" + location.hostname;
  }
  guardarIdioma(codigo);
  location.reload();
}

document.querySelectorAll(".idiomas button").forEach(function (botao) {
  botao.setAttribute("aria-pressed", botao.dataset.lang === IDIOMA ? "true" : "false");
  botao.addEventListener("click", function () { mudarIdioma(botao.dataset.lang); });
});

window.googleTranslateElementInit = function () {
  new google.translate.TranslateElement({ pageLanguage: "pt", autoDisplay: false }, "google_translate_element");
};

function copiar(texto, botao) {
  var etiqueta = botao.getAttribute("data-rotulo") || botao.textContent;
  navigator.clipboard.writeText(texto).then(function () {
    botao.textContent = "Copiado ✓";
    setTimeout(function () { botao.textContent = etiqueta; }, 1500);
  });
}

if (navigator.clipboard) {
  document.querySelectorAll(".cooked pre").forEach(function (pre) {
    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "copiar";
    botao.textContent = "Copiar";
    botao.addEventListener("click", function () { copiar(pre.querySelector("code").textContent.trim(), botao); });
    pre.appendChild(botao);
  });

  var partilhar = document.getElementById("partilhar");
  partilhar.hidden = false;
  partilhar.addEventListener("click", function () { copiar(location.href.split("#")[0], partilhar); });
}
