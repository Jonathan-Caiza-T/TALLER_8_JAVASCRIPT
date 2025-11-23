// Crear un programa que imprima la Sucesión de Fibonacci, desde el
// número 0 hasta el 1597, horizontalmente. (7 líneas de código)

let a = 0, b = 1;
let salida = "0 1";
while (b < 1597) {
  let c = a + b;
  salida += " " + c;
  a = b;
  b = c;
}
console.log(salida);
