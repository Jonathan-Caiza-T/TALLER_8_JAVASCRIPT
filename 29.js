// Pide al usuario una nota del 1 al 10 y muestra:
// 1–4 → "Insuficiente"
// 5–6 → "Regular"
// 7–8 → "Bueno"
// 9–10 → "Excelente"
// Cualquier otro valor → "Nota inválida"


let nota = parseInt(prompt("Ingrese su nota (entre: 1-10): "))
if(nota >= 1 && nota <= 4){
    console.log("Insuficiente.")
}
else if(nota >= 5 && nota <= 6){
    console.log("Regular.")
}
else if (nota >= 7 && nota <= 8){
    console.log("Bueno.")
}
else if (nota >= 9 && nota <= 10){
    console.log("Excelente.")
}
else{
    console.log("Nota inválida")
}