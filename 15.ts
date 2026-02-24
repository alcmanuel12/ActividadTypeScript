class Jugador {
    nombre: string;
    nivel: number;
    salud: number;

    constructor(nombre: string, nivel: number, salud: number) {
        this.nombre = nombre;
        this.nivel = nivel;
        this.salud = salud;
    }

    mostrarInfo(): void {
        console.log(`Jugador: ${this.nombre} | Nivel: ${this.nivel} | Salud: ${this.salud}`);
    }
}

class JugadorGuerrero extends Jugador {
    fuerza: number;
    constructor(nombre: string, nivel: number, salud: number, fuerza: number) {
        super(nombre, nivel, salud);
        this.fuerza = fuerza;
    }
    mostrarInfo(): void {
        console.log(`Guerrero: ${this.nombre} | Fuerza: ${this.fuerza}`);
    }
}

class JugadorMago extends Jugador {
    mana: number;
    constructor(nombre: string, nivel: number, salud: number, mana: number) {
        super(nombre, nivel, salud);
        this.mana = mana;
    }
    mostrarInfo(): void {
        console.log(`Mago: ${this.nombre} | Maná: ${this.mana}`);
    }
}

let jugadores: Jugador[] = [
    new JugadorGuerrero("Tito", 1, 100, 20),
    new JugadorMago("Luna", 2, 80, 50),
    new JugadorGuerrero("Roco", 3, 150, 40),
    new JugadorMago("Sol", 4, 90, 80)
];

jugadores.forEach(function(j) {
    j.mostrarInfo();
});