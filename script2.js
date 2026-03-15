// Aqui será nosso contador.
let contadorAtual = 0;

// Acessando onde irá mostrar o numero na interface.
const elementoNumero = document.getElementById("result");

// Acessando o botão Aumentar
const botaoIncrementar = document.getElementById("aumentar");

// Acessando o botão Diminuir
const botaoDecrementar = document.getElementById("diminuir");

// Acessando o  botão Resetar.
const botaoReset = document.getElementById("resetar");

// Evento para resetar.
botaoReset.addEventListener("click", resetar);

// Evento para diminuir.
botaoDecrementar.addEventListener("click", decrementar);

// Evento para aumentar.
botaoIncrementar.addEventListener("click", incrementar);

// Função para atualizar a interface.
function atualizarInterface() {
  elementoNumero.textContent = contadorAtual;
  if (contadorAtual > 0) {
    elementoNumero.style.color = "green"
  } else if (contadorAtual < 0 ) {
    elementoNumero.style.color = "red"
  } else {
    elementoNumero.style.color = "white"
  }
}

// Função para aumentar.
function incrementar() {
  contadorAtual++;
  atualizarInterface();
}

// Função para diminuir.
function decrementar() {
  contadorAtual--;
  atualizarInterface();
}

// Função para resetar.
function resetar() {
  contadorAtual = 0;
  atualizarInterface();
}

