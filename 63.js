// Métodojoin
// Crea un texto con los elementos del array separados por un carácter que
// que se especifique.

// Método concat
// Este método añade al final de un array los elementos de otro array.

var numeros = [1,2,3];
var texto = numeros.join("-");

console.log(texto);


var nombres = ["Jose","Pedro","María"];
var edades = [18,20,19]
var personas = []
personas = nombres.concat(edades);
console.log(personas);