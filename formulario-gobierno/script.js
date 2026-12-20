// Obtenemos el formulario y el mensaje de confirmación.
var formulario = document.getElementById("formulario");
var zonaExito = document.getElementById("exito");

// Comprobamos que el nombre no esté vacío.
function validarNombre() {
    var nombre = document.getElementById("nombre").value.trim();
    return nombre !== "";
}

// Comprobamos que el primer apellido no esté vacío.
function validarPrimerApellido() {
    var apellido = document.getElementById("apellido1").value.trim();
    return apellido !== "";
}

// Comprobamos que la fecha tenga el formato dd/mm/aaaa y sea una fecha real.
function validarFormatoFecha() {
    var fecha = document.getElementById("fechaNacimiento").value.trim();
    var formato = /^([0-2][0-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4})$/;

    if (!formato.test(fecha)) {
        return false;
    }

    var partes = fecha.split("/");
    var dia = parseInt(partes[0]);
    var mes = parseInt(partes[1]) - 1;
    var anio = parseInt(partes[2]);
    var fechaReal = new Date(anio, mes, dia);

    return fechaReal.getFullYear() === anio &&
        fechaReal.getMonth() === mes &&
        fechaReal.getDate() === dia;
}

// Comprobamos que la persona tenga 18 años o más.
function validarMayorEdad() {
    if (!validarFormatoFecha()) {
        return false;
    }

    var partes = document.getElementById("fechaNacimiento").value.split("/");
    var dia = parseInt(partes[0]);
    var mes = parseInt(partes[1]) - 1;
    var anio = parseInt(partes[2]);

    var nacimiento = new Date(anio, mes, dia);
    var hoy = new Date();
    var edad = hoy.getFullYear() - nacimiento.getFullYear();

    if (hoy.getMonth() < nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth() && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }

    return edad >= 18;
}

// Comprobamos el formato y la letra de control del DNI o del NIE.
function validarDocumento() {
    var tipo = document.getElementById("tipoDocumento").value;
    var documento = document.getElementById("documento").value.toUpperCase().trim();
    var letras = "TRWAGMYFPDXBNJZSQVHLCKE";

    if (tipo === "DNI") {
        if (!/^\d{8}[A-Z]$/.test(documento)) {
            return false;
        }

        var numeroDNI = parseInt(documento.substring(0, 8));
        return letras.charAt(numeroDNI % 23) === documento.charAt(8);
    }

    if (!/^[XYZ]\d{7}[A-Z]$/.test(documento)) {
        return false;
    }

    var numeroNIE = documento.replace("X", "0").replace("Y", "1").replace("Z", "2");
    var numero = parseInt(numeroNIE.substring(0, 8));

    return letras.charAt(numero % 23) === documento.charAt(8);
}

// Comprobamos que el número de soporte esté informado.
function validarSoporte() {
    var soporte = document.getElementById("soporte").value.trim();
    return soporte !== "";
}

// Comprobamos longitud, número y símbolo de la contraseña.
function validarContrasena() {
    var contrasena = document.getElementById("contrasena").value;
    var tieneNumero = /[0-9]/.test(contrasena);
    var tieneSimbolo = /[!@#%^&_*]/.test(contrasena);

    return contrasena.length > 12 && tieneNumero && tieneSimbolo;
}

// Comprobamos que las dos contraseñas sean iguales.
function validarRepetirContrasena() {
    var contrasena = document.getElementById("contrasena").value;
    var repetir = document.getElementById("repetirContrasena").value;

    return repetir !== "" && contrasena === repetir;
}

// Comprobamos que el correo tenga un formato válido.
function validarEmail() {
    var email = document.getElementById("email").value.trim();
    var formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return formato.test(email);
}

// Comprobamos que los dos correos coincidan.
function validarRepetirEmail() {
    var email = document.getElementById("email").value.trim();
    var repetir = document.getElementById("repetirEmail").value.trim();

    return repetir !== "" && email === repetir;
}

// Comprobamos que el teléfono empiece por 6, 7, 8, 9 o + y tenga al menos 9 dígitos.
function validarTelefono() {
    var telefono = document.getElementById("telefono").value.trim();

    if (!/^(6|7|8|9|\+)/.test(telefono)) {
        return false;
    }

    var digitos = telefono.replace(/\D/g, "");
    return digitos.length >= 9;
}

// Comprobamos que las dos declaraciones estén marcadas.
function validarDeclaraciones() {
    var declaracion = document.getElementById("declaracion").checked;
    var consentimiento = document.getElementById("consentimiento").checked;

    return declaracion && consentimiento;
}

// Mostramos el mensaje debajo del campo que tiene el error.
function mostrarError(id, mensaje) {
    document.getElementById(id).textContent = mensaje;
}

// Borramos los mensajes anteriores antes de volver a validar.
function borrarErrores() {
    var mensajes = document.getElementsByClassName("error");

    for (var i = 0; i < mensajes.length; i++) {
        mensajes[i].textContent = "";
    }
}

// Esta funcion se ejecuta al pulsar el boton Enviar formulario.
function validarFormulario(evento) {
    // Evitamos que la pagina se recargue al enviar el formulario.
    evento.preventDefault();

    borrarErrores();
    zonaExito.style.display = "none";

    var formularioCorrecto = true;

    if (!validarNombre()) {
        mostrarError("errorNombre", "Debes rellenar el nombre.");
        formularioCorrecto = false;
    }

    if (!validarPrimerApellido()) {
        mostrarError("errorApellido1", "Debes rellenar el primer apellido.");
        formularioCorrecto = false;
    }

    if (!validarFormatoFecha()) {
        mostrarError("errorFecha", "Introduce una fecha válida con el formato dd/mm/aaaa.");
        formularioCorrecto = false;
    } else if (!validarMayorEdad()) {
        mostrarError("errorFecha", "Debes tener 18 años o más.");
        formularioCorrecto = false;
    }

    if (!validarDocumento()) {
        mostrarError("errorDocumento", "El número de DNI o NIE no es válido.");
        formularioCorrecto = false;
    }

    if (!validarSoporte()) {
        mostrarError("errorSoporte", "Debes rellenar el número de soporte / IDESP / IXESP.");
        formularioCorrecto = false;
    }

    if (!validarContrasena()) {
        mostrarError("errorContrasena", "Debe tener más de 12 caracteres, un número y un símbolo permitido (!@#%^&_*).");
        formularioCorrecto = false;
    }

    if (!validarRepetirContrasena()) {
        mostrarError("errorRepetirContrasena", "Las contraseñas no coinciden.");
        formularioCorrecto = false;
    }

    if (!validarEmail()) {
        mostrarError("errorEmail", "El correo electrónico no tiene un formato válido.");
        formularioCorrecto = false;
    }

    if (!validarRepetirEmail()) {
        mostrarError("errorRepetirEmail", "Los correos electrónicos no coinciden.");
        formularioCorrecto = false;
    }

    if (!validarTelefono()) {
        mostrarError("errorTelefono", "El teléfono debe empezar por 6, 7, 8, 9 o + y contener al menos 9 dígitos.");
        formularioCorrecto = false;
    }

    if (!validarDeclaraciones()) {
        mostrarError("errorDeclaraciones", "Debes aceptar las declaraciones y el consentimiento.");
        formularioCorrecto = false;
    }

    if (formularioCorrecto) {
        var confirmar = confirm("¿Estás seguro de que quieres enviar el formulario?");

        if (confirmar) {
            zonaExito.textContent = "Formulario enviado correctamente.";
            zonaExito.style.display = "block";
        }
    }

    // Devolvemos false para impedir el envio normal del formulario.
    return false;
}
