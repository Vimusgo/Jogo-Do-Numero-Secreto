// 1- Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.

let contador = 1;

while (contador < 10){
    alert(`Contador funcionando: ${contador} / 10.`);
    contador++;
}
alert(`Contador Encerrado: ${contador} / 10. :)`);

// 2- Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.

contador = 10;

while (contador > 0){
    alert(`Contador Inverso funcionando: ${contador} !`);
    contador--;
}
alert(` Woah! :${contador}`);

// 3 - Crie um programa de contagem regressiva. Peça um número e conte deste número até 0, usando um loop while no console do navegador.

let contagem = prompt('Olá, bem vindo ao contador regressivo, informe um número e verifique a contagem no console.');

while (contagem > 0){
    console.log(contagem);
    contagem--;
}
console.log('Beep Beep Beep.');

// 4 - Crie um programa de contagem progressiva. Peça um número e conte de 0 até esse número, usando um loop while no console do navegador.

let contagemMax = prompt('Agora informe um número para contar do zero:');
let progressao = 0;

while (progressao < contagemMax){
    console.log(progressao);
    progressao++;
}
console.log('Doninha!');