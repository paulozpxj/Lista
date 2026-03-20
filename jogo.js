//exercicio 1
const numero1= Math.floor(Math.random() * 20) + 1;
console.log(numero1);

const botaoTentar = document.getElementById("tentar");
const mensagem = document.getElementById("mensagem");
const input = document.getElementById("dica");

botaoTentar.addEventListener("click", function () {
    let dica = Number(input.value);

    if (dica > numero1) {
        mensagem.textContent = "Este número é maior";
    } else if (dica < numero1) {
        mensagem.textContent = "Este número é menor";
    } else {
        mensagem.textContent = "Número Correto!";
    }
})

//ex 2

const botaoConfirmar = document.getElementById("confirmar");
const mensagemPPP = document.getElementById("mensagemPPP");
const inputEscolha = document.getElementById("escolha");

botaoConfirmar.addEventListener("click", function () {
    const pc = Math.floor(Math.random() * 3) + 1;

    const usuario = Number(inputEscolha.value);

    if (usuario === pc) {
        mensagemPPP.textContent = "Empate! o pc escolheu" + pc;
    } else if ((usuario === 1 && pc === 3) || (usuario === 2 && pc === 1) || (usuario === 3 && pc === 2)) {
        mensagemPPP.textContent = "Voce Ganhou! o pc escolheu: " + pc;
    } else {
        mensagemPPP.textContent = "Voce Perdeu! o pc escolheu: " + pc;
    } 
    
})

//ex 3

const botaoCalcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");
const inputNumero = document.getElementById("numero");

botaoCalcular.addEventListener("click", function (){
    const numero = Number(inputNumero.value);

    resultado.innerHTML = "";

    for (i=1; i<=10; i++) {
        const conta = numero * i;

        resultado.innerHTML += numero + " x " + i + " = " + conta + "<br>";
    }

})

//ex 4

const botaoGerar = document.getElementById("gerar");
const final = document.getElementById("final");
const inputAsterisco = document.getElementById("asterisco");

botaoGerar.addEventListener("click", function() {
    const numero = Number(inputAsterisco.value);

    final.innerHTML = "";

    let asterisco = "";

    for (let i=1; i<=numero; i++) {
        asterisco += "*";

        final.innerHTML += asterisco + "\n";

 //ex 5

 const botaoSerie = document.getElementById("somar");
const inputTermos = document.getElementById("termos");
const resSerie = document.getElementById("resultadoSerie");
const resSoma = document.getElementById("somaFinal");

botaoSerie.addEventListener("click", function() {
    const n = Number(inputTermos.value);
    
    let termoAtual = 0;
    let soma = 0;
    let listaTermos = "";

    for (let i=1; i<=n; i++) {
        termoAtual = (termoAtual * 10) + 1;
        soma += termoAtual;

        if (i === 1) {
            listaTermos += termoAtual;
        } else {
            listaTermos += " + " + termoAtual;
        }
    }

    resSerie.textContent = listaTermos;
    resSoma.textContent = "A soma é: " + soma;
})
