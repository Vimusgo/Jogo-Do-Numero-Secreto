// 1 - Crie uma função que calcule o índice de massa corporal (IMC) de uma pessoa, a partir de sua altura, em metros, e peso, em quilogramas, que serão recebidos como parâmetro.

let altura = 1.78;
let peso = 70;

function calcularIMC(){
    let imc = peso / (altura * altura);
    return imc;
}

let resultadoIMC = calcularIMC();
console.log(resultadoIMC);

// 2 - Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.

function calcularFatorial(numero){

if (numero == 0 || numero == 1){
    console.log(`O número fatorial ${numero} é 1.`);
} 
let resultado = 1;
for (x = 1; x <= numero; x++){
    console.log(`${x} x ${resultado}`);
    resultado *= x;
    console.log(`= ${resultado}`);
}   

return resultado;
}

let numero = 5;
let fatorial = calcularFatorial(numero);
console.log(`O Fatorial de ${numero} é ${fatorial}.`)

// 3 - Crie uma função que converte um valor em dólar, passado como parâmetro, e retorna o valor equivalente em reais. Para isso, considere a cotação do dólar igual a R$4,80.

function consultaDolar(valorDolar){
    let cotacaoDolar = 4.80;
    let valorReais = valorDolar * cotacaoDolar;

    return valorReais;
}

let valorDolar = 600;
let valorReais = consultaDolar(valorDolar);
console.log(`${valorDolar} Dólares equivale a ${valorReais} Reais.`);

// 4 - Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, utilizando altura e largura que serão dadas como parâmetro.

function calculadoraDeAreaEPerimetro(a, b){
    let resultadoArea = a * b;
    let resultadoPerimetro = 2 * (a+b);
    console.log(` A area de um retangulo de largura: ${a}, e altura: ${b} é ${resultadoArea}cm². E o perimetro do mesmo é de ${resultadoPerimetro}cm.`);
}

let a = 20;
let b = 15;
calculadoraDeAreaEPerimetro(a, b);

// 5 - Crie uma função que mostre na tela a área e o perímetro de uma sala circular, utilizando seu raio que será fornecido como parâmetro. Considere Pi = 3,14.

function areaECircuferenciaDoCirculo(raio){
    let resultadoAreaCirculo = 3.14 * (raio * raio);
    let circuferencia = 2 * 3.14 * raio;
    let resultadoCircuferencia = circuferencia.toFixed(2);
    console.log(`A area de um circulo com raio de ${raio}, é de ${resultadoAreaCirculo}cm². E a circuferencia do mesmo é de ${resultadoCircuferencia}cm.`);
}

let raio = 5;
areaECircuferenciaDoCirculo(raio);

// 6 - Crie uma função que mostre na tela a tabuada de um número dado como parâmetro.

function tabuada(c){
    console.log(`A Tabuada de ${c}:`);
    for (d = 0; d <= 10; d++){
        let resultadoTabuada = c * d;
        console.log(` ${c} x ${d} = ${resultadoTabuada}`);    
    }
}

let c = 3;
tabuada(c);