
// =========================
// Atualiza o histórico
// =========================
function atualizarHistorico(texto) {

    salvarHistorico(texto);
    carregarHistorico();

}

// =========================
// Salva no Local Storage
// =========================
function salvarHistorico(texto) {

    let historicos = JSON.parse(localStorage.getItem("historico")) || [];

    historicos.push(texto);

    localStorage.setItem("historico", JSON.stringify(historicos));

}

// =========================
// Carrega o histórico
// =========================
function carregarHistorico() {

    let historicos = JSON.parse(localStorage.getItem("historico")) || [];

    historico.innerHTML = historicos.join("<br>");

}

// =========================
// Limpa o histórico
// =========================
function limparHistorico() {

    localStorage.removeItem("historico");

    historico.innerHTML = "";

}

// =========================
// Salva o último resultado
// =========================
function salvarUltimoResultado(resultado) {

    localStorage.setItem("ultimoResultado", resultado);

}

// =========================
// Carrega o último resultado
// =========================
function carregarUltimoResultado() {

    const ultimoResultado = localStorage.getItem("ultimoResultado");

    if (ultimoResultado !== null) {
        display.value = ultimoResultado;
    }

}