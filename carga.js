class Carga extends Phaser.Scene {

    constructor(){
        super("Carga"); // aquí básicamente se le da el nombre a la escena
    }

    preload(){

        // fondo de carga
        this.add.rectangle(
            this.scale.width / 2, // coloca el rectángulo justo al centro horizontal
            this.scale.height / 2, // también al centro vertical
            this.scale.width, // el ancho del rectángulo será igual al ancho de la pantalla
            this.scale.height, // lo mismo con la altura, cubre toda la pantalla
            0x222222
        );

        // texto
        let texto = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 50, // lo sube un poco para que no quede pegado a la barra
            "Cargando 0%",
            { fontSize: "30px", color: "#ffffff" }
        ).setOrigin(0.5); // esto centra el texto respecto a su posición

        // barra fondo
        let barraFondo = this.add.rectangle(
            this.scale.width / 2,
            this.scale.height / 2,
            400,
            30,
            0x555555
        );

        // barra progreso
        let barra = this.add.rectangle(
            this.scale.width / 2 - 200, // se corre a la izquierda para que la barra crezca hacia la derecha
            this.scale.height / 2,
            0, // empieza en 0 porque aún no hay progreso
            30,
            0xffff00
        ).setOrigin(0, 0.5); // el origen en 0 hace que la barra crezca desde la izquierda

        // archivos a cargar
        this.load.image("estrella", "1.jpg"); // carga una imagen y la guarda con el nombre "estrella"
        this.load.image("pizza", "2.jpg");
        this.load.image("meme", "3.jpg");
        this.load.image("Fondo", "LOGO.jpg");

        // progreso de carga
        this.load.on("progress", (valor) => { // este evento se ejecuta mientras se van cargando los archivos

            let porcentaje = parseInt(valor * 100);

            texto.setText("Cargando " + porcentaje + "%"); 

            barra.width = 400 * valor; // hace que la barra crezca según el progreso

        });

    }

    create(){

        // esperar un poco antes de cambiar de escena
        this.time.delayedCall(1500, () => { // espera 1.5 segundos antes de cambiar

            this.scene.start("Inicio"); // cambia a la escena llamada "Inicio"

        });

    }

}