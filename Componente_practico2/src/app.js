
// SIMULADOR DE CAJERO AUTOMATICO
// TECNICA DE PROGRAMACION



// 1. CREACION DE VECTORES

// Vector de clientes:
// [DNI, Nombre, Saldo, Password]

const clientes = [];


// Vector de movimientos:
// [DNI, Tipo, Descripcion, Monto, Fecha]

const movimientos = [];


// Variable que almacena la posicion del cliente conectado.
// -1 significa que no hay ningun cliente conectado.

let indiceCliente = -1;


// 2. VALIDAR DIGITOS NUMERICOS

// Esta funcion comprueba que todos los caracteres sean numeros.

function validarDigitos(dato) {

    for (let i = 0; i < dato.length; i++) {

        if (dato[i] < "0" || dato[i] > "9") {

            return false;

        }

    }

    return true;

}


// 3. ACTUALIZAR SALDO

// Actualiza el saldo en todas las pantallas del cajero.

function actualizarSaldo() {

    if (indiceCliente !== -1) {

        const saldoActual = clientes[indiceCliente][2];

        const espaciosSaldo = document.querySelectorAll(
            ".atm-balance span"
        );

        for (let i = 0; i < espaciosSaldo.length; i++) {

            espaciosSaldo[i].textContent =
                "$" + saldoActual.toFixed(2);

        }

    }

}


// 4. REGISTRAR MOVIMIENTOS

// Guarda cada movimiento realizado por el cliente.

function registrarMovimiento(tipo, descripcion, monto) {

    const fecha = new Date().toLocaleString();

    movimientos.push([
        clientes[indiceCliente][0],
        tipo,
        descripcion,
        monto,
        fecha
    ]);

}


// 5. MOSTRAR LOS ULTIMOS CINCO MOVIMIENTOS

function mostrarMovimientos() {

    const pantallaConsulta = document.querySelector(
        "#pantalla-consulta .atm-summary"
    );

    pantallaConsulta.textContent = "Últimos movimientos:";

    let contador = 0;

    // Empezamos desde el movimiento mas reciente.

    let i = movimientos.length - 1;

    while (i >= 0 && contador < 5) {

        if (
            movimientos[i][0] ===
            clientes[indiceCliente][0]
        ) {

            const detalle = document.createElement("p");

            detalle.textContent =
                "Tipo: " + movimientos[i][1] +
                " | Descripcion: " + movimientos[i][2] +
                " | Monto: $" + movimientos[i][3].toFixed(2) +
                " | Fecha: " + movimientos[i][4];

            pantallaConsulta.appendChild(detalle);

            contador++;

        }

        i--;

    }

    if (contador === 0) {

        const mensaje = document.createElement("p");

        mensaje.textContent =
            "No existen movimientos registrados.";

        pantallaConsulta.appendChild(mensaje);

    }

}


// 6. REGISTRO DE CLIENTES

const formularioRegistro = document.querySelector(
    "#pantalla-registro form"
);

const botonRegistro = formularioRegistro.querySelector("button");


botonRegistro.addEventListener("click", function(e) {

    const dni = document.getElementById("reg-dni").value.trim();

    const nombre = document.getElementById("reg-nombre").value.trim();

    const capitalTexto = document.getElementById("reg-capital").value;

    const password = document.getElementById("reg-pass").value;

    const capital = Number(capitalTexto);


    // Validar DNI.

    if (
        dni.length < 6 ||
        dni.length > 10 ||
        !validarDigitos(dni)
    ) {

        alert("El DNI debe tener entre 6 y 10 numeros.");

    }

    // Validar nombre.

    else if (nombre === "") {

        alert("Ingrese los nombres y apellidos.");

    }

    // Validar capital.

    else if (
        capitalTexto === "" ||
        isNaN(capital) ||
        capital < 0
    ) {

        alert("Ingrese un capital inicial valido.");

    }

    // Validar contraseña.

    else if (
        password.length !== 4 ||
        !validarDigitos(password)
    ) {

        alert("La contraseña debe tener exactamente 4 numeros.");

    }

    else {

        let dniDuplicado = false;

        // Buscar si el DNI ya existe.

        for (let i = 0; i < clientes.length; i++) {

            if (clientes[i][0] === dni) {

                dniDuplicado = true;

            }

        }

        if (dniDuplicado === true) {

            alert("Este DNI ya se encuentra registrado.");

        }

        else {

            // Agregar el cliente al vector.

            clientes.push([
                dni,
                nombre,
                capital,
                password
            ]);

            alert("Cliente registrado correctamente.");

            // Limpiar los campos.

            document.getElementById("reg-dni").value = "";

            document.getElementById("reg-nombre").value = "";

            document.getElementById("reg-capital").value = "";

            document.getElementById("reg-pass").value = "";

            // Volver al login.

            document.getElementById("login").checked = true;

        }

    }

});


