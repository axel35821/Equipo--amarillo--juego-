
export class Player {

    constructor(canvas) {

        this.canvas = canvas;

        // ======================================
        // POSICION INICIAL
        // ======================================

        this.x = 150;
        this.y = 450;

        // Tamaño del personaje
        this.width = 150;
        this.height = 225;

        // Ancho del escenario
        this.worldWidth = canvas.width;

        // Velocidad (pixeles por segundo)
        this.speed = 220;

        // Dirección inicial
        this.direction = "front";

        // Control de movimiento
        this.keys = {};

        // ======================================
        // ANIMACIONES
        // ======================================

        this.frame = 0;
        this.frameTimer = 0;
        this.frameDuration = 140;

        this.frameCounts = {
            back: 4,
            front: 4,
            left: 2,
            right: 2
        };

        // ======================================
        // CARGAR IMAGENES
        // ======================================

        this.images = {

            idle: {

                back: this.loadImage("Emily/Emily back.png"),
                front: this.loadImage("Emily/Emily front.png"),
                left: this.loadImage("Emily/Emily left.png"),
                right: this.loadImage("Emily/Emily right.png")

            },

            running: {

                back: this.loadImage("Emily/Emily running back.png"),
                front: this.loadImage("Emily/Emily running front.png"),
                left: this.loadImage("Emily/Emily running left.png"),
                right: this.loadImage("Emily/Emily running right.png")

            }

        };

        this.moving = false;

        // ======================================
        // EVENTOS DEL TECLADO
        // ======================================

        window.addEventListener("keydown", (e) => {

            this.keys[e.key.toLowerCase()] = true;

        });

        window.addEventListener("keyup", (e) => {

            this.keys[e.key.toLowerCase()] = false;

        });

    }

    // ======================================
    // CARGAR IMAGEN
    // ======================================

    loadImage(path) {

        const image = new Image();

        image.src = path;

        image.onerror = () => {

            console.error("No se pudo cargar:", path);

        };

        return image;

    }

    // ======================================
    // ACTUALIZAR MOVIMIENTO
    // ======================================

    update(deltaTime) {

        let moveX = 0;
        let moveY = 0;

        if (this.keys["w"] || this.keys["arrowup"]) {

            moveY = -1;
            this.direction = "back";

        }

        if (this.keys["s"] || this.keys["arrowdown"]) {

            moveY = 1;
            this.direction = "front";

        }

        if (this.keys["a"] || this.keys["arrowleft"]) {

            moveX = -1;
            this.direction = "left";

        }

        if (this.keys["d"] || this.keys["arrowright"]) {

            moveX = 1;
            this.direction = "right";

        }

        this.moving = moveX !== 0 || moveY !== 0;

        // ======================================
        // MOVIMIENTO DEL PERSONAJE
        // ======================================

        if (this.moving) {

            // Evitar movimiento diagonal más rápido
            const length = Math.hypot(moveX, moveY);

            moveX /= length;
            moveY /= length;

            this.x += moveX * this.speed * deltaTime;

            this.y += moveY * this.speed * deltaTime;

            // Animación
            this.frameTimer += deltaTime * 1000;

            if (this.frameTimer >= this.frameDuration) {

                this.frameTimer = 0;

                this.frame++;

                this.frame %= this.frameCounts[this.direction];

            }

        } else {

            this.frame = 0;

            this.frameTimer = 0;

        }

        // ======================================
        // LIMITES DEL ESCENARIO
        // ======================================

        this.x = Math.max(0, Math.min(

            this.worldWidth - this.width,

            this.x

        ));

        this.y = Math.max(0, Math.min(

            this.canvas.height - this.height,

            this.y

        ));

    }

    // ======================================
    // DIBUJAR PERSONAJE
    // ======================================

    draw(ctx, cameraX = 0) {

        const type = this.moving ? "running" : "idle";

        const image = this.images[type][this.direction];

        if (!image.complete || image.naturalWidth === 0) {

            return;

        }

        let frameWidth;
        let frameHeight;

        if (this.moving) {

            frameWidth = image.naturalWidth /
                this.frameCounts[this.direction];

            frameHeight = image.naturalHeight;

        } else {

            frameWidth = image.naturalWidth;

            frameHeight = image.naturalHeight;

        }

        ctx.drawImage(

            image,

            this.frame * frameWidth,
            0,

            frameWidth,
            frameHeight,

            // Posición relativa a la cámara
            this.x - cameraX,
            this.y,

            this.width,
            this.height

        );

    }

}