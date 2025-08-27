//---------------------
// Atividade 1 - Jodo de adivinhação
//---------------------

function jogoAD() { 
    var min = 1;
    var max = 20;
    let numeroA = Math.floor(Math.random() * (max - min + 1)) + min;
    let numeroJ = 0;

    while(numeroJ !== numeroA){
        numeroJ = parseInt(window.prompt("Digite um número de 1 a 20:"));

        if(numeroJ > numeroA){
            console.log("Número do jogador > que número aleatório!");
        } else if(numeroJ < numeroA){
            console.log("Número do jogador < que número aleatório!");
        } else {
            console.log("Parabéns, você acertou!");
        }
    }
}

//---------------------
// Atividade 2 - Pedra, Papel ou Tesoura
//---------------------
function jogoPPT() {
    var min = 1;
    var max = 3;
    let opcoes = ["Pedra", "Papel", "Tesoura"];

    while (true) {
        let numeroJ = parseInt(window.prompt("Escolha: Pedra=1, Papel=2, Tesoura=3, Sair=4"));

        if (numeroJ === 4) {
            console.log("Você saiu do jogo. Até mais!");
            break;
        }

        if (numeroJ < 1 || numeroJ > 4 || isNaN(numeroJ)) {
            console.log("Escolha inválida! Digite apenas 1, 2, 3 ou 4.");
            continue;
        }

        let numeroA = Math.floor(Math.random() * (max - min + 1)) + min;

        let escolhaJ = opcoes[numeroJ - 1];
        let escolhaA = opcoes[numeroA - 1];

        console.log("Você escolheu:", escolhaJ);
        console.log("Computador escolheu:", escolhaA);

        if (numeroJ === numeroA) {
            console.log("Empate!");
        } else if (
            (numeroJ === 1 && numeroA === 3) ||
            (numeroJ === 2 && numeroA === 1) ||
            (numeroJ === 3 && numeroA === 2)
        ) {
            console.log("Você venceu!");
        } else {
            console.log("Computador venceu!💻");
        }
        console.log("-----------------------------");
    }
}

//---------------------
// Atividade 3 - Tabuada
//---------------------
function tabuada() {
    let numero = parseInt(window.prompt("Digite um número para ver a tabuada:"));
    if (isNaN(numero)) {
        console.log("Por favor, digite um número válido!");
        return;
    }
    for (let i = 1; i <= 10; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
}

//---------------------
// Atividade 4 - Pirâmide de Asteriscos
//---------------------
function piramideA(){
    let termos = parseInt(window.prompt("Digite o número de linhas:"));
    let saidac = "";
    let saidah = ""; 
    for (let i=1; i<=termos; i++){
        let linha = "*".repeat(i);
        saidac += linha + "\n";
        saidah += linha + "<br>"; 
    }
    document.writeln(`${saidah}`);
    console.log(saidac);
}

//---------------------
// Atividade 5 - Soma da série
//---------------------
function soma(){
    let termos = parseInt(window.prompt("Digite o número de termos:"));
    let soma = 0;
    let numero = 0;
    let expressao = "";

    for(let i = 1; i <= termos; i++){
        numero = Number("1".repeat(i));
        soma += numero;
        expressao += numero;
        if (i < termos) expressao += " + ";
    }

    console.log(expressao);
    console.log(`A soma é: ${soma}`);
}
