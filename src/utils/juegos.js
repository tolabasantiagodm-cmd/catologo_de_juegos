export function buscarPorTitulo(juegos, texto) {
    return juegos.filter(juego =>
        juego.titulo.toLowerCase().includes(texto.toLowerCase())
    );
}

export function filtrarPorGenero(juegos, genero) {
    if (genero === "Todos") {
        return juegos.filter(juego => true);
    }
    return juegos.filter(juego => juego.genero === genero);
}

export function buscarPorId(juegos, id) {
    return juegos.find(juego => juego.id === id);
}

export function hayNoDisponibles(juegos) {
    return juegos.some(juego => juego.disponible === false);
}

export function todosConPuntajeMinimo(juegos, minimo) {
    return juegos.every(juego => juego.puntaje >= minimo);
}

export function obtenerGeneros(juegos) {
    return [...new Set(juegos.map(juego => juego.genero))];
}

export function formatearJuego({ titulo, anio }) {
    return `${titulo} (${anio})`;
}
