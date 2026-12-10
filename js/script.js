
// =====================================
// MENÚ DE NAVEGACIÓN RESPONSIVE
// =====================================

const botonMenu = document.getElementById("menu-toggle");
const navegacion = document.getElementById("navegacion");

if (botonMenu && navegacion) {

    botonMenu.addEventListener("click", function () {

        const abierto = navegacion.classList.toggle("mostrar");

        botonMenu.setAttribute("aria-expanded", abierto);

    });

    const enlaces = navegacion.querySelectorAll("a");

    enlaces.forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            navegacion.classList.remove("mostrar");

            botonMenu.setAttribute("aria-expanded", "false");

        });

    });

}