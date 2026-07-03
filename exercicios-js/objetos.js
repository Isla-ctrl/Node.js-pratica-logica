const pessoa = {
    nome: 'Ana',
    idade: 26,
    temCNH: true
}

pessoa.sobrenome = 'Paula'

console.log('Nome: ', pessoa.nome)
console.log('Sobrenome: ', pessoa.sobrenome)

//

const livro = {
    titulo: 'O Hobit',
    autor: 'J. R. R. Tolkien',
    paginas: 310
}

livro.publicado = true
livro.idiomas = [
    'Ingles', 'Portugues', 'Espanhol'
]

livro.idiomas.push('Mandarim') //adiciona mandarim a lista de idiomas

console.log('Livro antes: ', livro)

delete livro.paginas// deleta uma propriedade

console.log('Livro depois: ', livro)

console.log('Autor do livro: ', livro['autor']) // com o colchetes a gente acessa uma popriedade e especifico de um objeto

const autor = {
    nome: 'J. R. R. Tolkien',
    nacionalidade: 'Britanico',
    idade: 98
}

console.log('Autor', autor)

livro.autor = autor

console.log(livro)

//

const pessoa = {
    nome: 'Isla',
    idade: 23,
    pets: ['Genor'],
    nacionalidade: 'Brasileira'
}

//diferentes metodos de objeto
for(const chave in pessoa){ //percorre a lista
    console.log('Chave: ', chave) //percorre apenas o nome das propriedades dentro da have
    console.log('Valor ', pessoa[chave])//percorre os valores dentro das chaves
}

const chaves = Object.keys(pessoa) //acessa os nomes das propriedades dentro da chave
const valores = Object.values(pessoa) //acessa valores dentro da chave
const entrada = Object.entries(pessoa)//acessa todos os valores de entrada dentro da chave, tanto o nome das propriedades quando seus respectivos valores