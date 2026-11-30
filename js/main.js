
import { Player } from "./player.js";
import { escenas } from "./scenes.js";

// ======================================
// CANVAS
// ======================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ======================================
// CARGAR ESCENARIOS
// ======================================

const fondos = {};

for (const nombre in escenas) {
    fondos[nombre] = new Image();
    fondos[nombre].src = escenas[nombre].fondo;
}

// ======================================
// VARIABLES DEL JUEGO
// ======================================

let emily = null;
let juegoIniciado = false;
let escenaActual = "exterior";
let ultimoTiempo = 0;
let camaraX = 0;
let entradaCercana = null;
let interactuar = false;
let posicionRegreso = null;

// ======================================
// DETECTAR TECLA E
// ======================================

window.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "e" && !e.repeat) {
        interactuar = true;
    }
});

// ======================================
// INICIAR JUEGO
// ======================================

export function iniciarJuego() {

    if (juegoIniciado) return;

    const fondoInicial = fondos.exterior;

    // Esperar a que cargue el fondo
    if (!fondoInicial.complete || !fondoInicial.naturalWidth) {

        fondoInicial.addEventListener("load", () => {
            iniciarJuego();
        }, { once: true });

        fondoInicial.addEventListener("error", () => {
            console.error("Error al cargar Fondo 1.png");
        }, { once: true });

        return;
    }

    juegoIniciado = true;

    emily = new Player(canvas);

    emily.x = 150;
    emily.y = 450;

    cambiarEscena("exterior");

    ultimoTiempo = 0;

    requestAnimationFrame(bucleJuego);
}

// ======================================
// CAMBIAR ESCENARIO
// ======================================

function cambiarEscena(nombre) {

    escenaActual = nombre;

    const fondo = fondos[nombre];

    if (!fondo || !fondo.complete || !fondo.naturalWidth) {
        console.error("No se pudo cargar el escenario:", nombre);
        return;
    }

    const escala = canvas.height / fondo.naturalHeight;
    const anchoMundo = fondo.naturalWidth * escala;

    emily.worldWidth = anchoMundo;

    camaraX = 0;

    console.log("Escenario actual:", nombre);
}

// ======================================
// POSICIONES DE LAS ENTRADAS
// ======================================

function obtenerEntradas() {

    if (escenaActual === "habitacion") {
        return [];
    }

    const fondo = fondos[escenaActual];

    if (!fondo || !fondo.naturalWidth) return [];

    const escala = canvas.height / fondo.naturalHeight;

    return escenas[escenaActual].entradas.map(entrada => ({
        ...entrada,
        x: entrada.x * escala,
        y: entrada.y * escala,
        ancho: entrada.ancho * escala,
        alto: entrada.alto * escala
    }));
}

// ======================================
// DETECTAR ENTRADAS CERCANAS
// ======================================

function detectarEntrada() {

    const entradas = obtenerEntradas();

    entradaCercana = null;

    for (const entrada of entradas) {

        const centroJugadorX = emily.x + emily.width / 2;
        const centroJugadorY = emily.y + emily.height / 2;

        const centroEntradaX = entrada.x + entrada.ancho / 2;

        const distanciaX = Math.abs(
            centroJugadorX - centroEntradaX
        );

        const distanciaY = Math.abs(
            centroJugadorY - (entrada.y + entrada.alto)
        );

        if (distanciaX < 110 && distanciaY < 180) {
            entradaCercana = entrada;
            break;
        }
    }
}

// ======================================
// INTERACTUAR CON LAS ENTRADAS
// ======================================

function usarEntrada() {

    if (escenaActual === "habitacion") {

        cambiarEscena("interior");

        if (posicionRegreso) {
            emily.x = posicionRegreso.x;
            emily.y = posicionRegreso.y;
        }

        posicionRegreso = null;

        return;
    }

    if (!entradaCercana) return;

    if (entradaCercana.destino === "interior") {

        emily.x = 400;
        emily.y = 450;

        cambiarEscena("interior");

        console.log("Emily entró al edificio");

    } else if (entradaCercana.destino === "habitacion") {

        posicionRegreso = {
            x: emily.x,
            y: emily.y
        };

        escenaActual = "habitacion";

        console.log("Emily entró a una habitación");
    }
}

// ======================================
// DIBUJAR ESCENARIO
// ======================================

function dibujarEscenario() {

    const fondo = fondos[escenaActual];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (escenaActual === "habitacion") {

        ctx.fillStyle = "#171717";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = "28px Arial";

        ctx.fillText(
            "HABITACIÓN EN DESARROLLO",
            canvas.width / 2,
            canvas.height / 2
        );

        return;
    }

    if (!fondo || !fondo.complete || !fondo.naturalWidth) {

        ctx.fillStyle = "#151515";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        return;
    }

    const escala = canvas.height / fondo.naturalHeight;
    const anchoMundo = fondo.naturalWidth * escala;

    ctx.drawImage(
        fondo,
        -camaraX,
        0,
        anchoMundo,
        canvas.height
    );
}

// ======================================
// DIBUJAR MENSAJE DE INTERACCIÓN
// ======================================

function dibujarMensaje() {

    if (!entradaCercana && escenaActual !== "habitacion") {
        return;
    }

    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";

    ctx.fillRect(
        canvas.width / 2 - 170,
        35,
        340,
        55
    );

    ctx.fillStyle = "#ffffff";
    ctx.font = "22px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "Presiona E para entrar",
        canvas.width / 2,
        70
    );
}

// ======================================
// CICLO PRINCIPAL
// ======================================

function bucleJuego(tiempoActual) {

    const deltaTime = ultimoTiempo === 0
        ? 0
        : Math.min((tiempoActual - ultimoTiempo) / 1000, 0.05);

    ultimoTiempo = tiempoActual;

    emily.update(deltaTime);

    detectarEntrada();

    if (interactuar) {
        usarEntrada();
        interactuar = false;
    }

    if (escenaActual !== "habitacion") {

        camaraX = emily.x + emily.width / 2 - canvas.width / 2;

        camaraX = Math.max(
            0,
            Math.min(
                emily.worldWidth - canvas.width,
                camaraX
            )
        );
    }

    dibujarEscenario();

    // Dibujar a Emily también dentro de las habitaciones
    emily.draw(ctx, camaraX);

    dibujarMensaje();

    requestAnimationFrame(bucleJuego);
}