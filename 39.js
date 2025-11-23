
// Contar cuántas veces aparece cada letra en una palabra


const prompt = require("prompt-sync")();

let palabra = prompt("Ingrese una palabra: ").toLowerCase();
let contador = {};

for (let letra of palabra) {
    if (contador[letra]) {
        contador[letra]++;
    } else {
        contador[letra] = 1;
    }
}

console.log("\nCantidad de veces que aparece cada letra:");
console.log(contador);
