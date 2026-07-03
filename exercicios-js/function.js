const fatorial = function f (num) {
    if (num === 0 || num === 0) return 1;
    return num * f(num -1)
}

console.log(fatorial(5));

//função recursiva, funçao que chama ela mesma para dividir um problema complexo em partes menores ate ela chegar na condição de parada