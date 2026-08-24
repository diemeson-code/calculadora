// ==============================
// VARIÁVEIS DA CALCULADORA
// ==============================

// Número que está sendo digitado atualmente
let numeroAtual = "";

// Primeiro número da operação
let numeroAnterior = "";

// Operador escolhido (+, -, *, /)
let operador = "";

// Elemento do HTML onde o resultado aparece
const display = document.getElementById("display");


// ==============================
// ATUALIZAÇÃO DO DISPLAY
// ==============================

function atualizarDisplay() {

    // Converte os operadores para os símbolos
    // que serão mostrados na calculadora
    const simbolos = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷"
    };

    // Se já existe um número anterior e um operador,
    // mostra a operação completa no display
    if (numeroAnterior !== "" && operador !== "") {

        const simbolo = simbolos[operador];

        display.textContent =
            `${numeroAnterior} ${simbolo} ${numeroAtual}`;

    } else {

        // Caso contrário, mostra apenas o número atual
        display.textContent = numeroAtual || "0";
    }
}


// ==============================
// ADICIONAR NÚMEROS
// ==============================

function adicionarNumero(numero) {

    // Impede colocar dois pontos decimais
    // no mesmo número
    if (numero === "." && numeroAtual.includes(".")) {
        return;
    }

    // Remove o zero inicial quando
    // começamos a digitar outro número
    if (numeroAtual === "0" && numero !== ".") {
        numeroAtual = "";
    }

    // Adiciona o número digitado
    numeroAtual += numero;

    // Atualiza o display
    atualizarDisplay();
}


// ==============================
// ESCOLHER OPERADOR
// ==============================

function escolherOperador(op) {

    // Não permite escolher operador
    // sem ter digitado um número
    if (numeroAtual === "") {
        return;
    }

    // Guarda o primeiro número
    numeroAnterior = numeroAtual;

    // Guarda o operador escolhido
    operador = op;

    // Limpa o número atual para
    // receber o segundo número
    numeroAtual = "";

    // Mostra a operação no display
    atualizarDisplay();
}


// ==============================
// REALIZAR CÁLCULO
// ==============================

function calcular() {

    // Verifica se existem os dois números
    // e um operador
    if (
        numeroAnterior === "" ||
        numeroAtual === "" ||
        operador === ""
    ) {
        return;
    }

    // Converte os textos para números
    const anterior = parseFloat(numeroAnterior);
    const atual = parseFloat(numeroAtual);

    // Guarda o resultado
    let resultado;

    // Verifica qual operação deve ser realizada
    switch (operador) {

        // Soma
        case "+":
            resultado = anterior + atual;
            break;

        // Subtração
        case "-":
            resultado = anterior - atual;
            break;

        // Multiplicação
        case "*":
            resultado = anterior * atual;
            break;

        // Divisão
        case "/":

            // Impede divisão por zero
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

    // Coloca o resultado no número atual
    numeroAtual = String(resultado);

    // Limpa os dados da operação anterior
    numeroAnterior = "";
    operador = "";

    // Mostra o resultado
    atualizarDisplay();
}


// ==============================
// LIMPAR CALCULADORA
// ==============================

function limpar() {

    // Apaga todos os valores
    numeroAtual = "";
    numeroAnterior = "";
    operador = "";

    // Volta o display para zero
    atualizarDisplay();
}


// ==============================
// APAGAR ÚLTIMO NÚMERO
// ==============================

function apagar() {

    // Remove o último caractere digitado
    numeroAtual = numeroAtual.slice(0, -1);

    // Atualiza o display
    atualizarDisplay();
}


// ==============================
// INVERTER SINAL
// ==============================

function inverter() {

    // Verifica se existe algum número
    if (numeroAtual === "") {
        return;
    }

    // Transforma positivo em negativo
    // ou negativo em positivo
    numeroAtual = String(
        parseFloat(numeroAtual) * -1
    );

    // Atualiza o display
    atualizarDisplay();
}


// ==============================
// PORCENTAGEM
// ==============================

function porcentagem() {

    // Verifica se existe algum número
    if (numeroAtual === "") {
        return;
    }

    // Divide o número por 100
    numeroAtual = String(
        parseFloat(numeroAtual) / 100
    );

    // Atualiza o display
    atualizarDisplay();
}


// ==============================
// PARÊNTESES
// ==============================

function parenteses() {

    // Função reservada para implementar
    // operações com parênteses futuramente.

}


// ==============================
// CONTROLE PELO TECLADO
// ==============================

// Detecta quando uma tecla do teclado
// do computador é pressionada
document.addEventListener("keydown", function (event) {

    const tecla = event.key;


    // ==========================
    // NÚMEROS
    // ==========================

    if (tecla >= "0" && tecla <= "9") {

        adicionarNumero(tecla);

        return;
    }


    // ==========================
    // NÚMERO DECIMAL
    // ==========================

    if (tecla === "." || tecla === ",") {

        adicionarNumero(".");

        return;
    }


    // ==========================
    // OPERADORES
    // ==========================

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


    // ==========================
    // PORCENTAGEM
    // ==========================

    if (tecla === "%") {

        porcentagem();

        return;
    }


    // ==========================
    // ENTER OU IGUAL
    // ==========================

    if (tecla === "Enter" || tecla === "=") {

        calcular();

        return;
    }


    // ==========================
    // BACKSPACE
    // ==========================

    if (tecla === "Backspace") {

        apagar();

        return;
    }


    // ==========================
    // ESC
    // ==========================

    if (tecla === "Escape") {

        limpar();

        return;
    }

});
