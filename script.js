

const pantallas = document.querySelectorAll(".pantalla");

function mostrarPantalla(id) {
  pantallas.forEach(p => p.classList.remove("activa"));
  document.getElementById(id).classList.add("activa");
}



const frases = [
  "Kiara, si te soy sincero, me gustas mucho.",
  "Y aunque llevamos apenas unos días conociéndonos...",
  "hay algo en ti que me parece increíble.",
  "Eres maravillosa.",
  "Fabulosa.",
  "Interesante.",
  "Especial.",
  "Hermosa.",
  "Y podría seguir diciéndote cosas bonitas durante horas.",
  "No sé exactamente en qué momento empezaste a gustarme tanto.",
  "Pero sí sé que cada vez me gusta más hablar contigo.",
  "Quiero seguir conociéndote.",
  "Y por eso hice todo esto para ti."
];

let fraseActual = 0;
let temporizadorFrase;
let animandoFrase = false;

const frase = document.getElementById("frase");
const contador = document.getElementById("contador");
const continuar = document.getElementById("continuar");
const progreso = document.getElementById("progreso");

function mostrarFrase() {
  clearTimeout(temporizadorFrase);

  frase.className = "frase";
  frase.textContent = frases[fraseActual];
  contador.textContent = `${String(fraseActual + 1).padStart(2, "0")} / ${frases.length}`;

  void frase.offsetWidth;
  frase.classList.add("mostrar");

  progreso.style.transition = "none";
  progreso.style.width = "0%";
  void progreso.offsetWidth;
  progreso.style.transition = "width 6s linear";
  progreso.style.width = "100%";

  if (fraseActual === frases.length - 1) {
    continuar.classList.remove("oculto");
    temporizadorFrase = setTimeout(() => {
      mostrarPantalla("cosas");
      iniciarCosas();
    }, 6500);
  } else {
    continuar.classList.add("oculto");
    temporizadorFrase = setTimeout(siguienteFrase, 6200);
  }
}

function siguienteFrase() {
  if (animandoFrase) return;
  animandoFrase = true;
  clearTimeout(temporizadorFrase);

  frase.classList.remove("mostrar");
  frase.classList.add("salir");

  setTimeout(() => {
    if (fraseActual < frases.length - 1) {
      fraseActual++;
      animandoFrase = false;
      mostrarFrase();
    } else {
      mostrarPantalla("cosas");
      animandoFrase = false;
      iniciarCosas();
    }
  }, 650);
}

// ============================================================
// COSAS BONITAS
// ============================================================

const cosas = [
  "Tu forma de hablar<3",
  "La manera en que haces que una conversación normal se sienta especial💗",
  "Tu personalidad😭",
  "La forma en que consigues sacarme una sonrisa:)",
  "Lo interesante que eres👅",
  "Tu manera de ser tú misma sin intentar parecerte a nadie👀",
  "La forma en que poco a poco haces que quiera conocerte más🗣️",
  "Y, sinceramente... simplemente me gustas tú😳"
];

let cosaActual = 0;
let temporizadorCosa;
const tarjeta = document.getElementById("tarjeta");
const progresoCosa = document.getElementById("progresoCosa");

function mostrarCosa() {
  clearTimeout(temporizadorCosa);

  tarjeta.style.animation = "none";
  void tarjeta.offsetWidth;
  tarjeta.style.animation = "tarjeta .5s ease";
  tarjeta.textContent = cosas[cosaActual];

  progresoCosa.style.transition = "none";
  progresoCosa.style.width = "0%";
  void progresoCosa.offsetWidth;
  progresoCosa.style.transition = "width 5.2s linear";
  progresoCosa.style.width = "100%";

  temporizadorCosa = setTimeout(siguienteCosa, 5400);
}

function iniciarCosas() {
  cosaActual = 0;
  mostrarCosa();
}

function siguienteCosa() {
  clearTimeout(temporizadorCosa);
  cosaActual++;

  if (cosaActual >= cosas.length) {
    mostrarPantalla("fotos");
    iniciarLluviaFotos();
  } else {
    mostrarCosa();
  }
} 

document.getElementById("siguienteCosa").addEventListener("click", siguienteCosa);



const fotos = [
  "fotos/Foto1.jpeg",
  "fotos/foto2.jpeg",
  "fotos/foto3.jpeg",
  "fotos/foto4.jpeg",
  "fotos/foto5.jpeg",
  "fotos/foto6.jpeg",
  "fotos/foto7.jpeg",
  "fotos/foto8.jpeg"
];

let lluviaFotosActiva = false;
let intervalosFotos = [];

function iniciarLluviaFotos() {
  if (lluviaFotosActiva) return;
  lluviaFotosActiva = true;

  const contenedor = document.getElementById("lluviaFotos");

 
  const intervalo = setInterval(() => {
    if (!document.getElementById("fotos").classList.contains("activa")) {
      clearInterval(intervalo);
      return;
    }

    const img = document.createElement("img");
    img.className = "foto-lluvia";
    img.src = fotos[Math.floor(Math.random() * fotos.length)];

    
    img.style.left = `${Math.random() * 100}%`;
    img.style.animationDuration = `${5 + Math.random() * 4}s`;
    img.style.animationDelay = `${Math.random() * .4}s`;

    contenedor.appendChild(img);

    setTimeout(() => img.remove(), 10000);
  }, 420);

  intervalosFotos.push(intervalo);
}


