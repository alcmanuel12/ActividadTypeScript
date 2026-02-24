function presentarPersonaje(p: Personaje): void {
    console.log(`Soy ${p.nombre}, nivel ${p.nivel}, con ${p.salud} puntos de vida`);
}

presentarPersonaje(miPersonaje);