const MAYUS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
const MINUS = "abcdefghijklmnñopqrstuvwxyz";
const TILDES_MAYUS = "ÁÉÍÓÚÜ";
const TILDES_MINUS = "áéíóúü";
const GRUPOS = [MAYUS, MINUS, TILDES_MAYUS, TILDES_MINUS];

const CLAVE = 3;


function moverCaracter(caracter, k) {
    for (const alfabeto of GRUPOS) {
        const posicion = alfabeto.indexOf(caracter);
        if (posicion !== -1) {
            const n = alfabeto.length;
            const nueva = ((posicion + k) % n + n) % n;
            return alfabeto[nueva];
        }
    }
    return caracter;
}

function cesar(texto, k) {
    let resultado = "";
    for (const caracter of texto) {
        resultado += moverCaracter(caracter, k);
    }
    return resultado;
}

// para invertir 
function invertir(texto) {
    return Array.from(texto).reverse().join("");
}

// propio


function cifrar(texto) {
    const paso1 = cesar(texto, CLAVE); 
    const paso2 = invertir(paso1);     
    return paso2;
}

function descifrar(texto) {
    const paso1 = invertir(texto);      
    const paso2 = cesar(paso1, -CLAVE); 
    return paso2;
}
menu();
// menu mas 
async function menu() {
    let opcion = "";
    while (opcion !== "3") {
        opcion = prompt(
            "CIFRADOR DE ARCHIVOS\n\n" +
            "1. Cifre un archivo\n" +
            "2. Descifre un archivo\n" +
            "3. chau\n\n" +
            "Eliga una opción:"
        );
        if (opcion === null) {
            opcion = "3";
        }
        opcion = opcion.trim();

        if (opcion === "1") {
            console.log("Por favor, selecciona en la página el archivo .txt que quieres CIFRAR.");
            const archivo = await pedirArchivo();
            if (archivo !== null) {
                const resultado = cifrar(archivo.texto);
                if (descifrar(resultado) !== archivo.texto) {
                    alert("¡Cuidado! Al descifrar no se obtiene el texto original. Revisen su sistema.");
                } else {
                    const nombre = nombreSalida(archivo.nombre, "_cifrado");
                    descargar(resultado, nombre);
                    alert(" archivo cifrado descargado  como: " + nombre);
                }
            }
        } else if (opcion === "2") {
            console.log("Por favor, selecciona en la página el archivo .txt que quieres DESCIFRAR.");
            const archivo = await pedirArchivo();
            if (archivo !== null) {
                const resultado = descifrar(archivo.texto);
                const nombre = nombreSalida(archivo.nombre, "_descifrado");
                descargar(resultado, nombre);
                alert(" archivo descifrado descargado como: " + nombre);
            }
        } else if (opcion === "3") {
            alert("chau , recargue la pagina .");
        } else {
            alert("error manco. Escribe 1, 2 o 3.");
        }
    }
}
const selector = document.getElementById("archivo");

function pedirArchivo() {
    return new Promise(function (entregar) {
        selector.value = ""; // Limpia el selector para que siempre detecte el archivo
        
        selector.addEventListener("change", async function () {
            const archivo = selector.files[0];
            if (!archivo) {
                entregar(null);
                return;
            }
            if (!archivo.name.toLowerCase().endsWith(".txt")) {
                alert("El archivo debe ser de texto (.txt).");
                entregar(null);
                return;
            }
            const texto = await archivo.text();
            if (texto.length === 0) {
                alert("El archivo está vacío.");
                entregar(null);
                return;
            }
            entregar({ nombre: archivo.name, texto: texto });
        }, { once: true });
    });
}

function descargar(contenido, nombreArchivo) {
    const blob = new Blob([contenido], { type: "text/plain; charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = nombreArchivo;
    enlace.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}

function nombreSalida(nombreOriginal, sufijo) {
    const sinExtension = nombreOriginal.slice(0, -4); 
    return sinExtension + sufijo + ".txt";
}
console.log(cifrar("Programación en JavaScript"));
menu();