// Tamanho de cada quadrado e quantidade de linhas/colunas
const blockSize = 25;
const totalRow = 20;
const totalCol = 20;

let board;
let context;

// Posição inicial da cobra (cabeça)
let snakeX = blockSize * 5;
let snakeY = blockSize * 5;

// Direção da cobra (velocidade)
let speedX = 0; // -1, 0, 1
let speedY = 0;

// Corpo da cobra (array de [x, y])
let snakeBody = [];

// Comida
let foodX;
let foodY;

// Estado do jogo
let gameOver = false;
let score = 0;

window.onload = function () {
    board = document.getElementById("board");
    board.height = totalRow * blockSize;
    board.width = totalCol * blockSize;
    context = board.getContext("2d");

    colocarComida();
    document.addEventListener("keydown", mudarDirecao);

    // Atualiza o jogo 10 vezes por segundo
    setInterval(atualizar, 1000 / 10);
};

function atualizar() {
    if (gameOver) return;

    // Fundo do jogo
    context.fillStyle = "#202020";
    context.fillRect(0, 0, board.width, board.height);

    // Desenha a comida
    context.fillStyle = "#ff0000";
    context.fillRect(foodX, foodY, blockSize, blockSize);

    // Verifica se a cobra comeu a comida
    if (snakeX === foodX && snakeY === foodY) {
        snakeBody.push([foodX, foodY]);
        score++;
        document.getElementById("score").textContent = score;
        colocarComida();
    }

    // Move o corpo da cobra (do fim para o começo)
    for (let i = snakeBody.length - 1; i > 0; i--) {
        snakeBody[i] = snakeBody[i - 1];
    }
    if (snakeBody.length > 0) {
        snakeBody[0] = [snakeX, snakeY];
    }

    // Atualiza a posição da cabeça
    snakeX += speedX * blockSize;
    snakeY += speedY * blockSize;

    // Desenha a cobra
    context.fillStyle = "#00ff00";
    context.fillRect(snakeX, snakeY, blockSize, blockSize);
    for (let i = 0; i < snakeBody.length; i++) {
        context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize);
    }

    // Colisão com bordas
    if (
        snakeX < 0 ||
        snakeX >= totalCol * blockSize ||
        snakeY < 0 ||
        snakeY >= totalRow * blockSize
    ) {
        fimDeJogo();
    }

    // Colisão com o próprio corpo
    for (let i = 0; i < snakeBody.length; i++) {
        if (snakeX === snakeBody[i][0] && snakeY === snakeBody[i][1]) {
            fimDeJogo();
        }
    }
}

function mudarDirecao(e) {
    // Evita que a cobra volte diretamente na direção oposta
    if (e.code === "ArrowUp" && speedY !== 1) {
        speedX = 0;
        speedY = -1;
    } else if (e.code === "ArrowDown" && speedY !== -1) {
        speedX = 0;
        speedY = 1;
    } else if (e.code === "ArrowLeft" && speedX !== 1) {
        speedX = -1;
        speedY = 0;
    } else if (e.code === "ArrowRight" && speedX !== -1) {
        speedX = 1;
        speedY = 0;
    }
}

function colocarComida() {
    foodX = Math.floor(Math.random() * totalCol) * blockSize;
    foodY = Math.floor(Math.random() * totalRow) * blockSize;
}

function fimDeJogo() {
    gameOver = true;
    alert("Game Over! Pontuação: " + score);
}