// 7. INICIO DE SESION

const botonLogin = document.querySelector(
    "#pantalla-login label[for='bienvenida']"
);


botonLogin.addEventListener("click", function(e) {

    const dni = document.getElementById("dni-login").value.trim();

    const password = document.getElementById("pass-login").value;

    let encontrado = false;


    if (
        dni.length < 6 ||
        dni.length > 10 ||
        !validarDigitos(dni)
    ) {

        alert("Ingrese un DNI valido.");

        botonLogin.htmlFor = "login";

    }

    else if (
        password.length !== 4 ||
        !validarDigitos(password)
    ) {

        alert("La contraseña debe tener 4 numeros.");

        botonLogin.htmlFor = "login";

    }

    else {

        // Buscar al cliente en el vector.

        for (let i = 0; i < clientes.length; i++) {

            if (clientes[i][0] === dni) {

                if (clientes[i][3] === password) {

                    encontrado = true;

                    indiceCliente = i;

                }

            }

        }

        if (encontrado === true) {

            document.querySelector(
                "#pantalla-bienvenida h2"
            ).textContent =
                "Bienvenido " + clientes[indiceCliente][1];

            alert("Bienvenido " + clientes[indiceCliente][1]);

            actualizarSaldo();

            document.getElementById("dni-login").value = "";

            document.getElementById("pass-login").value = "";

            botonLogin.htmlFor = "bienvenida";

        }

        else {

            alert("DNI o contraseña incorrectos.");

            botonLogin.htmlFor = "login";

        }

    }

});

// 8. REALIZAR RETIROS

function realizarRetiro(monto) {

    if (indiceCliente === -1) {

        alert("Debe iniciar sesion primero.");

    }

    else if (isNaN(monto) || monto <= 0) {

        alert("El monto debe ser mayor que cero.");

    }

    else if (monto % 10 !== 0) {

        alert("El retiro debe ser multiplo de 10.");

    }

    else if (monto > clientes[indiceCliente][2]) {

        alert("No tiene saldo suficiente.");

    }

    else {

        // Descontar el dinero del saldo.

        clientes[indiceCliente][2] =
            clientes[indiceCliente][2] - monto;

        // Registrar el movimiento.

        registrarMovimiento(
            "Retiro",
            "Retiro de efectivo",
            monto
        );

        alert(
            "Retiro realizado correctamente.\n" +
            "Nuevo saldo: $" +
            clientes[indiceCliente][2].toFixed(2)
        );

        actualizarSaldo();

        mostrarMovimientos();

    }

}


// 9. REALIZAR DEPOSITOS

function realizarDeposito(monto) {

    if (indiceCliente === -1) {

        alert("Debe iniciar sesion primero.");

    }

    else if (isNaN(monto) || monto <= 0) {

        alert("El monto debe ser mayor que cero.");

    }

    else if (monto % 10 !== 0) {

        alert("El deposito debe ser multiplo de 10.");

    }

    else {

        // Sumar el dinero al saldo.

        clientes[indiceCliente][2] =
            clientes[indiceCliente][2] + monto;

        // Registrar el movimiento.

        registrarMovimiento(
            "Deposito",
            "Deposito de efectivo",
            monto
        );

        alert(
            "Deposito realizado correctamente.\n" +
            "Nuevo saldo: $" +
            clientes[indiceCliente][2].toFixed(2)
        );

        actualizarSaldo();

        mostrarMovimientos();

    }

}


// 10. MOSTRAR MONTO PERSONALIZADO DE RETIRO

function mostrarRetiroMonto(valor) {

    const campo = document.querySelector(
        ".retiro-monto-personalizado"
    );

    if (valor === "otros") {

        campo.style.display = "flex";

    }

    else {

        campo.style.display = "none";

        realizarRetiro(Number(valor));

    }

}


// 11. OCULTAR MONTO PERSONALIZADO DE RETIRO

function ocultarRetiroMonto() {

    document.querySelector(
        ".retiro-monto-personalizado"
    ).style.display = "none";

    document.getElementById("monto-retiro").value = "";

}


// 12. MOSTRAR MONTO PERSONALIZADO DE DEPOSITO

function mostrarDepositoMonto(valor) {

    const campo = document.querySelector(
        ".deposito-monto-personalizado"
    );

    if (valor === "otros") {

        campo.style.display = "flex";

    }

    else {

        campo.style.display = "none";

        realizarDeposito(Number(valor));

    }

}


// 13. OCULTAR MONTO PERSONALIZADO DE DEPOSITO

function ocultarDepositoMonto() {

    document.querySelector(
        ".deposito-monto-personalizado"
    ).style.display = "none";

    document.getElementById("monto-deposito").value = "";

}


// 14. RETIRO PERSONALIZADO

const botonRetirar = document.querySelector(
    ".retiro-monto-personalizado .atm-btn-retirar"
);


