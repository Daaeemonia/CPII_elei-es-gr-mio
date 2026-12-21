
// ================================
// ELEMENTOS DO HTML
// ================================

const elementoTotal = document.getElementById("total-votos");
const elementoValidos = document.getElementById("votos-validos");
const elementoChapa1 = document.getElementById("votos-chapa1");
const elementoChapa2 = document.getElementById("votos-chapa2");
const elementoBrancos = document.getElementById("votos-brancos");
const elementoNulos = document.getElementById("votos-nulos");

const elementoPorcentagem1 = document.getElementById("porcentagem-chapa1");
const elementoPorcentagem2 = document.getElementById("porcentagem-chapa2");

const elementoBarra1 = document.getElementById("barra-chapa1");
const elementoBarra2 = document.getElementById("barra-chapa2");

const elementoHistorico = document.getElementById("historico");
const elementoStatus = document.getElementById("status-apuracao");

const elementoCirculo = document.getElementById("progresso-circular");
const elementoPorcentagemUrna = document.getElementById("porcentagem-urna");

const botaoDesfazer = document.getElementById("desfazer");
const botaoFinalizar = document.getElementById("finalizar");

// ================================
// ATUALIZAR PAINEL
// ================================

function atualizarPainel() {
    const dados = obterDados();

    const total = totalVotos();
    const validos = votosValidos();

    const porcentagem1 = porcentagemChapa("chapa1");
    const porcentagem2 = porcentagemChapa("chapa2");

    // Atualiza os totais
    elementoTotal.textContent = total;
    elementoValidos.textContent = validos;

    elementoChapa1.textContent = dados.chapa1;
    elementoChapa2.textContent = dados.chapa2;
    elementoBrancos.textContent = dados.branco;
    elementoNulos.textContent = dados.nulo;

    // Atualiza porcentagens
    elementoPorcentagem1.textContent =
        porcentagem1.toFixed(1) + "%";

    elementoPorcentagem2.textContent =
        porcentagem2.toFixed(1) + "%";

    // Atualiza barras
    elementoBarra1.style.width = porcentagem1 + "%";
    elementoBarra2.style.width = porcentagem2 + "%";

    // Atualiza círculo da urna
    const porcentagemUrna = dados.finalizada ? 100 : 0;

    elementoPorcentagemUrna.textContent =
        porcentagemUrna + "%";

    elementoCirculo.style.background =
        `conic-gradient(#38bdf8 ${porcentagemUrna * 3.6}deg, #344155 0deg)`;

    // Atualiza status
    if (dados.finalizada) {
        elementoStatus.textContent = "Apuração finalizada.";
    } else {
        elementoStatus.textContent = "Apuração em andamento.";
    }

    // Bloqueia os botões após finalizar
    document.querySelectorAll("[data-voto]").forEach(botao => {
        botao.disabled = dados.finalizada;
    });

    botaoDesfazer.disabled =
        dados.finalizada || dados.historico.length === 0;

    botaoFinalizar.textContent =
        dados.finalizada ? "Reabrir apuração" : "Finalizar apuração da urna";

    // Atualiza histórico
    atualizarHistorico(dados.historico);
}

// ================================
// HISTÓRICO DE VOTOS
// ================================

function atualizarHistorico(historico) {
    elementoHistorico.innerHTML = "";

    if (historico.length === 0) {
        elementoHistorico.innerHTML =
            "<li>Nenhum voto registrado ainda.</li>";
        return;
    }

    historico.slice(0, 10).forEach(voto => {
        const item = document.createElement("li");

        const nomes = {
            chapa1: "Chapa 1",
            chapa2: "Chapa 2",
            branco: "Voto em branco",
            nulo: "Voto nulo"
        };

        item.textContent =
            `Voto ${voto.numero} — ${nomes[voto.tipo]} — ${voto.horario}`;

        elementoHistorico.appendChild(item);
    });
}

// ================================
// REGISTRAR VOTOS
// ================================

document.querySelectorAll("[data-voto]").forEach(botao => {
    botao.addEventListener("click", () => {
        const tipo = botao.dataset.voto;

        const sucesso = registrarVoto(tipo);

        if (sucesso) {
            atualizarPainel();
        }
    });
});

// ================================
// DESFAZER ÚLTIMO VOTO
// ================================

botaoDesfazer.addEventListener("click", () => {
    const sucesso = desfazerVoto();

    if (sucesso) {
        atualizarPainel();
    }
});

// ================================
// FINALIZAR OU REABRIR
// ================================

botaoFinalizar.addEventListener("click", () => {
    const dados = obterDados();

    if (dados.finalizada) {
        const confirmar = confirm(
            "Deseja reabrir a apuração?"
        );

        if (confirmar) {
            reabrirApuracao();
        }
    } else {
        const confirmar = confirm(
            "Tem certeza de que todos os votos foram contabilizados?"
        );

        if (confirmar) {
            finalizarApuracao();
        }
    }

    atualizarPainel();
});

// ================================
// ATUALIZAÇÃO AUTOMÁTICA
// ================================

window.addEventListener("apuracaoAtualizada", atualizarPainel);

// Inicializa o painel
atualizarPainel();
