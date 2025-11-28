let carta1 = null;
let carta2 = null;
let resultado1;
let resultado2;
let cartasdestapadas = 0;

let movimientos;
let aciertos = 0;
let temporizador;
let intervaloTiempo;

// Etiquetas HTML
const resultadoMovimientos = document.getElementById("movimientos");
const resultadoAcierto = document.getElementById("aciertos");
const resultadoTiempoRestante = document.getElementById("tiempoRestante");


const menuDificultad = document.getElementById("menu_dificultad");
const pantallaFinal = document.getElementById("pantalla_final");
const mensajeFinal = document.getElementById("mensaje_final");

function empezarJuego(dificultad) {   //Aquí definí cuantos mvimientos y cuanto tiempo tendría el jugador dependiendo la dificutlad que elija
    if (dificultad == "facil") {
        temporizador = 90;
        movimientos = 30;
    } 
    else if (dificultad == "normal") {
        temporizador = 60;
        movimientos = 15;
    }
    else if (dificultad == "dificil") {
        temporizador = 40;
        movimientos = 10;
    }

    resultadoMovimientos.innerHTML = `Movimientos: ${movimientos}`;
    resultadoTiempoRestante.innerHTML = `Tiempo: ${temporizador}`;

    menuDificultad.style.display = "none"; //A lo que medio busque, es para ocultar el menu de dificultad

    iniciarTiempo();
}

function iniciarTiempo() {
    intervaloTiempo = setInterval(() => {
        temporizador--;
        resultadoTiempoRestante.innerHTML = `Tiempo: ${temporizador}`;

        if (temporizador <= 0) {
            clearInterval(intervaloTiempo);
            finDelJuego("perdiste", "El tiempo se agotó");
        }
    }, 1000);
}

function finDelJuego(estado, mensaje) {
    clearInterval(intervaloTiempo);

    pantallaFinal.style.display = "flex"; //Este nos muestra la pantallla final del juego

    if (estado === "ganaste") {
        mensajeFinal.innerHTML = `
            <h2>¡FELICIDADES!</h2>
            <p>Aciertos: ${aciertos}</p>
            <p>La página se reiniciará en automatico...</p>
        `;
    } else {
        mensajeFinal.innerHTML = `
            <h2>¡PERDISTE!</h2>
            <p>${mensaje}</p>
            <p>Aciertos: ${aciertos}</p>
            <p>Reiniciando en automatico...</p>
        `;
    }

    setTimeout(() => {
        location.reload();
    }, 3000);
}

let numeros = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
numeros = numeros.sort(() => Math.random() - 0.5);

function destapar(id) {
    cartasdestapadas++;

    if (cartasdestapadas == 1) {
        carta1 = document.getElementById(id);
        resultado1 = numeros[id];
        carta1.innerHTML = resultado1;
        carta1.disabled = true;
    }
    else if (cartasdestapadas == 2) {
        carta2 = document.getElementById(id);
        resultado2 = numeros[id];
        carta2.innerHTML = resultado2;
        carta2.disabled = true;

        if (resultado1 == resultado2) {
            aciertos++;
            resultadoAcierto.innerHTML = `Aciertos: ${aciertos}`;
            cartasdestapadas = 0;

            if (aciertos == 8) {
                finDelJuego("ganaste", "");
            }

        } else {
            setTimeout(() => {
                carta1.innerHTML = "";
                carta2.innerHTML = "";
                carta1.disabled = false;
                carta2.disabled = false;
                cartasdestapadas = 0;
            }, 500);

            movimientos--;
            resultadoMovimientos.innerHTML = `Movimientos: ${movimientos}`;

            if (movimientos <= 0) {
                finDelJuego("perdiste", "Te quedaste sin movimientos");
            }
        }
    }
}