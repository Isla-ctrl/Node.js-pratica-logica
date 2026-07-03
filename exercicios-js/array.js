let frutas = ['uva', 'banana', 'kiwi', 'maça', 'morango']

frutas.splice(2, 1) //splice() é uma função que pode passar dois parametros (a posição e a quantidade de itens que vou apagar a partir da posição)

console.log('Frutas depois de remover: ', frutas)

//

for(let i = 0; i < frutas.length; i++) {
    console.log('indice: ', i)
    console.log(frutas[i])
}

frutas.forEach((valor ,indice) => { // forEach podemos colocar 2 parametros como o valor e o indice para percorrer a lista
    console.log('indice: ', indice, valor)
})

for (const fruta of frutas) { //for-of percorre apenas o valor dentro da lista
    console.log('Fruta da vez: ', fruta)
}

// uso do set()

let arrayComDuplicatas = [1, 2, 2, 3, 4, 4, 5]; 

let arraySemDuplicatas = [...new Set(arrayComDuplicatas)]; 

console.log(arraySemDuplicatas); // Resultado: [1, 2, 3, 4, 5] 

// uso do map()


let mapa = new Map(); 

mapa.set('nome', 'João'); 

mapa.set('idade', 25); 

console.log(mapa.get('nome')); // Resultado: João 

console.log(mapa.get('idade')); // Resultado: 25

// o array tbm possui o filter() e map() entre outros metodos para explorar
//typeof