// Muestra un menú n veces, hasta que el usuario ingrese la opción salir.
// El usuario elige una opción (1 a 7).
// Con switch se llama a la operación correspondiente.
// Si elige Dividir, se verifica si el divisor es 0.
// Si el usuario elige Salir, el programa termina.



const prompt = require("prompt-sync")();

let opcion = 0;

while (opcion !== 7) {

    console.log("\n MENÚ DE OPERACIONES ");
    console.log("1. Sumar");
    console.log("2. Restar");
    console.log("3. Multiplicar");
    console.log("4. Dividir");
    console.log("5. Módulo");
    console.log("6. Potencia");
    console.log("7. Salir\n");

    opcion = parseInt(prompt("Seleccione una opción (1-7): "));

    if (opcion === 7) {
        console.log("\nSaliendo del programa...");
        break;
    }

    // Pedir números SOLO si no es opción salir
    let num1 = parseFloat(prompt("Ingrese el primer número: "));
    let num2 = parseFloat(prompt("Ingrese el segundo número: "));

    switch (opcion) {

        case 1:
            console.log("Resultado:", num1 + num2);
            break;

        case 2:
            console.log("Resultado:", num1 - num2);
            break;

        case 3:
            console.log("Resultado:", num1 * num2);
            break;

        case 4:
            if (num2 === 0) {
                console.log("Error: No se puede dividir entre cero.");
            } else {
                console.log("Resultado:", num1 / num2);
            }
            break;

        case 5:
            console.log("Resultado:", num1 % num2);
            break;

        case 6:
            console.log("Resultado:", Math.pow(num1, num2));
            break;

        default:
            console.log("Opción inválida. Intente nuevamente.");
    }
}
