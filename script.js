// ---------------- Variables a iniciar primero----------------
let nombre = prompt("Ingrese su nombre:");
let cantidadNotas = prompt("Ingrese cantidad de notas:");
const notas = [];  // array vacío donde guardaremos las notas. Esta como const xq no va a cambiar. Le voy a AGREGAR cosas con el push. Es para mas seguridad y que alguien no la reasigne en un futuro sin querer.

// ---------------- Funciones (declaro siempre arriba)----------------

// Ir pidiendo las notas al usuario. Hago que el i arranque en 1 xq si no me pide 4 notas (una de más)
function ingresarNotas() {
    for (let i = 1; i <= cantidadNotas; i++) {
        let nota = parseFloat(prompt("Ingrese la nota " + i + ": (número del 1 al 10)"));//parseFloat para que el string que ingerso se convierta a numero y asi poder hacer los calculos del promedio. El float conserva los decimales, el INT no.
        notas.push(nota);//agrego al array
    }
}

// Calcular el promedio
function calcularPromedio(arrayNotas) {
    let suma = 0;
    for (let nota of arrayNotas) {
        suma += nota;
    }
    return suma / arrayNotas.length;
}

// resultados
function resultado(promedio) {
    console.log("Alumno: " + nombre);
    console.log("Notas ingresadas: " + notas.join(", "));
    console.log("Promedio: " + promedio);

    if (promedio >= 6) {
        alert(nombre + " tu promedio es: " + promedio + ". Aprobaste");
    } else {
        alert(nombre + " tu promedio es: " + promedio+ ". No aprobaste");
    }
}

// Incio la primera funcion
ingresarNotas();
//creo una variable de promedio final para ejecutar la funcion de calcularpromedio y enviarle las notas con las que tiene que trabajar. Que son las que almacene en el array de notas
let promedioFinal = calcularPromedio(notas);
//ejecuto la funcion de resultado para mostrar todo,  asu vez le mando lo que almacene en la variable promedioFinal para que use esa información.
resultado(promedioFinal);
