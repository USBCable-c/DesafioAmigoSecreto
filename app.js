// Array para almacenar los nombres ingresados
let listaAmigos = [];

// Función para agregar un amigo
function agregarAmigo() {
    const input = document.getElementById("amigo"); 
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    const soloLetras = /^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]+$/;
    if (!soloLetras.test(nombre)) {
        alert("El nombre solo puede contener letras.");
        input.value = "";
        return;
    }

    listaAmigos.push(nombre);
    mostrarLista();
    input.value = "";
    //Agregado Console.log para muestra del array en consola
    console.log(listaAmigos)
}

// Función para mostrar la lista de amigos en la página
function mostrarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = "";

    for (let i = 0; i < listaAmigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = listaAmigos[i];
        ul.appendChild(li);
    }
}

// Función para sortear un amigo al azar
function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert("No hay nombres en la lista para sortear.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const amigoSorteado = listaAmigos[indiceAleatorio];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
