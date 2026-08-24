# 🧮 Calculadora Web

Uma calculadora web desenvolvida com **HTML5, CSS3 e JavaScript puro**, criada para praticar e demonstrar conceitos fundamentais de desenvolvimento Front-End.

O projeto possui uma interface moderna e responsiva, com operações matemáticas básicas, interação por mouse e teclado, atualização dinâmica do display e tratamento de situações como divisão por zero.



## 📝 Documentação do Projeto

### ❓ Qual era o problema?

O objetivo era desenvolver uma calculadora web funcional para praticar conceitos fundamentais de **HTML, CSS e JavaScript**, criando uma aplicação que permitisse realizar operações matemáticas de forma simples e intuitiva.

### 🛠️ O que foi feito?

Foi desenvolvida uma calculadora com operações básicas, porcentagem, números decimais, suporte ao teclado, atualização dinâmica do display, interface responsiva e tratamento de divisão por zero.

### ⚠️ Principais dificuldades

As principais dificuldades foram organizar a lógica das operações, controlar os valores da calculadora durante cada etapa do cálculo e implementar o suporte ao teclado sem comprometer o funcionamento dos botões da interface.

### 🧠 Raciocínio da solução

A lógica foi organizada utilizando variáveis para controlar o número atual, o número anterior e o operador escolhido. A aplicação utiliza **JavaScript para manipular o DOM e controlar os eventos**, enquanto HTML e CSS ficam responsáveis pela estrutura e pela interface.

### ✅ Resultado final

O resultado foi uma calculadora web funcional, responsiva e com uma interface moderna, permitindo interação tanto pelos botões quanto pelo teclado. O projeto também serviu para reforçar conhecimentos de **JavaScript, manipulação do DOM, eventos, responsividade e Git/GitHub**.

---

## 📋 Funcionalidades

* ➕ Soma
* ➖ Subtração
* ✖️ Multiplicação
* ➗ Divisão
* 📊 Porcentagem
* 🔄 Inversão de sinal (`+/−`)
* 🧹 Limpeza completa da calculadora (`C`)
* ⌫ Exclusão do último caractere
* 🔢 Suporte a números decimais
* 🖥️ Display com atualização em tempo real
* 🧮 Exibição da operação no display antes do resultado
* 🟢 Cursor visual piscando no display
* ⌨️ Suporte ao teclado físico
* ⚠️ Tratamento de divisão por zero
* 📱 Interface adaptada para diferentes tamanhos de tela
* 🖱️ Controle completo pelos botões da interface



---

## ⌨️ Atalhos do teclado

A calculadora também pode ser utilizada diretamente pelo teclado do computador.

| Tecla       | Função                  |
| ----------- | ----------------------- |
| `0 - 9`     | Digitar números         |
| `+`         | Soma                    |
| `-`         | Subtração               |
| `*`         | Multiplicação           |
| `/`         | Divisão                 |
| `%`         | Porcentagem             |
| `.` ou `,`  | Número decimal          |
| `Enter`     | Calcular resultado      |
| `=`         | Calcular resultado      |
| `Backspace` | Apagar último caractere |
| `Esc`       | Limpar calculadora      |

---

## 🖥️ Interface

A interface foi desenvolvida buscando uma experiência simples, limpa e intuitiva.

O display apresenta o número digitado e permite visualizar a operação durante sua construção.

Por exemplo:

```text
10 + 10
```

Após pressionar `=`:

```text
20
```

Também foi adicionado um **cursor visual piscante** ao lado do conteúdo do display, proporcionando uma experiência mais próxima de uma calculadora real.

---

## 🎨 Design

O projeto recebeu uma atualização visual completa, incluindo:

* Interface com cantos arredondados;
* Fundo em tons claros;
* Botões circulares;
* Botões de funções em tons de cinza;
* Operadores matemáticos em cinza escuro;
* Botão de resultado (`=`) destacado em verde;
* Ícone de apagar posicionado abaixo do display;
* Display alinhado à direita;
* Espaçamento entre os elementos;
* Efeitos de interação ao clicar nos botões.

O objetivo foi criar uma interface moderna sem utilizar bibliotecas externas.

---

## 🛠️ Tecnologias Utilizadas

### HTML5

Responsável pela estrutura da aplicação e organização dos elementos da calculadora.

