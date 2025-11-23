// Permite evaluar una expresión e intenta igual el valor de 
// esa expresión a una etiqueta llamada case, que es el caso a evaluar. 
// En el caso de que la condición se cumpla o lo que tiene el case, 
// se ejecuta la sentencia que este en ese caso.


const prompt = require("prompt-sync")();
let tipoFruta = prompt("Ingrese el tipode fruta: ");

switch(tipoFruta){
    case "Naranjas":
        console.log ("Las naranjas cuestan $5");
        break;
    
    case "Manzanas":
        console.log ("Las mandarinas cuestan $5");
        break;

    case "Fresas":
        console.log ("Las fresas cuestan $15");
        break;
    default:
        console.log ("Disculpa, no tenemos ese tipo de fruta.",tipoFruta);
        break;
}