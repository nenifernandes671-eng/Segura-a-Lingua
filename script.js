// =========================
// CATEGORIAS
// =========================

const categories = {

    Facil: [

        "sapato",
        "porta",
        "janela",
        "mesa",
        "cadeira",
        "livro",
        "caneta",
        "papel",
        "bola",
        "copo",
        "prato",
        "garfo",
        "faca",
        "colher",
        "cama",
        "travesseiro",
        "cobertor",
        "chuva",
        "sol",
        "lua",
        "estrela",
        "nuvem",
        "vento",
        "fogo",
        "terra",
        "mar",
        "rio",
        "montanha",
        "floresta",
        "animal",
        "peixe",
        "pássaro",
        "gato",
        "cachorro",
        "leão",
        "elefante",
        "urso",
        "coelho",
        "vaca",
        "galinha",
        "fruta",
        "banana",
        "maçã",
        "uva",
        "laranja",
        "limão",
        "manga",
        "abacaxi",
        "tomate",
        "cenoura",
        "batata",
        "arroz",
        "feijão",
        "carne",
        "leite",
        "pão",
        "queijo",
        "pizza",
        "bolo",
        "doce",
        "sorvete",
        "água",
        "suco",
        "café",
        "chá",
        "carro",
        "moto",
        "ônibus",
        "trem",
        "avião",
        "barco",
        "bicicleta",
        "estrada",
        "ponte",
        "cidade",
        "rua",
        "casa",
        "loja",
        "escola",
        "hospital"

    ],

    Medio: [

        "sorte",
        "azar",
        "medo",
        "raiva",
        "alegria",
        "tristeza",
        "amor",
        "ódio",
        "amizade",
        "inveja",
        "saudade",
        "surpresa",
        "dúvida",
        "certeza",
        "erro",
        "acerto",
        "vitória",
        "derrota",
        "desafio",
        "risco",
        "plano",
        "segredo",
        "ideia",
        "problema",
        "solução",
        "decisão",
        "escolha",
        "tempo",
        "pressa",
        "calma",
        "energia",
        "força",
        "fraqueza",
        "coragem",
        "vergonha",
        "orgulho",
       "confusão",
        "caos",
        "ordem",
        "mente",
        "pensamento",
        "memória",
        "história",
        "conversa",
        "palavra",
        "linguagem",
        "resposta",
        "pergunta",
        "jogo",
        "regra",
        "time",
        "grupo",
        "líder",
        "seguidores",
        "trabalho",
        "descanso",
        "viagem",
        "festa",
        "evento",
        "reunião",
        "encontro",
        "despedida",
        "começo",
        "fim",
        "mudança",
        "movimento",
        "ação",
        "reação",
        "sentimento",
        "emoção",
        "sensação",
        "imaginação",
        "realidade",
        "verdade",
        "mentira",
        "confiança",
        "traição",
        "paz",
        "guerra",

    ],

    Dificil: [

       "consciência",
       "inconsciente",
       "percepção",
       "interpretação",
       "abstração",
       "raciocínio",
       "lógica",
       "intuição",
       "memória",
       "atenção",
       "concentração",
       "distração",
       "comportamento",
       "personalidade",
       "identidade",
       "individualidade",
       "coletivo",
       "sociedade",
       "cultura",
       "norma",
       "regra",
       "estrutura",
       "sistema",
       "organização",
       "processo",
       "função",
       "método",
       "estratégia",
       "planejamento",
       "análise",
       "síntese",
       "avaliação",
       "crítica",
       "opinião",
       "perspectiva",
       "visão",
       "ponto",
       "referência",
       "contexto",
       "situação",
       "cenário",
       "ambiente",
       "condição",
       "estado",
       "transição",
       "evolução",
       "adaptação",
       "mudança",
       "transformação",
       "crescimento",
       "desenvolvimento",
       "experiência",
       "aprendizado",
       "conhecimento",
       "sabedoria",
       "ignorância",
      "complexidade",
      "simplicidade",
      "coerência",
      "contradição",
      "equilíbrio",
      "desequilíbrio",
      "estabilidade",
      "instabilidade",
      "estruturação",
      "desestruturação",
      "integração",
      "separação",
      "conexão",
      "desconexão",
      "interação",
      "isolamento",
      "movimento",
      "parada",
      "início",
      "continuação",
      "fim",
      "limite",
      "possibilidade"

    ],

    Hardcore: [
     
        "existência",
        "essência",
        "realidade",
        "ilusão",
        "simulação",
        "representação",
        "abstração",
        "linguagem",
        "significado",
        "semântica",
        "sintaxe",
        "símbolo",
        "interpretação",
        "hermenêutica",
        "epistemologia",
        "ontologia",
        "fenômeno",
        "percepção",
        "consciência",
        "subjetividade",
        "objetividade",
        "relatividade",
        "paradoxo",
        "contradição",
        "ambiguidade",
        "incerteza",
        "probabilidade",
        "estatística",
        "causalidade",
        "correlação",
        "determinismo",
        "aleatoriedade",
        "sistema",
        "estrutura",
        "rede",
        "organização",
        "hierarquia",
        "complexidade",
        "caos",
        "ordem",
        "entropia",
        "equilíbrio",
        "desequilíbrio",
        "evolução",
        "mutação",
        "adaptação",
        "seleção",
        "variação",
        "padrão",
        "anomalia",
        "exceção",
        "regra",
        "norma",
        "desvio",
        "fluxo",
        "dinâmica",
        "estático",
        "processo",
        "evento",
        "fenômeno",
        "evento",
        "transição",
        "limiar",
        "fronteira",
        "campo",
        "dimensão",
        "escala",
        "projeção",
        "reflexo",
        "imagem",
        "construção",
        "desconstrução",
        "narrativa",
        "discurso",
        "ideologia",
        "estrutura",
        "modelo",
        "teoria",
        "hipótese",
        "conceito"

    ]

};

