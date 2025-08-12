let intentos = 0;
let numeroSecreto = 0;
let listaNumeroSorteados = [];
let numeroMaximo = 10; // Número máximo para el juego

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;  
    return;
}


function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
   // let numeroSecreto = generarNumeroSecreto(); // Genera un nuevo número secreto entre 1 y 10
    // console.log(numeroSecreto);
    
    
    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento('p', `acertaste el numero en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled'); // Habilita el botón de reinicio
    } else {
        if (numeroUsuario > numeroSecreto) {
        asignarTextoElemento('p', 'el numero secreto es menor');
        }else {
        asignarTextoElemento('p', 'el numero secreto es mayor');
    }
}
    limpiarCaja();    
    intentos++;
    return;
    
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
    
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Adivina el número');
    asignarTextoElemento('p', 'Elige un número entre 1 y 10');
    numeroSecreto = generarNumeroSecreto()  // Genera un nuevo número secreto entre 1 y 10
    intentos = 1; // Reinicia el contador de intentos
}


function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true'); // Deshabilita el botón de reinicio
    

}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1; // Genera un nuevo número secreto entre 1 y 10
    
    console.log(numeroGenerado);
    console.log(listaNumeroSorteados);
    if (listaNumeroSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se han sorteado todos los números. Reinicia el juego.');
        
    }else {  
        
        if(listaNumeroSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto(); // Si el número ya fue sorteado, genera otro
       }else {
        listaNumeroSorteados.push(numeroGenerado); // Agrega el número a la lista de números sorteados
        return numeroGenerado; // Retorna el número generado
        }
    }
}

condicionesIniciales();