let temporizadorFotos = null;

function iniciarTemporizadorFotos() {
  clearTimeout(temporizadorFotos);
  temporizadorFotos = setTimeout(() => {
    mostrarPantalla("declaracion");
  }, 12500);
}

document.getElementById("fotos").addEventListener("click", (e) => {
  if (e.target.id === "continuarFotos") {
    clearTimeout(temporizadorFotos);
    mostrarPantalla("declaracion");
  }
});

document.getElementById("continuarFotos").addEventListener("click", () => {
  clearTimeout(temporizadorFotos);
  mostrarPantalla("declaracion");
});

// Cada vez que entramos en fotos, además de la lluvia iniciamos el tiempo.
const observer = new MutationObserver(() => {
  const pantalla = document.getElementById("fotos");
  if (pantalla.classList.contains("activa")) {
    iniciarLluviaFotos();
    iniciarTemporizadorFotos();
  }
});

observer.observe(document.getElementById("fotos"), { attributes: true });


document.getElementById("mostrarPregunta").addEventListener("click", () => {
  mostrarPantalla("pregunta");
});



const botonNo = document.getElementById("no");
const mensajeNo = document.getElementById("mensajeNo");
const musicaNo = document.getElementById("musicaNo");

const mensajesNo = [
  "¿Segura? 😭",
  "Piénsalo otra vez...",
  "Kira...",
  "No creo que hayas querido tocar eso 😭",
  "Última oportunidad...",
  "Ese botón parece tener otros planes 😭"
];

let intentosNo = 0;

function moverBotonNo() {
  const contenedor = document.querySelector(".botones-finales");
  const ancho = contenedor.clientWidth;

  const maxX = Math.max(35, Math.min(170, ancho / 2 - 45));
  const x = (Math.random() * maxX * 2) - maxX;
  const y = (Math.random() * 80) - 40;

  botonNo.style.transform = `translate(${x}px, ${y}px)`;
  botonNo.style.transition = "transform .32s cubic-bezier(.2,.8,.2,1)";

  mensajeNo.textContent = mensajesNo[Math.min(intentosNo, mensajesNo.length - 1)];
  intentosNo++;
}

botonNo.addEventListener("mouseenter", moverBotonNo);

botonNo.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moverBotonNo();
});

botonNo.addEventListener("click", () => {
  musicaNo.currentTime = 0;
  musicaNo.play().catch(() => {});
  mensajeNo.textContent = "Bueno... al menos lo intentaste 😭";
  moverBotonNo();
});



const musicaSi = document.getElementById("musicaSi");

document.getElementById("si").addEventListener("click", () => {
  musicaNo.pause();
  musicaSi.currentTime = 0;
  musicaSi.play().catch(() => {});

  mostrarPantalla("final");
  iniciarFinal();
});


let finalIntervalo;

function iniciarFinal() {
  const final = document.getElementById("final");
  const lluvia = document.getElementById("lluviaFinal");

  lluvia.innerHTML = "";

  // Empieza rosado.
  final.classList.remove("azul");

  // El corazón y el fondo pasan a azul después de 3.8 segundos.
  setTimeout(() => {
    final.classList.add("azul");
  }, 3800);

  // Muchísimas palabras desde el principio.
  for (let i = 0; i < 85; i++) {
    crearILoveYou(lluvia, true);
  }

  clearInterval(finalIntervalo);

  // Y siguen apareciendo durante toda la pantalla final.
  finalIntervalo = setInterval(() => {
    for (let i = 0; i < 5; i++) {
      crearILoveYou(lluvia, false);
    }
  }, 220);
}

function crearILoveYou(contenedor, rapido) {
  const palabra = document.createElement("span");
  palabra.className = "palabra-amor";
  palabra.textContent = Math.random() > .15 ? "I LOVE YOU" : "♡";

  palabra.style.left = `${Math.random() * 100}%`;
  palabra.style.top = `${-80 - Math.random() * 100}px`;
  palabra.style.animationDuration = `${rapido ? 3 + Math.random() * 4 : 3.5 + Math.random() * 4}s`;
  palabra.style.animationDelay = `${Math.random() * 1.5}s`;
  palabra.style.fontSize = `${9 + Math.random() * 12}px`;
  palabra.style.opacity = `${.25 + Math.random() * .65}`;

  contenedor.appendChild(palabra);

  setTimeout(() => palabra.remove(), 9000);
}



document.getElementById("iniciar").addEventListener("click", () => {
  mostrarPantalla("historia");
  fraseActual = 0;
  animandoFrase = false;
  mostrarFrase();
});

// Tocar la frase también avanza.
frase.addEventListener("click", siguienteFrase);

// El botón CONTINUAR de historia.
continuar.addEventListener("click", siguienteFrase);
