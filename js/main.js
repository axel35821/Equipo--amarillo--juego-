// Elementos del menú
const menu = document.getElementById("menu");

const pantallaOpciones = document.getElementById("pantalla-opciones");
const pantallaCreditos = document.getElementById("pantalla-creditos");

const gameContainer = document.getElementById("gameContainer");
const interfaz = document.getElementById("interface");

// Ocultar el juego al iniciar
gameContainer.hidden = true;
interfaz.hidden = true;

// Botón JUGAR
document.querySelector(".jugar").addEventListener("click", () => {
    menu.hidden = true;
    gameContainer.hidden = false;
    interfaz.hidden = false;

    console.log("Iniciando videojuego");
});

// Botón OPCIONES
document.querySelector(".opciones").addEventListener("click", () => {
    menu.hidden = true;
    pantallaOpciones.hidden = false;
});

// Botón CRÉDITOS
document.querySelector(".creditos").addEventListener("click", () => {
    menu.hidden = true;
    pantallaCreditos.hidden = false;
});

// Botón SALIR
document.querySelector(".salir").addEventListener("click", () => {
    alert("¡Gracias por jugar!");
});

// Botones VOLVER
document.querySelectorAll(".volver-menu").forEach(boton => {
    boton.addEventListener("click", () => {
        pantallaOpciones.hidden = true;
        pantallaCreditos.hidden = true;
        menu.hidden = false;
    });
});