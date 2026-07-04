// arena.js - Código da Arena - Controlar tudo que acontece na arena, incluindo o loop de renderização e a lógica do jogo.

// ===========================
// Variáveis privadas
// ===========================

let canvas;
let ctx;
let UltimoTempo = 0;

// ===========================
// Funções privadas
// ===========================

function atualizar(DeltaTime) {

}

// Função de desenho da arena
function desenhar() {

    // Limpa toda a tela
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Cor da linha
    ctx.strokeStyle = "#22c55e";

    // Espessura da linha
    ctx.lineWidth = 4;

    // Desenha um quadrado no centro
    ctx.strokeRect(
        canvas.width / 2 - 200,
        canvas.height / 2 - 200,
        400,
        400
    );

}

// Função principal do loop do jogo
function loop(timestamp) {

    const DeltaTime = timestamp - UltimoTempo;

    UltimoTempo = timestamp;

    atualizar(DeltaTime);

    desenhar();

    requestAnimationFrame(loop);

}

// ===========================
// Módulo Arena
// ===========================

const Arena = {

    iniciar() {
        canvas = document.getElementById("gameCanvas");
        ctx = canvas.getContext("2d");

        canvas.style.opacity = "1";
        canvas.style.pointerEvents = "auto";

    loop();
    }

};

export default Arena;