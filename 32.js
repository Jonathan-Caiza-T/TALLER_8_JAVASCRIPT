// Bucle “while” y “do while”

let i = 0;
let sumaVector = 0;
let v = [1,2,3,4]
while(i < v.length){
    sumaVector += v[i];
    i++;
}

console.log("La suma del vector es: ",sumaVector);