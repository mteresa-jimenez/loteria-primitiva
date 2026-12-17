function f_generarCombinacion() {
    let combinacion = [];

    do {
        const numero = Math.floor(Math.random() * 49) + 1; // Generamos numeros aleatorios del 0 al 48 y sumamos 1;
        let encontrado = false;  

        for(let i = 0; i < combinacion.length; i++){
            if(numero === combinacion[i]){
                encontrado = true;
            }
        }

        if(!encontrado){
            combinacion.push(numero);
        }
    } while(combinacion.length < 6);

    return combinacion.sort((a, b) => a - b); // Ordenamos la combinación de menor a mayor
}

// Función para pintar la combinación en el contenedor
function f_pintarCombinacion() { 
    const combinacion = f_generarCombinacion();

    const bolas = document.getElementById("bolas");
    bolas.innerHTML = "";

    const radios = document.querySelector(".radios");
    radios.classList.add("girar");
    setTimeout(function () { // Esperamos a que termine la animación para que aparezcan las bolas
        radios.classList.remove("girar");

        for(let i = 0; i < combinacion.length; i++){
            const bola = document.createElement("div");
            bola.classList.add("bola");
            bola.textContent = combinacion[i];
            bolas.appendChild(bola);
        }
    }, 2000); // 2s, tiempo que dura la animación "girar" en el CSS
}
