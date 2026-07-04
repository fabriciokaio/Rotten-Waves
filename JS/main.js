import Arena from "./arena.js";

// Aguarda o navegador carregar tudo
console.log("O script MAIN.JS foi carregado com sucesso.");
window.onload = () => {
    console.log("Jogo carregado!");
    
    // Conecta os cliques dos botões
    document.getElementById('btn-play').addEventListener('click', () => {
        console.log("Iniciar jogo clicado!");
        // Aqui você chamará a função de iniciar que está em game-logic.js
    });
};

// const canvas = document.createElement('canvas'); // Cria o canvas via JS
// document.body.appendChild(canvas); // Adiciona ao HTML

function redimensionarCanvas() {
    const canvas = document.getElementById('gameCanvas'); // Busca o do HTML
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Escuta o evento de redimensionamento do navegador
window.addEventListener('resize', redimensionarCanvas);

// Chama a função uma vez no início
redimensionarCanvas();

async function iniciarTransicao() {
    const menu = document.getElementById('screen-menu');
    const layer = document.getElementById('transition-layer');
    const gosma = document.getElementById('gosma-img');
    const fade = document.getElementById('fade-layer');
    const loadout = document.getElementById('screen-char-select');

    // 1. Inicia a animação da gosma
    layer.style.display = 'block';
    gosma.classList.add('anim-gosma');
    await new Promise(r => setTimeout(r, 1200)); // Espera a gosma cobrir a tela (1.2s)

    // 2. Fade to black começa (vai levar 1s com a transição CSS)
    fade.style.opacity = '1';
    
    // 3. Espera o fade ficar completamente preto
    await new Promise(r => setTimeout(r, 1000)); // Espera 1s para o fade completar
    
    // 4. Gosma some agora que tudo está preto
    gosma.style.display = 'none';
    
    // 5. Tela preta por 1.2s
    await new Promise(r => setTimeout(r, 1200)); // Pausa com tela preta
    
    // 6. Troca de tela
    menu.style.display = 'none';
    loadout.style.display = 'block'; // Mostra o loadout
    
    // 7. Fade out (vai levar 1s com a transição CSS)
    fade.style.opacity = '0';
    
    await new Promise(r => setTimeout(r, 1100)); // Espera a transição completar
    layer.style.display = 'none'; // Remove a camada completamente

    console.log("Transição concluída: Loadout revelado!");
}

document.getElementById('btn-play').addEventListener('click', iniciarTransicao);
console.log(Arena);

const btnStart = document.getElementById("btn-start");

btnStart.addEventListener("click", () => {

    Arena.iniciar();

});