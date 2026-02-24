let equipo: PersonajeJuego[] = [
    new Guerrero("Conan", 5, 200, 50),
    new Mago("Merlín", 6, 120, 300),
    new Guerrero("Leona", 4, 180, 45),
    new Mago("Gandalf", 10, 150, 500)
];

equipo.forEach(function(personaje) {
    personaje.mostrarInfo();
});