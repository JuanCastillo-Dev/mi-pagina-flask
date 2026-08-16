document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('boton-animar');
    const caja = document.getElementById('caja-magica');

    // Escucha el clic en el botón para activar la animación de la caja
    boton.addEventListener('click', () => {
        caja.classList.toggle('activada');
    });
});
