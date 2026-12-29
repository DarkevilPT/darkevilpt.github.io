// Botões "Copiar" nos blocos de código e "Partilhar" na publicação.
// Não é preciso mexer aqui para editar o guia.
function copiar(texto, botao) {
  var original = botao.textContent;
  navigator.clipboard.writeText(texto).then(function () {
    botao.textContent = "Copiado ✓";
    setTimeout(function () { botao.textContent = original; }, 1500);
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
