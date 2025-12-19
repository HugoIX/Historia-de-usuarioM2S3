// 1. Mensaje de bienvenida al cargar la pantalla
window.onload = function() {
    alert("¡Bienvenido a mi portafolio profesional!");
    console.log("El script se ha cargado correctamente.");
};

// 2. Cambiar el texto de un párrafo al hacer clic
const btnChange = document.getElementById('btn-change-text');
const textParagraph = document.getElementById('text-to-change');

btnChange.addEventListener('click', () => {
    textParagraph.innerText = "¡El texto ha sido modificado con éxito!";
    textParagraph.style.color = "#ad0d1bff";
    textParagraph.style.fontWeight = "bold";
});

// 3. Efecto dinámico (Mostrar/Ocultar contenido)
const btnToggle = document.getElementById('btn-toggle');
const extraContent = document.getElementById('extra-content');

btnToggle.addEventListener('click', () => {
    if (extraContent.style.display === "none") {
        extraContent.style.display = "block";
        btnToggle.innerText = "Ver menos";
    } else {
        extraContent.style.display = "none";
        btnToggle.innerText = "Ver más detalles";
    }
});