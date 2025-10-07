// 1- Pergunte ao usuário qual é o dia da semana. Se a resposta for "Sábado" ou "Domingo", mostre "Bom fim de semana!". Caso contrário, mostre "Boa semana!".

let diaSemana = prompt('Que dia da semana é hoje?');

if (diaSemana == 'sabado'|| diaSemana == 'domingo'){
    alert('Bom fim de semana!');
} else {
    alert('Boa semana!');
}

// 2 - Verifique se um número digitado pelo usuário é positivo ou negativo. Mostre um alerta informando.

let numero = prompt('Informe um número para descobrir se ele é positivo ou negativo:');

if (numero < 0){
    alert(`O número ${numero} é negativo.`);
} else {
    alert(`O número ${numero} é positivo.`);
}

// 3 - Crie um sistema de pontuação para um jogo. Se a pontuação for maior ou igual a 100, mostre "Parabéns, você venceu!". Caso contrário, mostre "Tente novamente para ganhar.".

let pontuacao = 0;

pontuacao = prompt('Teste de pontuação do jogo:')

if (pontuacao >= 100){
    alert('Parabéns, você venceu!');
} else {
    alert('Game Over!, tente novamente para ganhar.');
}

// 4 - Crie uma mensagem que informa o usuário sobre o saldo da conta, usando uma template string para incluir o valor do saldo.

let saldo = 1500;

alert (`O seu saldo é de R$ ${saldo}. Woah!`);

// 5 - Peça ao usuário para inserir seu nome usando prompt. Em seguida, mostre um alerta de boas-vindas usando esse nome.

let nome = prompt('Qual é o seu nome?');

alert(`Boas-vindas ${nome}!`);