// Obtener los elementos del HTML
var titulo = document.getElementById("titulo");
var formulario = document.getElementById("formulario-grupo");
var nombreInput = document.getElementById("nombre-grupo");
var estiloInput = document.getElementById("estilo-grupo");
var mensaje = document.getElementById("mensaje");
var contador = document.getElementById("contador");
var listaGrupos = document.getElementById("lista-grupos");
var btnResaltar = document.getElementById("btn-resaltar");
var btnLimpiar = document.getElementById("btn-limpiar");

// Crear un grupo y añadirlo a la lista
function anadirGrupo(nombre, estilo) {
    var li = document.createElement("li");
    li.textContent = nombre + " (" + estilo + ")";
    listaGrupos.appendChild(li);
}

// Añadir los grupos iniciales
anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Rock");
anadirGrupo("Esne Beltza", "Folk");

// Actualizar el contador inicial
contador.textContent = "Total de grupos: " + listaGrupos.children.length;

// Añadir un grupo desde el formulario
formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    var nombre = nombreInput.value.trim();
    var estilo = estiloInput.value;

    if (nombre === "") {
        mensaje.textContent = "Debes escribir un nombre de grupo";
        mensaje.style.color = "red";
    } else {
        anadirGrupo(nombre, estilo);
        nombreInput.value = "";

        contador.textContent = "Total de grupos: " + listaGrupos.children.length;
        mensaje.textContent = "Grupo añadido correctamente";
        mensaje.style.color = "green";
    }
});

// Resaltar o quitar el resaltado del título
btnResaltar.addEventListener("click", function () {
    titulo.className = titulo.className === "destacado" ? "" : "destacado";
});

// Borrar todos los grupos de la lista
btnLimpiar.addEventListener("click", function () {
    listaGrupos.innerHTML = "";
    contador.textContent = "Total de grupos: 0";
    mensaje.textContent = "";
});
