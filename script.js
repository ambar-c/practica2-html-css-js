const nombreInput = document.getElementById("nombre");
const mensaje = document.getElementById("mensaje");
const btnSaludar = document.getElementById("btnSaludar");
const btnColor = document.getElementById("btnColor");
const btnOcultar = document.getElementById("btnOcultar");
const contadorTexto = document.getElementById("contador");
const fechaHora = document.getElementById("fechaHora");

let contador = 0;
let colorActual = false;

function actualizarFechaHora() {
    const ahora = new Date();
    fechaHora.textContent = "Fecha y hora actual: " + ahora.toLocaleString();
}

actualizarFechaHora();
setInterval(actualizarFechaHora, 1000);

//boton saludar
btnSaludar.addEventListener("click", () => {
    const nombre = nombreInput.value.trim();

    if (nombre === "") {
        mensaje.textContent = "Por favor, escribe tu nombre";
    } else {
        const hora = new Date().getHours();
        let saludo;

        if (hora < 12) {
            saludo = "Buenos días";
        } else if (hora < 18) {
            saludo = "Buenas tardes";
        } else {
            saludo = "Buenas noches";
        }

        mensaje.textContent = `${saludo} ${nombre}, bienvenid@ a mi página`;
    }

    contador++;
    contadorTexto.textContent = contador;
});

//boton cmbiar color
btnColor.addEventListener("click", () => {
    if (colorActual) {
        document.body.style.backgroundColor = "#82d7f5";
    } else {
        document.body.style.backgroundColor = "#bdf3bed2";
    }

    colorActual = !colorActual;
});

//boton ocultar/mostrar
btnOcultar.addEventListener("click", () => {
    if (mensaje.style.display === "none") {
        mensaje.style.display = "block";
    } else {
        mensaje.style.display = "none";
    }
});