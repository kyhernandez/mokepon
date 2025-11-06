const sectionReiniciar = document.getElementById('reiniciar')
const sectionSeleccionarAtaque = document.getElementById('seleccionar-ataque')
const botonMascotaJugador = document.getElementById('boton-mascota');
const botonFuego = document.getElementById('boton-fuego')
const botonAgua = document.getElementById('boton-agua')
const botonTierra = document.getElementById('boton-tierra')
const botonReiniciar = document.getElementById('boton-reiniciar')
const sectionSeleccionarMascota = document.getElementById('seleccionar-mascota')
const inputHipodoge = document.getElementById('hipodoge')
const inputCapipepo = document.getElementById('capipepo')
const inputRatigueya = document.getElementById('ratigueya')
const spanMascotaJugador = document.getElementById('mascota-jugador')
const spanMascotaEnemigo = document.getElementById('mascota-enemigo')
const sectionMensajeResultado = document.getElementById('resultado-juego')
const ataquesDelJugador = document.getElementById('ataques-del-jugador')
const ataquesDelEnemigo = document.getElementById('ataques-del-enemigo')
const spanvidaJugador = document.getElementById('vidaJugador')
const spanvidaEnemigo = document.getElementById('vidaEnemigo')

let mokepones =[]
let ataqueJugador
let ataqueEnemigo
let resultado
let vidaJugador = 3
let vidaEnemigo = 3

class Mokepon{
    constructor(nombre, foto, vida){
        this.nombre = nombre
        this.foto = foto
        this.vida = vida 
        this.ataques = []
    } 
}

let hipodoge = new Mokepon('Hipodoge', './assets/pikachu.png',5)
let capipepo = new Mokepon('Capipepo', './assets/charizard.png',5)
let ratigueya = new Mokepon('Ratigueya', './assets/blastoise.png',5)

hipodoge.ataques.push(
    {nombre: '💧', id:'boton-agua'},
    {nombre: '💧', id:'boton-agua'},
    {nombre: '💧', id:'boton-agua'},
    {nombre: '🔥', id:'boton-fuego'},
    {nombre: '🌱', id:'boton-tierra'},
)

capipepo.ataques.push(
    {nombre: '🌱', id:'boton-tierra'},
    {nombre: '🌱', id:'boton-tierra'},
    {nombre: '🌱', id:'boton-tierra'},
    {nombre: '💧', id:'boton-agua'},
    {nombre: '🔥', id:'boton-fuego'},
)

ratigueya.ataques.push(
    {nombre: '🔥', id:'boton-fuego'},
    {nombre: '🔥', id:'boton-fuego'},
    {nombre: '🔥', id:'boton-fuego'},
    {nombre: '💧', id:'boton-agua'}, 
    {nombre: '🌱', id:'boton-tierra'},
    
)

mokepones.push(hipodoge,capipepo,ratigueya)

 
function iniciarJuego() {
    sectionSeleccionarAtaque.style.display = 'none'
    sectionReiniciar.style.display = 'none'
    botonMascotaJugador.addEventListener('click', seleccionarMascotaJugador);
    botonFuego.addEventListener('click', ataqueFuego)
    botonAgua.addEventListener('click', ataqueAgua)
    botonTierra.addEventListener('click', ataqueTierra)
    botonReiniciar.addEventListener('click', reiniciarJuego)
}

function seleccionarMascotaJugador() {
    sectionSeleccionarAtaque.style.display = 'flex'
    sectionSeleccionarMascota.style.display = 'none'
    if (inputHipodoge.checked) {
        spanMascotaJugador.innerHTML = 'Hipodoge'
    } else if (inputCapipepo.checked) {
        spanMascotaJugador.innerHTML = 'Capipepo'

    } else if (inputRatigueya.checked) {
        spanMascotaJugador.innerHTML = 'Ratigueya'
    } else {
        alert('Selecciona una mascota')
    }
    seleccionarMascotaEnemigo()
}

function ataqueFuego() {
    ataqueJugador = 'FUEGO'
    seleccionarAtaqueEnemigo()
}

function ataqueAgua() {
    ataqueJugador = 'AGUA'
    seleccionarAtaqueEnemigo()
}

function ataqueTierra() {
    ataqueJugador = 'TIERRA'
    seleccionarAtaqueEnemigo()
}

function seleccionarMascotaEnemigo() {
    let ataqueAleatorio = aleatorio(1, 3);
    if (ataqueAleatorio == 1) {
        spanMascotaEnemigo.innerHTML = 'Hipodoge'
    } else if (ataqueAleatorio == 2) {
        spanMascotaEnemigo.innerHTML = 'Capipepo'
    } else {
        spanMascotaEnemigo.innerHTML = 'Ratigueya'
    }
}

function seleccionarAtaqueEnemigo() {
    let ataqueAleatorioEnemigo = aleatorio(1, 3);
    if (ataqueAleatorioEnemigo == 1) {
        ataqueEnemigo = 'FUEGO'
    }
    else if (ataqueAleatorioEnemigo == 2) {
        ataqueEnemigo = 'AGUA'
    }
    else {
        ataqueEnemigo = 'TIERRA'
    }
    combate()
}

function combate() {
    if (ataqueJugador == ataqueEnemigo) {
        resultado = 'EMPATE'
    } else if (ataqueJugador == 'FUEGO' && ataqueEnemigo == 'TIERRA') {
        resultado = 'GANASTE'
        vidaEnemigo = vidaEnemigo - 1
    } else if (ataqueJugador == 'AGUA' && ataqueEnemigo == 'FUEGO') {
        resultado = 'GANASTE'
        vidaEnemigo = vidaEnemigo - 1
    } else if (ataqueJugador == 'TIERRA' && ataqueEnemigo == 'AGUA') {
        resultado = 'GANASTE'
        vidaEnemigo = vidaEnemigo - 1
    } else {
        resultado = 'PERDISTE'
        vidaJugador = vidaJugador - 1
    }
    vidasJugador()
    revisarVidas()
}

function revisarVidas() {
    if (vidaEnemigo == 0) {
        sectionMensajeResultado.innerHTML = 'FELICITACIONES!! GANASTE 🥳🎉'
        deshabilitarBotones()
    } else if (vidaJugador == 0) {
        sectionMensajeResultado.innerHTML = 'LO SIENTO, PERDISTE 🙁'
        deshabilitarBotones()
    } else {
        crearMensaje()
    }

}

function deshabilitarBotones() {
    botonFuego.disabled = true
    botonAgua.disabled = true
    botonTierra.disabled = true
    sectionReiniciar.style.display = 'block'
}

function crearMensaje() {

    let sectionMensajes = document.getElementById('resultado-juego')
    let nuevoAtaqueDelJugador = document.createElement('p')
    let nuevoAtaqueDelEnemigo = document.createElement('p')

    sectionMensajes.innerHTML = resultado
    nuevoAtaqueDelJugador.innerHTML = ataqueJugador
    nuevoAtaqueDelEnemigo.innerHTML = ataqueEnemigo

    ataquesDelJugador.appendChild(nuevoAtaqueDelJugador)
    ataquesDelEnemigo.appendChild(nuevoAtaqueDelEnemigo)

}

function vidasJugador() {
    spanvidaJugador.innerHTML = vidaJugador
    spanvidaEnemigo.innerHTML = vidaEnemigo
}

function reiniciarJuego() {
    location.reload()
}

function aleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

window.addEventListener('load', iniciarJuego)