// =========================
// ELEMENTOS
// =========================

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const endScreen = document.getElementById("endScreen");

const startBtn = document.getElementById("startBtn");
const generateBtn = document.getElementById("generateBtn");
const restartBtn = document.getElementById("restartBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

const word = document.getElementById("word");
const wordBox = document.getElementById("wordBox");

const timerElement = document.getElementById("timer");
const counterElement = document.getElementById("counter");

const scoreElement = document.getElementById("score");
const finalScoreElement = document.getElementById("finalScore");
const bestScoreElement = document.getElementById("bestScore");

const categorySelect = document.getElementById("categorySelect");

// =========================
// ESTADO
// =========================

let currentWords = [];
let currentIndex = 0;

let timer = 20;
let interval;

let score = 0;
let bestScore = localStorage.getItem("bestScore") || 0;

// =========================
// TROCAR TELA
// =========================

function showScreen(screen){

    startScreen.classList.remove("active");
    gameScreen.classList.remove("active");
    endScreen.classList.remove("active");

    screen.classList.add("active");
}

// =========================
// EMBARALHAR
// =========================

function shuffle(array){

    for(let i = array.length - 1; i > 0; i--){

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

// =========================
// CARREGAR PALAVRAS
// =========================

function loadWords(){

    const difficulty = categorySelect.value;

    currentWords = [...categories[difficulty]];

    currentWords = shuffle(currentWords);

    currentIndex = 0;

    updateCounter();
}

// =========================
// CONTADOR
// =========================

function updateCounter(){

    counterElement.textContent =
    `${currentIndex} / ${currentWords.length}`;
}

// =========================
// SCORE
// =========================

function updateScore(){

    scoreElement.textContent = score;
}

// =========================
// GERAR PALAVRA
// =========================

function generateWord(){

    if(currentIndex >= currentWords.length){

        word.textContent = "ACABARAM AS PALAVRAS";

        return;
    }

    wordBox.classList.remove("animate");

    void wordBox.offsetWidth;

    wordBox.classList.add("animate");

    // palavra atual
    word.textContent = currentWords[currentIndex];

    // adiciona score
    score += 10;

    updateScore();

    // próxima posição
    currentIndex++;

    updateCounter();
}

// =========================
// TIMER
// =========================

function startTimer(){

    timer = Infinity;

    timerElement.textContent = timer;

    clearInterval(interval);

    interval = setInterval(() => {

        timer--;

        timerElement.textContent = timer;

        if(timer <= 0){

            clearInterval(interval);

            finalScoreElement.textContent = score;

            if(score > bestScore){

                bestScore = score;

                localStorage.setItem("bestScore", bestScore);
            }

            bestScoreElement.textContent = bestScore;

            showScreen(endScreen);
        }

    }, 1000);
}

// =========================
// INICIAR JOGO
// =========================

function startGame(){

    showScreen(gameScreen);

    loadWords();

    startTimer();

    score = 0;

    updateScore();

    word.textContent = "CLIQUE EM GERAR";
}

// =========================
// REINICIAR
// =========================

function restartGame(){

    clearInterval(interval);

    loadWords();

    score = 0;

    updateScore();

    startTimer();

    word.textContent = "CLIQUE EM GERAR";
}

// =========================
// EVENTOS
// =========================

startBtn.addEventListener("click", startGame);

playAgainBtn.addEventListener("click", startGame);

generateBtn.addEventListener("click", generateWord);

restartBtn.addEventListener("click", restartGame);

categorySelect.addEventListener("change", () => {

    loadWords();

    word.textContent = "CATEGORIA ALTERADA";
});