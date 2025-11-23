const prompt = require("prompt-sync")();

function printOdd(a) {
    if (typeof a === "number") {

        if (a % 2 === 0) {
            console.log("Falso, la variable es par");
        } else {
            console.log("Verdadero, la variable es impar");
        }

         } else {
            console.log("La variable no es un número");
         }
}

// Ingresar dato por teclado
let entrada = prompt("Ingrese un número: ");
let numero = parseFloat(entrada);

// Llamar a la función
printOdd(numero);
