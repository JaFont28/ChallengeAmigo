// Array para almacenar los nombres de los amigos
let amigos = [];

/**
 * Agrega un amigo a la lista.
 * Valida que el campo no esté vacío y que el nombre no esté ya en la lista.
 * Actualiza la lista visible en la pantalla.
 */
function agregarAmigo() {
    // Obtener el nombre del amigo desde el input
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim();

    // Validar si el campo de texto está vacío
    if (nombreAmigo === '') {
        alert('Por favor, escribe un nombre válido.');
        return; // Detiene la ejecución de la función
    }

    // Validar que el nombre no esté ya en la lista
    if (amigos.includes(nombreAmigo)) {
        alert('Este nombre ya ha sido agregado. Por favor, introduce un nombre diferente.');
        inputAmigo.value = ''; // Limpia el campo de entrada
        return;
    }

    // Añadir el nombre al array
    amigos.push(nombreAmigo);

    // Actualizar la lista de amigos en la pantalla
    actualizarListaAmigos();

    // Limpiar el campo de entrada para el próximo nombre
    inputAmigo.value = '';
}

/**
 * Realiza el sorteo del amigo secreto.
 * Selecciona un nombre al azar de la lista y lo muestra en la pantalla.
 */
function sortearAmigo() {
    // Validar que haya suficientes amigos para el sorteo
    if (amigos.length < 2) {
        alert('Debes agregar al menos dos amigos para realizar el sorteo.');
        return; // Detiene la ejecución si no hay suficientes amigos
    }

    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];

    // Mostrar el resultado del sorteo en la pantalla
    const elementoResultado = document.getElementById('resultado');
    elementoResultado.textContent = `El amigo secreto es: ${amigoSecreto}`;
}

/**
 * Actualiza la visualización de la lista de amigos en el HTML.
 */
function actualizarListaAmigos() {
    const listaDeAmigos = document.getElementById('listaAmigos');
    // Muestra los nombres separados por coma
    listaDeAmigos.textContent = amigos.join(', ');
}