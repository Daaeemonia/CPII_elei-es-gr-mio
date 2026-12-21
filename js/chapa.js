
// ================================
// IDENTIFICAR A CHAPA
// ================================

const caminhoPagina = window.location.pathname;

const chapaAtual = caminhoPagina.includes("chapa1")
    ? "chapa1"
    : "chapa2";

// ================================
// ELEMENTOS DO HTML
// ================================

const elementoVotos = document.getElementById("votos-chapa");
const elementoPorcentagem = document.getElementById("porcentagem-chapa");
const elementoBarra = document.getElementById("barra-chapa");
const elementoStatus = document.getElementById("status-apuracao");

// ================================
// ATUALIZAR INFORMAÇÕES
// ================================

function atualizarChapa() {
    const dados = obterDados();

    const votos = dados[chapaAtual];
    const totalValidos = dados.chapa1 + dados.chapa2;

    let porcentagem = 0;

    if (totalValidos > 0) {
        porcentagem = (votos / totalValidos) * 100;
    }

    // Atualiza quantidade de votos
    elementoVotos.textContent = votos;

    // Atualiza porcentagem
    elementoPorcentagem.textContent =
        porcentagem.toFixed(1) + "%";

    // Atualiza barra de progresso
    elementoBarra.style.width = porcentagem + "%";

    // Atualiza status
    if (dados.finalizada) {
        elementoStatus.textContent = "Apuração finalizada.";
    } else if (totalValidos === 0) {
        elementoStatus.textContent = "Aguardando os primeiros votos.";
    } else {
        elementoStatus.textContent = "Apuração em andamento.";
    }
}

// ================================
// ATUALIZAÇÃO AUTOMÁTICA
// ================================

window.addEventListener("apuracaoAtualizada", atualizarChapa);

// Inicializa a página
atualizarChapa();
