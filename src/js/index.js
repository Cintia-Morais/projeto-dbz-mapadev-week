const botoes = document.querySelectorAll(".botao");
const personagens = document.querySelectorAll(".personagem");

botoes.forEach((botao, indice) => {
  botao.addEventListener("click", () => {
    desmarcarBotaoSelecionado();
    marcarBotao(botao);

    desmarcarPersonagemSelecionado();
    mostrarPersonagem(indice);
  });
});

function mostrarPersonagem(indice) {
    personagens[indice].classList.add("selecionado");
}

function desmarcarPersonagemSelecionado() {
    const personagemSelecionado = document.querySelector(
        ".personagem.selecionado"
    );
    personagemSelecionado.classList.remove("selecionado");
}

function marcarBotao(botao) {
    botao.classList.add("selecionado");
}

function desmarcarBotaoSelecionado() {
    const botaoSelecionado = document.querySelector(".botao.selecionado");
    botaoSelecionado.classList.remove("selecionado");
}

