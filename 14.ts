function obtenerPrimero<T>(items: T[]): T {
    return items[0];
}

let arrayArmas: string[] = ["Espada", "Escudo"];
let arrayPociones: number[] = [50, 25];

console.log(obtenerPrimero(arrayArmas));
console.log(obtenerPrimero(arrayPociones));