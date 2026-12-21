
const CHAVE_APURACAO = "apuracao_gremio_niteroi";

const dadosIniciais = {
    chapa1: 0,
    chapa2: 0,
    branco: 0,
    nulo: 0,
    historico: [],
    finalizada: false
};

// Recupera os dados salvos
function carregarDados() {
    const dadosSalvos = localStorage.getItem(CHAVE_APURACAO);

    if (!dadosSalvos) {
        return { ...dadosIniciais };
    }

    try {
        return {
            ...dadosIniciais,
            ...JSON.parse(dadosSalvos)
        };
    } catch {
        return { ...dadosIniciais };
    }
}

// Salva os dados no navegador
function salvarDados(dados) {
    localStorage.setItem(
        CHAVE_APURACAO,
        JSON.stringify(dados)
    );

    window.dispatchEvent(new Event("apuracaoAtualizada"));
}

// Retorna os dados atuais
function obterDados() {
    return carregarDados();
}

// Registra um voto individual
function registrarVoto(tipo) {
    const dados = carregarDados();

    if (dados.finalizada) {
        return false;
    }

    if (!["chapa1", "chapa2", "branco", "nulo"].includes(tipo)) {
        return false;
    }

    dados[tipo]++;

    dados.historico.unshift({
        tipo: tipo,
        numero: dados.historico.length + 1,
        horario: new Date().toLocaleTimeString("pt-BR")
    });

    salvarDados(dados);

    return true;
}

// Desfaz o último voto registrado
function desfazerVoto() {
    const dados = carregarDados();

    if (dados.finalizada || dados.historico.length === 0) {
        return false;
    }

    const ultimoVoto = dados.historico.shift();

    if (dados[ultimoVoto.tipo] > 0) {
        dados[ultimoVoto.tipo]--;
    }

    salvarDados(dados);

    return true;
}

// Finaliza a apuração
function finalizarApuracao() {
    const dados = carregarDados();

    dados.finalizada = true;

    salvarDados(dados);
}

// Reabre a apuração
function reabrirApuracao() {
    const dados = carregarDados();

    dados.finalizada = false;

    salvarDados(dados);
}

// Calcula o total de votos
function totalVotos() {
    const dados = carregarDados();

    return dados.chapa1 +
           dados.chapa2 +
           dados.branco +
           dados.nulo;
}

// Calcula os votos válidos
function votosValidos() {
    const dados = carregarDados();

    return dados.chapa1 + dados.chapa2;
}

// Calcula a porcentagem de uma chapa entre os votos válidos
function porcentagemChapa(chapa) {
    const dados = carregarDados();
    const total = dados.chapa1 + dados.chapa2;

    if (total === 0) {
        return 0;
    }

    return (dados[chapa] / total) * 100;
}

// Limpa todos os dados da apuração
function zerarApuracao() {
    const confirmacao = confirm(
        "Tem certeza que deseja apagar toda a apuração?"
    );

    if (!confirmacao) {
        return false;
    }

    salvarDados({ ...dadosIniciais });

    return true;
}

// Atualiza outras abas do mesmo navegador
window.addEventListener("storage", (evento) => {
    if (evento.key === CHAVE_APURACAO) {
        window.dispatchEvent(new Event("apuracaoAtualizada"));
    }
});
