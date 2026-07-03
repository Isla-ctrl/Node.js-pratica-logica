const readline = require('readline')

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

leitor.question('Qual o seu nome?', (nome) => {
    console.log('Ola, ', nome)
    console.log('Boas vindas ao sistema')
    
    leitor.question('Qual sua idade? ', (idade) => {

        if(idade > 18){
            console.log('Você ja pode tirar sua cnh')
        }else{
            console.log('Você é menor de idade')
        }

        leitor.close()
    })
})

// usamos module.exports (ex: modeule.esport = soma[função]) para dizer ao js qual função queremos tornar disponivel fora desse arquivo.

// agora em outro arquivo exportamos a função com require (ex: const soma= require('./calculadora'[nome do arquivo que esta a funcçã soma])).