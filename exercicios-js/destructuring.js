//destructuring destaca propriedades especificas e ignora o resto

const pessoas = {
    nome: 'Natalia',
    idade: 17,
    profissao: 'estudante'
}

console.log(pessoas.nome)
console.log(pessoas.idade)

//variaveis separadas do objeto inicial
const {nome, idade} = pessoa 

console.log(nome)
console.log(idade)