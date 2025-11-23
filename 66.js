// Método Splice
// Reemplazar: Se comportaría como insertar en una posición específica al eliminar
// simultáneamente, para esto se tiene que especificar tres argumentos: la posición
// donde insertar, el número de elementos a borrar, y cualquier número de elementos
// a insertar. El número de elementos a insertar no tiene que coincidir 
// necesariamente con el número de elementos que desea eliminar.



colores = ["amarillo","naranja","azul","rojo","verde"];

colores.splice(2,1,"morado","violeta");
console.log(colores)