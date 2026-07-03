//spread de array

let frutas = ['Maça', 'Banana', 'Goiaba']

let maisFrutas = ['Uva', 'Morango', 'Kiwi']

let clone = [...frutas]

let todasAsFrutas = [...frutas, ...maisFrutas]

frutas.push('Pitanga')//pitanga foi adicionada depois da criação do clone por isso ele não tem esse elemnto na lista

console.log(frutas)
console.log(maisFrutas)
console.log(clone)
console.log(todasAsFrutas)

//separa os dois primeiros itens do restante da lista

const [primeira, segunda, ...restante] = todasAsFrutas

console.log(primeira)
console.log(segunda)
console.log(restante)