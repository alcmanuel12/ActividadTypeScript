enum ClasePersonaje {
    Guerrero,
    Mago,
    Arquero,
    Sanador
}

function obtenerNombreClase(numero: number): string {
    return ClasePersonaje[numero];
}

console.log(obtenerNombreClase(1)); // Mostrará "Mago"