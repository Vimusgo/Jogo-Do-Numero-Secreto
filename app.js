let limiteNumeroSorteado = 100;
let listaNumeroSorteados = [];
let numeroSecreto = gerarNumeroSecreto();
let tentativas = 1

console.log(listaNumeroSorteados);

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

function exibirMensagemInicial(){
exibirTextoNaTela('h1', 'O Jogo do Número Secreto');
exibirTextoNaTela('p', `Informe um número entre 1 a ${limiteNumeroSorteado}`);
}

exibirMensagemInicial();

function verificarChute(){
    let chute =  document.querySelector('input').value;
    console.log(listaNumeroSorteados);

    if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas':'tentativa';
        exibirTextoNaTela('p', `O número secreto é ${numeroSecreto}, você descobriu com ${tentativas} ${palavraTentativa}, woah!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.getElementById('chutar').setAttribute('disabled', true);
    } else {
        if ( chute > numeroSecreto) {
            exibirTextoNaTela('p', `O número secreto é menor que ${chute}.`);
        } else {
            exibirTextoNaTela('p', `O número secreto é maior que ${chute}.`);
        }
        tentativas++;
        limparCampo();
    }
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroSecreto();
    limparCampo();
    exibirMensagemInicial();
    tentativas = 1;
    document.getElementById('reiniciar').setAttribute('disabled', true);
    document.getElementById('chutar').removeAttribute('disabled');
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function gerarNumeroSecreto(){
    let numeroSorteado = parseInt(Math.random() * limiteNumeroSorteado + 1);
    let limiteDaLista = listaNumeroSorteados.length;
    if (limiteDaLista == limiteNumeroSorteado){
        listaNumeroSorteados = [];
    }
    if (listaNumeroSorteados.includes(numeroSorteado)){
        return gerarNumeroSecreto();
    } else {
    listaNumeroSorteados.push(numeroSorteado);
    return numeroSorteado;
    }
}