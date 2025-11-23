const prompt = require("prompt-sync")();

// Pedimos valores al usuario
let a = parseFloat(prompt("Ingrese un valor para a: "));
let b = parseFloat(prompt("Ingrese un valor para b: "));

let result = sum(a, 7);
alertBox("Es un ejemplo");
let c = addFive(b);

console.log("Resultado de sum(a, 7):", result);
console.log("Resultado de addFive(b):", c);

// Funciones
function sum(x, y) {
    return x + y;
}

function alertBox(text) {
    console.log("ALERTA:", text);
}

function addFive(x) {
    let y = x + 5;
    return y;
}
