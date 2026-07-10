const audio = new Audio("musica.mp3");

audio.loop = true;

// Recuperar tiempo guardado
const tiempoGuardado = localStorage.getItem("tiempoMusica");

if (tiempoGuardado) {
    audio.currentTime = parseFloat(tiempoGuardado);
}

// ¿Debe sonar?
let reproduciendo = localStorage.getItem("musica") === "si";

if (reproduciendo) {

    audio.play().catch(() => {
        console.log("El navegador bloqueó la reproducción.");
    });

}

// Crear botón flotante

const boton = document.createElement("button");

boton.innerHTML = reproduciendo ? "🔊" : "🎵";

boton.id = "botonMusica";

document.body.appendChild(boton);

// Botón

boton.onclick = function () {

    if (audio.paused) {

        audio.play();

        localStorage.setItem("musica", "si");

        boton.innerHTML = "🔊";

    } else {

        audio.pause();

        localStorage.setItem("musica", "no");

        boton.innerHTML = "🔇";

    }

};

// Cada segundo guardar la posición

setInterval(() => {

    if (!audio.paused) {

        localStorage.setItem("tiempoMusica", audio.currentTime);

    }

}, 1000);

// Antes de abandonar la página guardar el tiempo exacto

window.addEventListener("beforeunload", () => {

    localStorage.setItem("tiempoMusica", audio.currentTime);

});