// El programa debe hacer lo siguiente: 

// Pida al usuario varios números.
// Los vaya sumando.
// Pregunte después de cada número si desea continuar (sí o no).
// Use un do...while para repetir mientras el usuario responda sí.
// Al final, muestre la suma total.

// 2. Validar que el usuario ingrese una contraseña correcta. 
// La contraseña debe tener al menos 6 caracteres.


const prompt = require("prompt-sync")();

// Validar contraseña
let password;
do {
    password = prompt("Ingrese la contraseña (mínimo 6 caracteres): ");
    if (password.length < 6) {
        console.log(" Contraseña demasiado corta. Intente de nuevo.\n");
    }
} while (password.length < 6);

console.log(" Contraseña correcta.\n");

// Acumulador de números
let suma = 0;
let continuar;

do {
    let numero = parseFloat(prompt("Ingrese un número: "));
    suma += numero;

    continuar = prompt("¿Desea continuar? (sí/no): ").toLowerCase();

} while (continuar === "sí" || continuar === "si");

console.log("\nLa suma total es:", suma);
