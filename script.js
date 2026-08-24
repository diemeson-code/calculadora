
let numeroAtual = "";
let numeroAnterior = "";
let operador = "";

const display = document.getElementById("display");

function atualizarDisplay() {
    display.textContent = numeroAtual || "0";
}

function adicionarNumero(numero) {

    if (numero === "." && numeroAtual.includes(".")) {
        return;
    }

    if (numeroAtual === "0" && numero !== ".") {
        numeroAtual = "";
    }

    numeroAtual += numero;

    atualizarDisplay();
}

function escolherOperador(op) {

    if (numeroAtual === "") {
        return;
    }

    if (numeroAnterior !== "") {
        calcular();
    }

    numeroAnterior = numeroAtual;
    operador = op;
    numeroAtual = "";

}

function calcular() {

    if (
        numeroAnterior === "" ||
        numeroAtual === "" ||
        operador === ""
    ) {
        return;
    }

    const anterior = parseFloat(numeroAnterior);
    const atual = parseFloat(numeroAtual);

    let resultado;

    switch (operador) {

        case "+":
            resultado = anterior + atual;
            break;

        case "-":
            resultado = anterior - atual;
            break;

        case "*":
            resultado = anterior * atual;
            break;

        case "/":

            if (atual === 0) {
                display.textContent = "Erro";

                numeroAtual = "";
                numeroAnterior = "";
                operador = "";

                return;
            }

            resultado = anterior / atual;
            break;
    }

    numeroAtual = String(resultado);

    numeroAnterior = "";
    operador = "";

    atualizarDisplay();
}

function limpar() {

    numeroAtual = "";
    numeroAnterior = "";
    operador = "";

    atualizarDisplay();
}

function apagar() {

    numeroAtual = numeroAtual.slice(0, -1);

    atualizarDisplay();
}

function inverter() {

    if (numeroAtual === "") {
        return;
    }

    numeroAtual = String(
        parseFloat(numeroAtual) * -1
    );

    atualizarDisplay();
}

function porcentagem() {

    if (numeroAtual === "") {
        return;
    }

    numeroAtual = String(
        parseFloat(numeroAtual) / 100
    );

    atualizarDisplay();
}

function parenteses() {

    // Função reservada para implementação
    // de parênteses posteriormente.

}

// CONTROLE PELO TECLADO

document.addEventListener("keydown", function (event) {

    const tecla = event.key;

    // Números
    if (tecla >= "0" && tecla <= "9") {
        adicionarNumero(tecla);
        return;
    }

    // Vírgula ou ponto
    if (tecla === "." || tecla === ",") {
        adicionarNumero(".");
        return;
    }

    // Operadores
    if (tecla === "+") {
        escolherOperador("+");
        return;
    }

    if (tecla === "-") {
        escolherOperador("-");
        return;
    }

    if (tecla === "*") {
        escolherOperador("*");
        return;
    }

    if (tecla === "/") {
        escolherOperador("/");
        return;
    }

    // Porcentagem
    if (tecla === "%") {
        porcentagem();
        return;
    }

    // Enter ou =
    if (tecla === "Enter" || tecla === "=") {
        calcular();
        return;
    }

    // Backspace
    if (tecla === "Backspace") {
        apagar();
        return;
    }

    // Escape
    if (tecla === "Escape") {
        limpar();
        return;
    }
});