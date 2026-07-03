const readline = require('readline')

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

console.log('Boas vindas aao quiz de JavaScript')
console.log('Responda com a letra correta: a,b ou c\n')

let acertos = 0

leitor.question('1) Qual palavra usamos para criar uma função?\na) define\nb) function\nc) create\n>', (resposta1) =>{
    if(resposta1 == 'b'){
        acertos++
        console.log('Resposta correta')
    }else{
        console.log('Resposta errada')
    }

    leitor.question('2) Qual dessas é uma estrutura de repetição?\na) loopar\nb) repeat\nc) for\n> ', (resposta2) => {
        if(resposta2 == 'c'){
            acertos++
            console.log('Resposta correta')
        }else{
            console.log('Resposta errada')
        }

        leitor.question('3) Qual valor é considerado falsy em js?\na) 1\nb) 0\nc) "texto"\n> ', (resposta3) => {
            if(resposta3 == 'b'){
                acertos++ 
                console.log('Resposta correta')
                    if(acertos == 3){
                        console.log('total acertos: ', acertos)
                    }if(acertos == 2){
                        console.log('Total de acertos: ', acertos)
                    }    
            }else{
                console.log('Resposta errada')
                console.log('Total de acertos: ', acertos)
            }

            leitor.close();

        })
    })
})

