// Gera o número secreto
let NumeroSecreto = Math.floor(Math.random() * 10) + 1;

// Variáveis
let tentativasUsadas = 0;
const totalTentativas = 5;

// Função principal
function jogar() {
    let palpite = Number(document.getElementById("jogador").value);

    if (tentativasUsadas >= totalTentativas) {
        document.getElementById("feed").innerText = "❌ Limite de tentativas atingido!";
        mostrarBotaoReiniciar();
        return;
    }

    tentativasUsadas++;

    if (palpite > NumeroSecreto) {
        document.getElementById("feed").innerText = "😅 Muito Alto";
    } else if (palpite < NumeroSecreto) {
        document.getElementById("feed").innerText = "🥲 Muito Baixo";
    } else {
        document.getElementById("feed").innerText = `🥳🎉 Acertou em ${tentativasUsadas} tentativas!`;
        mostrarBotaoReiniciar();
        return;
    }

    document.getElementById("tentativas").innerText = `Tentativas restantes: ${totalTentativas - tentativasUsadas}`;

    if (tentativasUsadas === totalTentativas && palpite !== NumeroSecreto) {
        document.getElementById("feed").innerText += ` ❌ Fim de Jogo! O número era ${NumeroSecreto}`;
        mostrarBotaoReiniciar();
    }
}

// Função para mostrar o botão de reiniciar
function mostrarBotaoReiniciar() {
    document.getElementById("reiniciar").style.display = "inline-block";
}

// Função para reiniciar o jogo
function reiniciarJogo() {
    NumeroSecreto = Math.floor(Math.random() * 10) + 1;
    tentativasUsadas = 0;
    document.getElementById("feed").innerText = "";
    document.getElementById("tentativas").innerText = "";
    document.getElementById("jogador").value = "";
    document.getElementById("reiniciar").style.display = "none";
}

// Conecta os botões
document.getElementById("arriscar").addEventListener("click", jogar);
document.getElementById("reiniciar").addEventListener("click", reiniciarJogo);