### CSS3

Utilizado para criação do layout, estilização dos botões, cores, espaçamentos, bordas, sombras e responsividade.

### JavaScript (ES6+)

Responsável pela lógica da calculadora, manipulação do DOM, eventos dos botões, operações matemáticas e suporte ao teclado.

---

## 📁 Estrutura do Projeto

A estrutura atual do projeto foi simplificada, concentrando a lógica JavaScript em um único arquivo:

```text
calculadora/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

### Principais arquivos

**`index.html`**

Contém a estrutura da calculadora, incluindo display e botões.

**`style.css`**

Responsável pelo design e comportamento visual da interface.

**`script.js`**

Contém toda a lógica da calculadora, incluindo operações, interação com os botões, display e controle pelo teclado.

**`README.md`**

Contém a documentação do projeto.

---

## ⚙️ Principais conceitos aplicados

Durante o desenvolvimento foram utilizados diversos conceitos importantes de JavaScript e Front-End:

* Manipulação do DOM;
* `document.getElementById()`;
* Eventos com `addEventListener()`;
* Eventos de teclado;
* Funções;
* Variáveis;
* Condicionais;
* Estrutura `switch`;
* Operadores matemáticos;
* Conversão de strings para números;
* `parseFloat()`;
* Manipulação de strings;
* Template literals;
* `slice()`;
* `includes()`;
* Atualização dinâmica de elementos HTML;
* Tratamento de erros;
* Animações com CSS;
* Responsividade;
* Organização de código.

---

## 🧠 Lógica da calculadora

A calculadora utiliza três variáveis principais:

```javascript
let numeroAtual = "";
let numeroAnterior = "";
let operador = "";
```

`numeroAtual` armazena o número que está sendo digitado.

`numeroAnterior` armazena o primeiro número da operação.

`operador` armazena a operação escolhida.

Por exemplo, ao realizar:

```text
10 + 10
```

a aplicação trabalha inicialmente com:

```text
numeroAnterior = "10"
operador = "+"
numeroAtual = "10"
```

Depois, a função `calcular()` realiza a operação e apresenta:

```text
20
```

---

## ⚠️ Tratamento de erros

A aplicação possui tratamento específico para divisão por zero.

Quando o usuário tenta realizar:

```text
10 ÷ 0
```

a calculadora apresenta:

```text
Erro
```

e limpa os valores da operação para evitar resultados inválidos.

---

## 🚀 Como executar

### 1. Clone o repositório

```bash
git clone https://github.com/diemeson-code/calculadora.git
```

### 2. Entre na pasta

```bash
cd calculadora
```

### 3. Execute o projeto

Abra o arquivo:

```text
index.html
```

em qualquer navegador moderno.

Não é necessário instalar dependências ou configurar um servidor.

---

## 📌 Versionamento

O projeto utiliza **Git** para controle de versão e está hospedado no GitHub.

As alterações do projeto são registradas por meio de commits, permitindo acompanhar a evolução do desenvolvimento.

Exemplo de commit:

```text
feat: aprimora calculadora e suporte ao teclado
```

---

## 🚀 Melhorias futuras

Algumas funcionalidades podem ser adicionadas futuramente:

* Histórico completo das operações;
* Tema claro e escuro;
* Operações matemáticas avançadas;
* Parênteses funcionais;
* Memória da calculadora;
* Teclas de memória (`M+`, `M-`, `MR`, `MC`);
* Melhorias na acessibilidade;
* Testes automatizados;
* Melhor suporte para dispositivos móveis.

---

## 👨‍💻 Autor

**Diemeson Santos**

GitHub:

https://github.com/diemeson-code

---

## 📚 Objetivo do projeto

Este projeto foi desenvolvido como prática de **desenvolvimento Front-End**, com foco na aplicação de HTML, CSS e JavaScript em um projeto funcional.

Além da implementação da calculadora, o projeto também teve como objetivo praticar:

* Construção de interfaces;
* Lógica de programação;
* Manipulação do DOM;
* Eventos;
* Responsividade;
* Organização de código;
* Controle de versão com Git e GitHub;
* Evolução e documentação de um projeto.

---

**Projeto desenvolvido para prática e aperfeiçoamento de desenvolvimento Front-End.**
