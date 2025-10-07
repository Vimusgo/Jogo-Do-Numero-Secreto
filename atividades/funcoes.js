// 1 - Criar uma função que exibe "Olá, mundo!" no console.

function exibirSaudacoes(){
    console.log('Olá, mundo!');
}

exibirSaudacoes();

// 2 - Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.

function ExibirSaudacoesParaPessoa(nome){
    console.log(`Olá, ${nome}`);
}

ExibirSaudacoesParaPessoa('Vinicius');

// 3 - Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.

function dobradorDeNumero(numero){
    return resultado = numero * 2;
}

dobradorDeNumero(6);
console.log(resultado);

// 4 - Criar uma função que recebe três números como parâmetros e retorna a média deles.

function gerarMedia(numero1, numero2, numero3){
    return resultadoMedia = (numero1 + numero2 + numero3) / 3;
}

gerarMedia(6,10,0);
console.log(resultadoMedia);

// 5 - Criar uma função que recebe dois números como parâmetros e retorna o maior deles.

function comparadorDeNumeros(numero1, numero2){
    return maiorNumero = numero1 > numero2 ? numero1 : numero2;
}

comparadorDeNumeros(6,3);
console.log(maiorNumero);

// 6 - Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo

function quadradoDeNumero(numero){
    return resultadoQuadrado = numero * numero;
}

quadradoDeNumero(6);
console.log(resultadoQuadrado);