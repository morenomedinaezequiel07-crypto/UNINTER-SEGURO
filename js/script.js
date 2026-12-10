document.addEventListener("DOMContentLoaded", function () {

    const botonMenu = document.getElementById("menu-toggle");
    const navegacion = document.getElementById("navegacion");

    if (!botonMenu || !navegacion) {
        return;
    }

    // Abrir y cerrar el menú
    botonMenu.addEventListener("click", function () {

        navegacion.classList.toggle("mostrar");

        const menuAbierto = navegacion.classList.contains("mostrar");

        botonMenu.setAttribute("aria-expanded", menuAbierto);

        botonMenu.setAttribute(
            "aria-label",
            menuAbierto ? "Cerrar menú de navegación" : "Abrir menú de navegación"
        );

        botonMenu.innerHTML = menuAbierto ? "✕" : "☰";

    });

    // Cerrar el menú al seleccionar una opción
    navegacion.querySelectorAll("a").forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            navegacion.classList.remove("mostrar");

            botonMenu.setAttribute("aria-expanded", "false");

            botonMenu.setAttribute(
                "aria-label",
                "Abrir menú de navegación"
            );

            botonMenu.innerHTML = "☰";

        });

    });

    // Cerrar el menú al hacer clic fuera de él
    document.addEventListener("click", function (evento) {

        if (
            !navegacion.contains(evento.target) &&
            !botonMenu.contains(evento.target)
        ) {

            navegacion.classList.remove("mostrar");

            botonMenu.setAttribute("aria-expanded", "false");

            botonMenu.setAttribute(
                "aria-label",
                "Abrir menú de navegación"
            );

            botonMenu.innerHTML = "☰";

        }

    });

});
