const botoes = document.querySelectorAll(".btn-proximo");

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    const atual = document.querySelector(".ativo");
    const proximoId = "passo-" + botao.dataset.proximo;
    const proximo = document.getElementById(proximoId);

    atual.classList.remove("ativo");
    proximo.classList.add("ativo");
  });
});