// Crear una función que retorne el factorial de un número.


function factorial(n) {
    if (n < 0) return "No existe factorial de números negativos";

    let resultado = 1;
    for (let i = 1; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

console.log(factorial(5)); // 120
