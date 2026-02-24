class PersonajeJuego {
    nombre: string;
    nivel: number;
    salud: number;

    constructor(nombre: string, nivel: number, salud: number) {
        this.nombre = nombre;
        this.nivel = nivel;
        this.salud = salud;
    }

    mostrarInfo(): void {
        console.log(`Nombre: ${this.nombre}, Nivel: ${this.nivel}, Salud: ${this.salud}`);
    }
}

let heroeNuevo = new PersonajeJuego("Lancelot", 10, 200);
heroeNuevo.mostrarInfo();
