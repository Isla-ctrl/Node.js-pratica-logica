for (let i = 1; i <= 30; i++) {
    const numero = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    if ( numero === 15) {
        console.log(`Resultado ${numero} em ${i} tentativas`);
        break;
    }
}

//

let contador = 0;

for (let i = 1; i <= 30; i++) {
    const numero = Math.floor(Math.random() * (50 - 1 + 1) + 1);
    if (numero % 5 === 0){
        continue;
    }
    contador++;
}

console.log(`Valor final do contador: ${contador}`)

//

const texto = 'alura';

let = textoInvertido = '';

for (let i = texto.length - 1; i >= 0; i--) {
    textoInvertido += texto[i];
}

const result = texto === textoInvertido ? `${texto} é palindromo` : `${texto} não é palindromo`

console.log(result)