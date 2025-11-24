function cifradoCesar(texto, desplazamiento) {
    let resultado = "";

    for (let i = 0; i < texto.length; i++) {
        let caracter = texto[i];

        if (caracter.match(/[a-z]/i)) {
            let codigo = texto.charCodeAt(i);

            // Mayúsculas
            if (codigo >= 65 && codigo <= 90) {
                caracter = String.fromCharCode(((codigo - 65 + desplazamiento) % 26) + 65);
            }

            // Minúsculas
            else if (codigo >= 97 && codigo <= 122) {
                caracter = String.fromCharCode(((codigo - 97 + desplazamiento) % 26) + 97);
            }
        }

        resultado += caracter;
    }

    return resultado;
}

// Nuevo ejemplo
const textoOriginal = "El futuro es ahora";
const desplazamiento = 5;

const textoCifrado = cifradoCesar(textoOriginal, desplazamiento);

console.log("Texto original:", textoOriginal);
console.log("Texto cifrado: ", textoCifrado);
clearIn