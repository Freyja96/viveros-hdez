document.addEventListener("DOMContentLoaded", () => {

    // === VALIDACIÓN DE FORMULARIO (Estilo Bootstrap) ===
    const form = document.getElementById("contact-form");

    form.addEventListener("submit", (e) => {
        // Si los campos HTML5 nativos (required, minlength, type="email") fallan
        if (!form.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        } else {
            alert("¡Formulario enviado con éxito!");
        }

        // Añade la clase de Bootstrap para mostrar visualmente los errores (.is-invalid)
        form.classList.add("was-validated");
    }, false);

    //----------------- AUDIO ----------------------------------------------------------
    const audio = document.getElementById('miAudio'); // Buscamos el audio en el DOM
    const msg = document.getElementById('mensaje'); // Buscamos el párrafo de estado
    const ctx = document.getElementById('lienzo').getContext('2d'); // Pincel del canvas

    const btnMute = document.getElementById('btnMute');
    const iconoMute = document.getElementById('iconoMute');

    audio.addEventListener('play', () => { // Timbre: el usuario pulsa Play
        msg.textContent = 'Reproduciendo audio...';
        ctx.fillStyle = '#16a34a'; // Color verde
        ctx.fillRect(10, 10, 180, 20); // Dibujamos la barra
    });

    audio.addEventListener('pause', () => { // Timbre: el usuario pulsa Pausa
        msg.textContent = 'Audio en pausa.';
        ctx.clearRect(0, 0, 200, 40); // Borramos toda la pizarra
    });


    function actualizarEstadoBoton() {
        const estaSilenciado = audio.muted;
        btnMute.setAttribute('aria-pressed', String(estaSilenciado));
        btnMute.setAttribute('aria-label', estaSilenciado ? 'Activar sonido' : 'Silenciar audio');

        iconoMute.className = estaSilenciado ?
            'bi bi-volume-mute-fill' :
            'bi bi-volume-up-fill';
    }

    btnMute.addEventListener('click', () => {
        audio.muted = !audio.muted;

        if (!audio.muted && audio.paused) {
            audio.play().catch(() => { });
        }

        actualizarEstadoBoton();
    });

    actualizarEstadoBoton();
});