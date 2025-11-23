// Mostrar los números del 1 al 10.
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// Mostrar solo los números pares del 1 al 20.
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// Sumar los números del 1 al 100.
let suma = 0;

for (let i = 1; i <= 100; i++) {
    suma += i;
}

console.log("La suma del 1 al 100 es:", suma);


// Pedir 5 números al usuario y mostrar su promedio
const prompt = require("prompt-sync")();
let suma = 0;

for (let i = 1; i <= 5; i++) {
    let num = parseFloat(prompt(`Ingrese el número ${i}: `));
    suma += num;
}

console.log("Promedio:", sum / 5);


// Mostrar la tabla de multiplicar que el usuario elija.
const prompt = require("prompt-sync")();

let n = parseInt(prompt("Ingrese un número para ver su tabla de multiplicar: "));

for (let i = 1; i <= 12; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
}


// Contar cuántas vocales tiene una palabra.
const prompt = require("prompt-sync")();

let palabra = prompt("Ingrese una palabra: ").toLowerCase();
let contador = 0;

for (let i = 0; i < palabra.length; i++) {
    if ("aeiou".includes(palabra[i])) {
        contador++;
    }
}

console.log("Cantidad de vocales:", contador);


// Validar que el usuario ingrese solo números positivos y reales (10 números).
// Si el usuario ingresa un número negativo o letras → vuelve a pedirlo.
// Va sumando todos los números ingresados correctamente.
//  Al final muestra la suma total.
const prompt = require("prompt-sync")();

let suma = 0;
let contador = 0;

while (contador < 10) {
    let entrada = prompt(`Ingrese el número ${contador + 1}: `);
    let numero = parseFloat(entrada);

    if (!isNaN(numero) && numero > 0) {
        suma += numero;
        contador++;
    } else {
        console.log(" Error: Ingrese solo números reales positivos.");
    }
}

console.log("\nSuma total:", suma);



// 8. Crear una cadena invertida (recorrer texto al revés)
const prompt = require("prompt-sync")();

let texto = prompt("Ingrese un texto: ");
let invertido = "";

for (let i = texto.length - 1; i >= 0; i--) {
    invertido += texto[i];
}

console.log("Texto invertido:", invertido);

