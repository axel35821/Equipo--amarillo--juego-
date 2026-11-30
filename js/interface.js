
import { iniciarJuego } from "./main.js";

alert("MAIN.JS CARGADO CORRECTAMENTE");

// ======================================
// ELEMENTOS DEL HTML
// ======================================

const menu = document.getElementById("menu");

const pantallaOpciones = document.getElementById("pantalla-opciones");
const pantallaCreditos = document.getElementById("pantalla-creditos");

const gameContainer = document.getElementById("gameContainer");
const interfaz = document.getElementById("interface");

// ======================================
// ESTADO INICIAL
// ======================================

gameContainer.hidden = true;
interfaz.hidden = true;

pantallaOpciones.hidden = true;
pantallaCreditos.hidden = true;

// ======================================
// BOTÓN JUGAR
// ======================================

document.querySelector(".jugar").addEventListener("click", () => {

    menu.hidden = true;

    gameContainer.hidden = false;
    interfaz.hidden = false;

    iniciarJuego();

    console.log("Iniciando videojuego");

});

// ======================================
// BOTÓN OPCIONES
// ======================================

document.querySelector(".opciones").addEventListener("click", () => {

    menu.hidden = true;
    pantallaOpciones.hidden = false;

    console.log("Abriendo opciones");

});

// ======================================
// BOTÓN CRÉDITOS
// ======================================

document.querySelector(".creditos").addEventListener("click", () => {

    menu.hidden = true;
    pantallaCreditos.hidden = false;

    console.log("Abriendo créditos");

});

// ======================================
// BOTÓN SALIR
// ======================================

document.querySelector(".salir").addEventListener("click", () => {

    alert("¡Gracias por jugar!");

});

// ======================================
// BOTONES VOLVER AL MENÚ
// ======================================

document.querySelectorAll(".volver-menu").forEach(boton => {

    boton.addEventListener("click", () => {

        pantallaOpciones.hidden = true;
        pantallaCreditos.hidden = true;

        menu.hidden = false;

        console.log("Regresando al menú principal");

    });

});