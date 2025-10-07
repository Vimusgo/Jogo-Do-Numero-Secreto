alert('Bem-vindo ao jogo de adivinhe o número secreto!');

let numeroMaximo = 100;
let numeroSecreto = parseInt(Math.random() * numeroMaximo) + 1;
console.log(numeroSecreto);
let chute;
let tentativas = 1;

while (chute != numeroSecreto){

    chute = prompt(`Entre 1 a ${numeroMaximo}, qual número você acha que é?`);

    if (chute == numeroSecreto){
        break;

    } else {
        if (chute > numeroSecreto){

            alert(`O numero é menor do que ${chute}.`)

        } else {

            alert(`O numero é maior do que ${chute}.`)

        }
        tentativas++
    }
}

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Parabéns você acertou em ${tentativas} ${palavraTentativa}, ${numeroSecreto} é o número secreto!`);
