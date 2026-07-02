const botonSi = document.getElementById("Chi");
const botonNo = document.getElementById("Nio");

const pantalla1 = document.getElementById("pantalla1");
const pantalla2 = document.getElementById("pantalla2");

const frase = document.getElementById("frase");
const mensajefinal = document.getElementById("mensajefinal");

const corazones = document.getElementById("corazones");

const frases = [
    "Shegura ono?",
    "Shegurisima unu?",
    "Segurisisisisima? ;c",
    "añañe c;"
];
let intentos = 0;

botonNo.addEventListener("mouseover", moverBoton);
botonNo.addEventListener("click", moverBoton);

function moverBoton(){
    intentos++;
    frase.textContent = frases[intentos% frases.length];

    const ancho = window.innerWidth -180;
    const alto = window.innerHeight -120;

    const x = Math.random() * ancho;
    const y = Math.random() * alto;

    botonNo.style.position = "absolute";
    botonNo.style.left = x + "px";
    botonNo.style.top = y + "px";

    let tamaño = 1 + intentos * 0.05;

    if(tamaño>1.6){
        tamaño=1.6;
    }

    botonSi.style.transform = 'scale(${tamaño})';
}

botonSi.addEventListener("click", function(){

    pantalla1.style.opacity = "0";

    setTimeout(function(){

        pantalla1.style.display = "none";

        pantalla2.style.opacity = "1";
        pantalla2.style.pointerEvents = "auto";

        escribirmensaje();

        lluviaCorazones();

    },800);

});

const texto =
"Gracias por perdonarme, prometo ser un mejor gatito kawaii :c 💜";

let indice = 0;

function escribirmensaje(){

    mensajefinal.textContent="";

    indice = 0;

    let intervalo = setInterval(function(){

        mensajefinal.textContent += texto.charAt(indice);

        indice++;

        if(indice >= texto.length){

            clearInterval(intervalo);

        }

    },70);

}

function lluviaCorazones(){

    setInterval(function(){

        const corazon = document.createElement("div");

        corazon.className = "corazonFlotante";

        const emojis = ["💜","🤍","🩷","❤️"];

        corazon.innerHTML =
        emojis[Math.floor(Math.random()*emojis.length)];

        corazon.style.left =
        Math.random()*100 + "vw";

        corazon.style.animationDuration =
        (Math.random()*3+3)+"s";

        corazon.style.fontSize =
        (20+Math.random()*25)+"px";

        corazones.appendChild(corazon);

        setTimeout(function(){

            corazon.remove();

        },6000);

    },250);

}