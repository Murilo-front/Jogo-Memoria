// -----Reorganiza os cards aleatóriamente

// Seleciona o elemento pai dos cards e cria array com seus elementos filhos => os cards
const container_cards = document.getElementById("container_cards");
const cards_array = Array.from(container_cards.children);

// Função de embaralhamento (Fisher-Yates)
// Cria loop que começa no ultimo elemento, dura enquanto i for maior que zero (até percorrer todo o array), e decrementa o valor do mesmo a cada passo
for (let i = cards_array.length - 1; i > 0; i--) {
  // Cria variavel j que simula aleatóriedade de numeros entre os intervalos de 0 a i, arredondando-os para baixo => retorna números inteiros
  const j = Math.floor(Math.random() * (i + 1));
  // Cria array temporário que troca os valores de posição i com um valor aleatório j, e vice-versa
  [cards_array[i], cards_array[j]] = [cards_array[j], cards_array[i]];
}

// Para cada card anexa valores do array temporário como filhos do container
cards_array.forEach((card_array) => container_cards.appendChild(card_array));

// -----Validação dos cards

// Cria variavel que vai armazenar informoções do primeiro card selecionado
let primeiroClique = null;

// Seleciona todos os cards
const cards = document.querySelectorAll(".card");

// Cria uma função que aguarda evento de clique para acionar outro evento, para cada um dos cards
cards.forEach((card) => {
  card.addEventListener("click", (event) => {
    // Variavel que seleciona o card clicado
    let elemento = event.target;

    // Verifica se já tem a classe "selecionado", se sim, retorna, caso não prossegue
    if (elemento.classList.contains("selecionado")) return;

    // Adciona "selecionado" na classe e pega o valor de dataset do card
    elemento.classList.add("selecionado");
    let valor = elemento.dataset.valor;

    // Caso variavel "primeiroClique" esteja vazia, armazena tanto o elemento card => util para alterar a classe do primeiro elemento
    // Quanto o valor do dataset, do card em questão
    if (primeiroClique === null) {
      primeiroClique = { elemento, valor };
      console.log(primeiroClique);

      // Caso já possua valor, cria valicação entre os datasets do segundo card selecionado e do primeiro
      // Em caso de combinação correta, mantém elemento de classe
      // Caso de combinação errada, usa função de setTimeout para aguardar um tempo para remover elemento de classe de ambos os cards
    } else {
      if (primeiroClique.valor === valor) {
        console.log("Combinação correta");
      } else {
        console.log("Combinação incorreta");
        const primeiro = primeiroClique.elemento;
        setTimeout(() => {
          primeiro.classList.remove("selecionado");
          elemento.classList.remove("selecionado");
        }, 2000);
      }

      // Anula o valor da variavel para a proxima tentativa
      primeiroClique = null;
    }
  });
});
