class Guerrero extends PersonajeJuego {
    fuerza: number;

    constructor(nombre: string, nivel: number, salud: number, fuerza: number) {
        super(nombre, nivel, salud); // Llama al constructor de PersonajeJuego
        this.fuerza = fuerza;
    }

    // Sobrescribimos el método
    mostrarInfo(): void {
        console.log(`Nombre: ${this.nombre}, Nivel: ${this.nivel}, Salud: ${this.salud}, Fuerza: ${this.fuerza}`);
    }
}

class Mago extends PersonajeJuego {
    mana: number;

    constructor(nombre: string, nivel: number, salud: number, mana: number) {
        super(nombre, nivel, salud);
        this.mana = mana;
    }

    mostrarInfo(): void {
        console.log(`Nombre: ${this.nombre}, Nivel: ${this.nivel}, Salud: ${this.salud}, Maná: ${this.mana}`);
    }
}