// =========================
// Salva a sessão
// =========================
function salvarSessao(texto) {

    sessionStorage.setItem("ultimaOperacao", texto);

}

// =========================
// Carrega a sessão
// =========================
function carregarSessao() {

    const ultimaOperacao = sessionStorage.getItem("ultimaOperacao");

    if (ultimaOperacao) {
        historico.innerHTML = ultimaOperacao;
    }

}