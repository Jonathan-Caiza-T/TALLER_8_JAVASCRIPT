// Escribe un programa que pida la edad de una persona y determine:
// Si es menor de edad (menos de 18).
// Si es adulto (entre 18 y 64).
// Si es adulto mayor (65 o más).


const prompt = require("prompt-sync")();

let edad = parseInt(prompt("Ingrese su edad: "))
if(edad < 18){
    console.log("Eres menor de edad.")
}
else{
    if (edad < 65){
        console.log("Eres un adulto.")
    }
    else {
        console.log("Eres un adulto Mayor.")
    }
}