botonRetirar.addEventListener("click", function(e) {

    const montoTexto = document.getElementById("monto-retiro").value;

    const monto = Number(montoTexto);

    if (montoTexto === "") {

        alert("Ingrese un monto para retirar.");

    }

    else {

        const saldoAnterior = clientes[indiceCliente][2];

        realizarRetiro(monto);

        if (clientes[indiceCliente][2] !== saldoAnterior) {

            ocultarRetiroMonto();

        }

    }

});


// 15. DEPOSITO PERSONALIZADO

const botonDepositar = document.querySelector(
    ".deposito-monto-personalizado .atm-btn-retirar"
);


botonDepositar.addEventListener("click", function(e) {

    const montoTexto = document.getElementById("monto-deposito").value;

    const monto = Number(montoTexto);

    if (montoTexto === "") {

        alert("Ingrese un monto para depositar.");

    }

    else {

        const saldoAnterior = clientes[indiceCliente][2];

        realizarDeposito(monto);

        if (clientes[indiceCliente][2] !== saldoAnterior) {

            ocultarDepositoMonto();

        }

    }

});


// 16. DELEGACION DE EVENTOS PARA MONTOS PREDEFINIDOS

// Seleccionar todos los botones de montos.

const botonesMontos = document.querySelectorAll(
    ".atm-billete-btn"
);


// Quitar los eventos onclick originales del HTML.

for (let i = 0; i < botonesMontos.length; i++) {

    botonesMontos[i].removeAttribute("onclick");

}


// Agregar un unico evento al contenedor del cajero.

const contenedorATM = document.querySelector(".atm-container");


contenedorATM.addEventListener("click", function(e) {

    if (e.target.classList.contains("atm-billete-btn")) {

        const valorBoton = e.target.textContent.trim();

        const monto = valorBoton.replace("$", "");


        if (e.target.closest("#pantalla-retiro")) {

            mostrarRetiroMonto(monto);

        }

        else if (e.target.closest("#pantalla-deposito")) {

            mostrarDepositoMonto(monto);

        }

    }

});

// 17. PAGO DE SERVICIOS

const formularioPago = document.querySelector(
    "#pantalla-pago form"
);

const botonPago = formularioPago.querySelector("button");

// Cambiar el tipo de boton para manejarlo con JavaScript.

botonPago.type = "button";


botonPago.addEventListener("click", function(e) {

    const servicio = document.getElementById("servicio-pago").value.trim();

    const montoTexto = document.getElementById("monto-pago").value;

    const monto = Number(montoTexto);


    if (indiceCliente === -1) {

        alert("Debe iniciar sesion primero.");

    }

    else if (servicio === "") {

        alert("Ingrese el nombre del servicio.");

    }

    else if (
        montoTexto === "" ||
        isNaN(monto) ||
        monto <= 0
    ) {

        alert("Ingrese un monto valido.");

    }

    else if (monto > clientes[indiceCliente][2]) {

        alert("No tiene saldo suficiente.");

    }

    else {

        // Descontar el monto del saldo.

        clientes[indiceCliente][2] =
            clientes[indiceCliente][2] - monto;

        // Guardar el movimiento con el nombre del servicio.

        registrarMovimiento(
            "Pago",
            "Pago de " + servicio,
            monto
        );

        alert(
            "Pago realizado correctamente.\n" +
            "Servicio: " + servicio +
            "\nNuevo saldo: $" +
            clientes[indiceCliente][2].toFixed(2)
        );

        // Limpiar los campos.

        document.getElementById("servicio-pago").value = "";

        document.getElementById("monto-pago").value = "";

        actualizarSaldo();

        mostrarMovimientos();

    }

});


// 18. CONSULTAR SALDO Y MOVIMIENTOS

const botonConsulta = document.querySelector(
    'label[for="consulta"]'
);


botonConsulta.addEventListener("click", function(e) {

    if (indiceCliente !== -1) {

        actualizarSaldo();

        mostrarMovimientos();

    }

});


// 19. CREAR BOTON PARA CERRAR SESION

const botonSalir = document.createElement("button");

botonSalir.type = "button";

botonSalir.textContent = "Cerrar sesión";

botonSalir.className = "atm-back";

botonSalir.id = "btn-salir";


// Agregar el boton a la pantalla de mas opciones.

document.getElementById("pantalla-mas").appendChild(botonSalir);


// 20. CERRAR SESION

botonSalir.addEventListener("click", function(e) {

    // Eliminar la sesion activa.

    indiceCliente = -1;

    // Regresar a la pantalla de login.

    document.getElementById("login").checked = true;

    // Limpiar los campos del login.

    document.getElementById("dni-login").value = "";

    document.getElementById("pass-login").value = "";

    alert("Sesion cerrada correctamente.");

});



// FIN DEL SIMULADOR DE CAJERO AUTOMATICO
