const salario = 2000;

if (salario >= 11000) {
    console.log('Você recebeu 3% de bônus')
} else if (salario < 11000 && salario <= 7000 ){
    console.log('Você recebeu 5% de bônus')
} else if (salario < 7000 && salario <= 4000) {
    console.log('Você recebeu 7% de bônus')
} else {
    console.log('Você recebeu 9% de bônus')
}

//

const ano = 2000;

if (((ano % 4 === 0) && (ano % 100 !== 0)) || (ano % 400 === 0)) {
    console.log(`${ano} é bissexto`);
} else {
    console.log(`${ano} não é bissexto`)
}

//

const avaliacao = 2

switch (avaliacao) {
    case 5:
        console.log('Avalição ótima');
        break;
    case 4:
        console.log('Avaliação boa');
        break;  
    case 3:
        console.log('Avaliação neutra');
        break;
    default:
        console.log('Avaliação baixa');
        break;
}

//

const idade = 20;

const permissao = idade >= 18 ? console.log('Acesso permitido') : console.log('Acesso negado');