// =========================
// Escolhe o operador
// =========================
function escolherOperador(operadorSelecionado) {

    if (display.value === "Erro") return;

    // Se já existe uma operação pendente, calcula antes
    if (operador !== "" && !aguardandoSegundoNumero) {
        calcular();
    }

    primeiroNumero = display.value;
    operador = operadorSelecionado;
    aguardandoSegundoNumero = true;

}

// =========================
// Realiza o cálculo
// =========================
function calcular() {

    if (operador === "") {
        return;
    }

    let segundoNumero = display.value;
    let resultado;

    switch (operador) {

        case "+":
            resultado = Number(primeiroNumero) + Number(segundoNumero);
            break;

        case "-":
            resultado = Number(primeiroNumero) - Number(segundoNumero);
            break;

        case "*":
            resultado = Number(primeiroNumero) * Number(segundoNumero);
            break;

        case "/":

            if (Number(segundoNumero) === 0) {
                display.value = "Erro";
                historico.textContent = "";

                primeiroNumero = "";
                operador = "";
                aguardandoSegundoNumero = false;
                return;
            }

            resultado = Number(primeiroNumero) / Number(segundoNumero);
            break;

        case "%":
            resultado = Number(primeiroNumero) % Number(segundoNumero);
            break;

    }

    // Cria o texto do histórico
    const textoHistorico = `${primeiroNumero} ${operador} ${segundoNumero} = ${resultado}`;

    // Exibe o resultado
    display.value = resultado;
    
    // Salva o último resultado
    salvarUltimoResultado(resultado);

    // Atualiza e salva o histórico
    atualizarHistorico(textoHistorico);
    // Salva sessão
    salvarSessao(textoHistorico);

    // Permite continuar calculando
    primeiroNumero = resultado;
    operador = "";
    aguardandoSegundoNumero = false;

}
