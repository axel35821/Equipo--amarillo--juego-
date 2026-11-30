export const escenas = {

    // ======================================
    // ESCENARIO 1: EXTERIOR
    // ======================================

    exterior: {

        nombre: "Exterior",

        fondo: "assets/backgrounds/Fondo 1.png",

        entradas: [

            {
                tipo: "escenario",
                x: 374,
                y: 183,
                ancho: 104,
                alto: 27,
                destino: "interior"
            }

        ]

    },

    // ======================================
    // ESCENARIO 2: INTERIOR
    // ======================================

    interior: {

        nombre: "Interior",

        fondo: "assets/backgrounds/Fondo 2.png",

        entradas: [

            // PUERTA AZUL 1
            {
                tipo: "habitacion",
                x: 290,
                y: 105,
                ancho: 124,
                alto: 212,
                destino: "habitacion"
            },

            // PUERTA AZUL 2
            {
                tipo: "habitacion",
                x: 938,
                y: 95,
                ancho: 132,
                alto: 222,
                destino: "habitacion"
            },

            // PUERTA AZUL GRANDE
            {
                tipo: "habitacion",
                x: 1560,
                y: 40,
                ancho: 240,
                alto: 440,
                destino: "habitacion"
            }

        ]

    }

};