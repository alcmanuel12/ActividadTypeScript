# 🕹️ TypeScript Dojo

## 1️⃣ Variables y tipos – Jugador

- Declara variables para el nombre (`string`), nivel (`number`) y activo (`boolean`) de un jugador.

- Imprime sus valores en consola.

---

## 2️⃣ Tipo any – Inventario

- Crea una variable `item` de tipo `any` y asígnale primero un `string` (arma), luego un `number` (cantidad).

- Muestra el valor en consola después de cada asignación.

---

## 3️⃣ Constantes y let – Puntos

- Declara una constante `MAX_VIDAS` con 3.
- Declara un `let vidas` que empiece en 3 y se vaya decrementando.
- Imprime ambos valores.

---

## 4️⃣ Operaciones básicas – Combate

- Crea variables `ataque` y `defensa` (números).
- Calcula `daño`: `ataque - defensa`.
- Muestra el resultado.

---

## 5️⃣ Funciones simples – Curar

- Crea una función que reciba `puntosVida` y `curacion` y devuelva la nueva vida.

- Prueba con 3 valores distintos.

---

## 6️⃣ Arreglos y forEach – Inventario

- Crea un arreglo de armas (`string`) y un arreglo de puntos de vida (`number`).
- Recorre ambos con `forEach()` y muéstralos.

---

## 7️⃣ Tuplas – Ítem del jugador

- Crea una tupla `[string, number]` que represente un arma y su daño.

- Imprímela en consola.

---

## 8️⃣ Interfaces – Personaje

- Define una interfaz `Personaje` con `nombre`, `nivel` y `salud`.
- Crea un objeto que implemente esta interfaz.

---

## 9️⃣ Funciones con interfaces – Presentación

- rea una función que reciba un objeto `Personaje` y muestre:

```
"Soy <nombre>, nivel <nivel>, con <salud> puntos de vida"
```

---

## 🔟 Enum – Clases de Personaje

- Crea un enum `ClasePersonaje` con: `Guerrero`, `Mago`, `Arquero`, `Sanador`.
- Haz una función que reciba un número y retorne el nombre de la clase.

---

## 1️⃣1️⃣ Clase básica – Juego

- Crea una clase `PersonajeJuego` con `nombre`, `nivel` y `salud`.
- Crea un método `mostrarInfo()` que imprima sus datos.
- Crea un objeto y pruébalo.

---

## 1️⃣2️⃣ Herencia – Especializaciones

- Crea subclases `Guerrero` (con `fuerza`) y `Mago` (con `mana`).
- Sobrescribe `mostrarInfo()` para incluir la propiedad extra.

---

## 1️⃣3️⃣ Arreglo de objetos – Batalla

- Crea un arreglo con 4 personajes mezclando `Guerrero` y `Mago`.
- Recorre el arreglo y muestra la información de cada uno.

---

## 1️⃣4️⃣ Funciones genéricas – Loot

- Crea una función genérica que reciba un array de ítems (`string` o `number`) y retorne el primero.

- Prueba con armas y pociones.

---

## 1️⃣5️⃣ Gestión de juego

- Crea una clase base `Jugador` con `nombre`, `nivel` y `salud`.

**Subclases:**
- `JugadorGuerrero` → `fuerza`
- `JugadorMago` → `mana`

- Crea un array de 4 jugadores mezclando tipos.

- Recorre el array y muestra la información de cada jugador.