let numeroSecreto = 0;
let intentos = 0;
let listaNumeros = [];
let numMaximo = 10;



function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML=texto;
}

function verificarIntento(){
    let numeroDelUsuario = parseInt(document.getElementById('valorUsuario').value);
  
    if(numeroDelUsuario === numeroSecreto){
        asignarTextoElemento('p', `¡Felicidades! ¡Has adivinado el número secreto en ${intentos} ${intentos ==1 ? 'intento' : 'intentos'}!`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(numeroDelUsuario < numeroSecreto){
            asignarTextoElemento('p', 'El número secreto es mayor. Intenta de nuevo.');
        }else{
            asignarTextoElemento('p', 'El número secreto es menor. Intenta de nuevo.');
        }
        intentos++;
    }
    limpiarInput();
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `El número está entre 1 y ${numMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    limpiarInput();
    condicionesIniciales();
    //document.getElementById('reiniciar').setAttribute('disabled', true);
    document.querySelector('#reiniciar').disabled = true;
}


function generarNumeroSecreto(){
   let numeroGenerado = Math.floor(Math.random() * numMaximo) + 1;
   console.log(numeroGenerado);
   console.log(listaNumeros);
   if(listaNumeros.length == numMaximo){
    asignarTextoElemento('p', '¡Has intentado todos los números!');
   }else{
        if(listaNumeros.includes(numeroGenerado)){
             return generarNumeroSecreto();
        }else{
            listaNumeros.push(numeroGenerado);
            return numeroGenerado;
   }

   }

}

function limpiarInput(){
    document.getElementById('valorUsuario').value = '';
}

condicionesIniciales();
