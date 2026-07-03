// operadores spread e rest

let camila1 = {
    nome:'Camila',
    idade: 29,
    profissao: 'Desenvolvedora'
}

let camila2 = {...camila1}

camila2.idade = 30

console.log(camila1)
console.log(camila2)

camila1 = {
    ...camila2,//copia as propriedades do objeto camila1 pra camila2
    profissao: 'Desenvolvedora Sênior',//copia e reescreve uma propriedade
    temCNH: true//adiciona um novo valor
}

console.log(camila1)

//rest

const{nome, ...restante} = camila1

console.log(nome)
console.log(restante)
