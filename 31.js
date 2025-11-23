/*Crear un menú que muestre las operaciones entre dos números
Suma, resta, multiplicación, división, módulo, potencia */

const prompt = require("prompt-sync")();
let num1 = parseFloat(prompt("Ingrese el primer número: "));
let num2 = parseFloat(prompt("Ingrese el segundo número: "));

console.log("\n MENU DE OPERACIONES");
console.log("1. Suma");
console.log("2. Resta");
console.log("3. Multiplicación");
console.log("4. División");
console.log("5. Módulo");
console.log("6. Potencia\n");

let opcion = parseInt(prompt("Ingrese una opción: "));

switch (opcion) {
    case 1:
        console.log("Resultado: ", num1 + num2);
        break;

    case 2:
        console.log("Resultado: ", num1 - num2);
        break;

    case 3:
        console.log("Resultado: ", num1 * num2);
        break;

    case 4:
        if (num2 === 0) {
            console.log("No se puede dividir para cero");
        }
        else { (console.log("Resultado: ", num1 / num2)); }
        break;

    case 5:
        console.log("Resultado: ", num1 % num2);
        break;

    case 6:
    console.log("Resultado: ", Math.pow(num1, num2));
    break;

    default:
        console.log("Opción inválido");

}