// ======================================
// CONTADOR DESDE EL 15 DE AGOSTO DE 2025
// ======================================

const fechaInicio = new Date("2025-08-15T00:00:00");

function actualizarContador() {

    const ahora = new Date();

    let diferencia = ahora - fechaInicio;

    if (diferencia < 0) {
        diferencia = 0;
    }

    const segundosTotales = Math.floor(diferencia / 1000);

    const dias = Math.floor(segundosTotales / 86400);

    const horas = Math.floor(
        (segundosTotales % 86400) / 3600
    );

    const minutos = Math.floor(
        (segundosTotales % 3600) / 60
    );

    const segundos =
        segundosTotales % 60;

    document.getElementById("dias").textContent = dias;

    document.getElementById("horas").textContent =
        horas.toString().padStart(2, "0");

    document.getElementById("minutos").textContent =
        minutos.toString().padStart(2, "0");

    document.getElementById("segundos").textContent =
        segundos.toString().padStart(2, "0");
}

setInterval(actualizarContador, 1000);

actualizarContador();


// ======================================
// BAJAR A NUESTRA HISTORIA
// ======================================

function bajar() {

    document.getElementById("historia").scrollIntoView({
        behavior: "smooth"
    });

}


// ======================================
// ABRIR CARTA
// ======================================

function abrirCarta() {

    const mensaje = document.getElementById("mensaje");

    mensaje.classList.toggle("activo");

}


// ======================================
// MÚSICA
// ======================================

function reproducirMusica() {

    const audio = document.getElementById("audio");

    const boton = document.getElementById("botonMusica");

    if (audio.paused) {

        audio.play();

        boton.textContent = "⏸ Pausar canción";

    } else {

        audio.pause();

        boton.textContent = "▶ Reproducir canción";

    }

}