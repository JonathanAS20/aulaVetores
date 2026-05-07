const numeros = [5, 10, 40, 25, 7]
let maior = numeros[0];

for (let cont = 0; cont < numeros.length; cont++) {
    if(numeros[cont] > maior){
        maior = numeros[cont]
    }    
}
console.log(maior)