// Arreglo de objetos (tipos de operaciones)
const tiposOperaciones = [
    { id: 1, nombre: "Suma" },
    { id: 2, nombre: "Resta" },
    { id: 3, nombre: "Multiplicación" },
    { id: 4, nombre: "División" },
    { id: 5, nombre: "Exponenciación" },
    { id: 6, nombre: "Módulo" }
];

// Objeto para guardar datos del usuario
let usuario = {
    nombre: "",
    historialOperaciones: [],
};

// Función para pedir el nombre del usuario
function obtenerNombreUsuario() {
    let nombreIngresado = prompt("Ingrese su nombre:");

    if (nombreIngresado === null || nombreIngresado.trim() === "") {
        alert("Nombre no válido. Se asignará 'Usuario'.");
        usuario.nombre = "Usuario";
    } else {
        usuario.nombre = nombreIngresado;
    }

    console.log("Bienvenido, " + usuario.nombre);
    alert("Hola, " + usuario.nombre + ". Bienvenido a la aplicación.");

    // Recorrer arreglo de objetos con forEach
    console.log("Operaciones disponibles:");
    tiposOperaciones.forEach(function(op) {
        console.log(op.id + ". " + op.nombre);
    });
}

// Funciones matemáticas
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

function multiplicar(a, b) {
    return a * b;
}

function dividir(a, b) {
    if (b === 0) {
        return null;
    }
    return a / b;
}

function potenciar(a, b) {
    return a ** b;
}

function modulo(a, b) {
    if (b === 0) {
        return null;
    }
    return a % b;
}

// Función para solicitar números con validación
function pedirNumero(mensaje) {
    let numero = parseFloat(prompt(mensaje));

    while (isNaN(numero)) {
        numero = parseFloat(prompt("Valor inválido. " + mensaje));
    }

    return numero;
}

// Función para filtrar operaciones del historial
function filtrarHistorial(palabra) {
    return usuario.historialOperaciones.filter(function(op) {
        return op.includes(palabra);
    });
}

// Función principal del menú
function mostrarMenu() {
    let opcion;

    do {
        opcion = prompt(
            "Menú de operaciones:\n" +
            "1. Sumar\n" +
            "2. Restar\n" +
            "3. Multiplicar\n" +
            "4. Dividir\n" +
            "5. Exponenciación\n" +
            "6. Módulo (resto)\n" +
            "7. Ver historial\n" +
            "8. Ver solo sumas (filtro)\n" +
            "9. Salir\n" +
            "Elige una opción:"
        );

        switch (opcion) {
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
                let num1 = pedirNumero("Ingrese el primer número: ");
                let num2 = pedirNumero("Ingrese el segundo número: ");
                let resultado;
                let operacionTexto = "";

                if (opcion === "1") {
                    resultado = sumar(num1, num2);
                    operacionTexto = num1 + " + " + num2 + " = " + resultado;

                } else if (opcion === "2") {
                    resultado = restar(num1, num2);
                    operacionTexto = num1 + " - " + num2 + " = " + resultado;

                } else if (opcion === "3") {
                    resultado = multiplicar(num1, num2);
                    operacionTexto = num1 + " * " + num2 + " = " + resultado;

                } else if (opcion === "4") {
                    resultado = dividir(num1, num2);

                    if (resultado === null) {
                        alert("No se puede dividir por cero.");
                        break;
                    }

                    operacionTexto = num1 + " / " + num2 + " = " + resultado;

                } else if (opcion === "5") {
                    resultado = potenciar(num1, num2);
                    operacionTexto = num1 + " ^ " + num2 + " = " + resultado;

                } else if (opcion === "6") {
                    resultado = modulo(num1, num2);

                    if (resultado === null) {
                        alert("No se puede calcular módulo con cero.");
                        break;
                    }

                    operacionTexto = num1 + " % " + num2 + " = " + resultado;
                }

                console.log("Resultado: ", resultado);
                alert("Resultado: " + resultado);

                // Guardar en historial (arreglo)
                usuario.historialOperaciones.push(operacionTexto);
                break;

            case "7":
                console.log("Historial de operaciones:");

                if (usuario.historialOperaciones.length === 0) {
                    console.log("No hay operaciones registradas.");
                    alert("No hay operaciones en el historial.");
                } else {
                    for (let i = 0; i < usuario.historialOperaciones.length; i++) {
                        console.log(usuario.historialOperaciones[i]);
                    }
                    alert("Revisa la consola para ver el historial.");
                }
                break;

            case "8":
                let soloSumas = filtrarHistorial("+");
                console.log("Operaciones de suma:");
                soloSumas.forEach(function(op) {
                    console.log(op);
                });
                alert("Revisa la consola para ver las sumas.");
                break;

            case "9":
                alert("Gracias por usar la aplicación.");
                console.log("Aplicación finalizada.");
                break;

            default:
                alert("Opción no valida.");
        }
    } while (opcion !== "9");
}

// Ejecución del programa
console.log("Iniciando aplicación...");
obtenerNombreUsuario();
mostrarMenu();
