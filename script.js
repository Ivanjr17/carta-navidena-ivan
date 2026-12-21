/* ==========================================================================
   1. GENERADOR DE ESTRELLAS TITILANDO EN EL CIELO SUPERIOR
   ========================================================================== */
const sky = document.getElementById('skySection');

// Creamos 55 estrellas en posiciones y tiempos aleatorios
for (let i = 0; i < 55; i++) {
  const star = document.createElement('div');
  star.className = 'star-dot';
  
  const size = Math.random() * 3 + 1.5;
  star.style.width = size + 'px';
  star.style.height = size + 'px';
  star.style.top = Math.random() * 90 + '%';
  star.style.left = Math.random() * 100 + '%';
  
  // Duración aleatoria del parpadeo para un efecto natural
  star.style.setProperty('--dur', (Math.random() * 2.5 + 1.5) + 's');
  
  sky.appendChild(star);
}

/* ==========================================================================
   2. ANIMACIÓN DE NIEVE CONTINUA Y CONFIGURACIÓN DE LIENZOS (CANVAS)
   ========================================================================== */
const snowCanvas = document.getElementById('snowCanvas');
const sCtx = snowCanvas.getContext('2d');

const expCanvas = document.getElementById('explosionCanvas');
const eCtx = expCanvas.getContext('2d');

let snowflakes = [];

// Ajusta el tamaño de los lienzos al ancho y alto de la pantalla del usuario
function resizeCanvases() {
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
  expCanvas.width = window.innerWidth;
  expCanvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvases);
resizeCanvases();

// Inicializamos 95 copos de nieve con tamaño, velocidad y movimiento lateral propios
for (let i = 0; i < 95; i++) {
  snowflakes.push({
    x: Math.random() * snowCanvas.width,
    y: Math.random() * snowCanvas.height,
    r: Math.random() * 3.2 + 1.2,
    d: Math.random() * 1 + 0.5,
    drift: Math.random() * 0.6 - 0.3
  });
}

// Bucle de animación que dibuja y mueve cada copo de nieve
function drawSnow() {
  sCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
  sCtx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  sCtx.beginPath();

  for (let f of snowflakes) {
    sCtx.moveTo(f.x, f.y);
    sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
  }
  sCtx.fill();

  // Actualiza la posición de cada copo y lo reinicia arriba al llegar al fondo
  for (let f of snowflakes) {
    f.y += f.d;
    f.x += f.drift;
    if (f.y > snowCanvas.height) {
      f.y = -5;
      f.x = Math.random() * snowCanvas.width;
    }
  }
  requestAnimationFrame(drawSnow);
}
drawSnow();

/* ==========================================================================
   3. MENSAJES INTERACTIVOS DE LOS 7 REGALOS
   ========================================================================== */
const giftsData = [
  {
    title: "❤️ Regalo 1: Amor",
    color: "#e63946",
    msg: "Que el amor de tu familia y amigos sea siempre tu mayor abrigo en este nuevo año."
  },
  {
    title: "✨ Regalo 2: Prosperidad",
    color: "#d97706",
    msg: "Que en el 2027 nunca falte el trabajo digno, el pan en tu mesa y el éxito en tus proyectos."
  },
  {
    title: "🌿 Regalo 3: Salud",
    color: "#16a34a",
    msg: "Te deseo un año lleno de energía, bienestar físico y fortaleza para disfrutar cada instante."
  },
  {
    title: "🕊️ Regalo 4: Paz",
    color: "#0067c6",
    msg: "Que la calma y la armonía reinen en tu hogar, hoy y todos los días del año."
  },
  {
    title: "💎 Regalo 5: Sabiduría",
    color: "#475569",
    msg: "Que cada decisión que tomes te acerque a tus sueños y te deje grandes aprendizajes."
  },
  {
    title: "🙏 Regalo 6: Fe y Esperanza",
    color: "#7e22ce",
    msg: "Que la luz del nacimiento del Niño Jesús renueve tu esperanza y guíe siempre tus pasos."
  },
  {
    title: "🎉 Regalo 7: Alegría",
    color: "#ea580c",
    msg: "Que los motivos para sonreír se multipliquen y que cada día tenga un momento inolvidable."
  }
];

// Abre la ventana emergente correspondiente al regalo seleccionado (del 0 al 6)
function openGift(index) {
  const item = giftsData[index];
  const badge = document.getElementById('giftBadge');
  badge.textContent = item.title;
  badge.style.background = item.color;
  document.getElementById('giftText').textContent = item.msg;
  document.getElementById('giftModal').classList.add('active');
}

/* ==========================================================================
   4. SECUENCIA MÁGICA DE LA ESTRELLA (GIRO 360°, EXPLOSIÓN Y LÁPIZ)
   ========================================================================== */
let particles = [];
let typingTimer = null;

// Inicia la animación al tocar la estrella en la cima del árbol
function triggerStarMagic() {
  const mainStar = document.getElementById('mainStar');
  const rect = mainStar.getBoundingClientRect();

  // Creamos un clon visual en la posición exacta de la estrella original
  const clone = document.createElement('div');
  clone.className = 'flying-star-clone';
  clone.style.top = (rect.top + rect.height / 2) + 'px';
  clone.style.left = (rect.left + rect.width / 2) + 'px';
  clone.innerHTML = mainStar.innerHTML;
  document.body.appendChild(clone);

  // Atenuamos temporalmente la estrella del árbol mientras viaja el clon
  mainStar.style.opacity = '0.2';

  // Al terminar el giro 360° y acercamiento (1.25s), detonamos la explosión de colores
  setTimeout(() => {
    clone.remove();
    mainStar.style.opacity = '1';
    launchColorExplosion(window.innerWidth / 2, window.innerHeight / 2);

    // Tras el estallido, abrimos la tarjeta y comenzamos la escritura con lápiz
    setTimeout(() => {
      openStarMessageWithPencil();
    }, 450);
  }, 1250);
}

// Genera 110 chispas de colores desde el centro de la pantalla
function launchColorExplosion(cx, cy) {
  const colors = ['#ffd700', '#ff3b3b', '#0067c6', '#22c55e', '#f472b6', '#38bdf8', '#ffffff'];
  particles = [];

  for (let i = 0; i < 110; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 8 + 2;
    particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: Math.random() * 5 + 2.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    });
  }
  animateExplosion();
}

// Dibuja y dispersa las partículas de la explosión
function animateExplosion() {
  eCtx.clearRect(0, 0, expCanvas.width, expCanvas.height);
  let active = false;

  for (let p of particles) {
    if (p.alpha > 0.02) {
      active = true;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.12; // Efecto suave de gravedad
      p.alpha -= 0.018;

      eCtx.globalAlpha = Math.max(0, p.alpha);
      eCtx.fillStyle = p.color;
      eCtx.beginPath();
      eCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      eCtx.fill();
    }
  }
  eCtx.globalAlpha = 1;
  if (active) requestAnimationFrame(animateExplosion);
}

// Escribe la frase inspiradora letra por letra simulando un lápiz en movimiento
function openStarMessageWithPencil() {
  const fullText = "Mira siempre hacia arriba: los mejores deseos y los sueños más grandes apenas comienzan. ¡Feliz Navidad y próspero Año Nuevo!";
  const target = document.getElementById('typewriterText');
  const pencil = document.getElementById('pencilIcon');

  clearInterval(typingTimer);
  target.textContent = "";
  pencil.style.display = "inline-block";
  document.getElementById('starModal').classList.add('active');

  let i = 0;
  typingTimer = setInterval(() => {
    if (i < fullText.length) {
      target.textContent += fullText.charAt(i);
      i++;
    } else {
      clearInterval(typingTimer);
      pencil.style.display = "none"; // Oculta el lápiz al terminar de escribir
    }
  }, 48);
}

/* ==========================================================================
   5. CONTROL DE VENTANAS EMERGENTES (MODALES) Y SIGNIFICADOS
   ========================================================================== */
function openMeanings() {
  document.getElementById('meaningsModal').classList.add('active');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  if (id === 'starModal') clearInterval(typingTimer);
}

// Permite cerrar cualquier ventana tocando fuera de la tarjeta blanca
function closeModalOnBg(e, id) {
  if (e.target.id === id) closeModal(id);
}

/* ==========================================================================
   6. SINTETIZADOR DE MÚSICA NAVIDEÑA (NOCHE DE PAZ)
   ========================================================================== */
let audioCtx = null;
let isPlaying = false;
let melodyTimeout = null;

// Melodía de "Noche de Paz" expresada en [Frecuencia en Hz, Duración en segundos]
const silentNightNotes = [
  [392.00, 0.6], [440.00, 0.25], [392.00, 0.4], [329.63, 1.0],
  [392.00, 0.6], [440.00, 0.25], [392.00, 0.4], [329.63, 1.0],
  [587.33, 0.7], [587.33, 0.35], [493.88, 1.0],
  [523.25, 0.7], [523.25, 0.35], [392.00, 1.0],
  [440.00, 0.7], [440.00, 0.35], [523.25, 0.55], [493.88, 0.25], [440.00, 0.4],
  [392.00, 0.6], [440.00, 0.25], [392.00, 0.4], [329.63, 1.1]
];

// Reproduce las notas en bucle continuo mientras la música esté activa
function playMelodyLoop(noteIndex = 0) {
  if (!isPlaying) return;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  const [freq, dur] = silentNightNotes[noteIndex];
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine'; // Tono suave tipo campana/flauta dulce
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

  // Envolvente de volumen para evitar chasquidos entre notas
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.14, audioCtx.currentTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + dur);

  const nextIndex = (noteIndex + 1) % silentNightNotes.length;
  const pause = nextIndex === 0 ? 1200 : dur * 1000 + 80;
  melodyTimeout = setTimeout(() => playMelodyLoop(nextIndex), pause);
}

// Alterna entre activar y silenciar la música navideña
function toggleMusic() {
  const btnText = document.getElementById('musicText');
  const btnIcon = document.getElementById('musicIcon');

  if (!isPlaying) {
    isPlaying = true;
    btnText.textContent = "Silenciar";
    btnIcon.textContent = "🔊";
    playMelodyLoop(0);
  } else {
    isPlaying = false;
    clearTimeout(melodyTimeout);
    btnText.textContent = "Activar Música";
    btnIcon.textContent = "🔇";
  }
}

/* ==========================================================================
   7. VUELO DEL GUARDABARRANCO (DE LADO A LADO CON PARADAS ESTÁTICAS ALETEANDO)
   ========================================================================== */
const birdFlyer = document.getElementById('guardabarrancoFlyer');

function startGuardabarrancoFlight() {
  if (!birdFlyer) return;

  // Paso 1: Aparece por la izquierda y vuela hacia el lado derecho
  birdFlyer.style.transition = 'none';
  birdFlyer.style.left = '-130px';
  birdFlyer.style.transform = 'scaleX(1)'; // Mirando a la derecha

  setTimeout(() => {
    birdFlyer.style.transition = 'left 5s ease-in-out';
    birdFlyer.style.left = 'calc(100vw - 140px)';
  }, 100);

  // Paso 2: Al llegar al lado derecho (5.1s), se detiene y aletea estático por 3 segundos
  // Paso 3: A los 8.2s gira hacia la izquierda y vuela de regreso
  setTimeout(() => {
    birdFlyer.style.transform = 'scaleX(-1)'; // Voltea a mirar a la izquierda
    birdFlyer.style.transition = 'left 5s ease-in-out';
    birdFlyer.style.left = '25px';
  }, 8200);

  // Paso 4: Al llegar al lado izquierdo (13.2s), se detiene a aletear por 3 segundos
  // Paso 5: A los 16.4s repite el ciclo continuamente
  setTimeout(() => {
    startGuardabarrancoFlight();
  }, 16400);
}

// Inicia el vuelo del Guardabarranco 1 segundo después de abrir la tarjeta
setTimeout(startGuardabarrancoFlight, 1000);

/* ==========================================================================
   8. COREOGRAFÍA DE TU DUENDE (CORRE AL FRENTE, SALUDA Y SE ASOMA POR LOS LADOS)
   ========================================================================== */
const elfChar = document.getElementById('ivanElfChar');
const elfImg = document.querySelector('.ivan-elf-img');
const waveBadge = document.getElementById('elfWaveBadge');

function runElfChoreography() {
  if (!elfChar || !elfImg) return;

  // --- ESCENA A: Aparece muy pequeño al fondo y corre acercándose a la cámara ---
  elfChar.style.transition = 'none';
  elfChar.style.left = '50%';
  elfChar.style.bottom = '45px';
  elfChar.style.transform = 'translateX(-50%) scale(0.06)';
  elfChar.style.opacity = '1';
  elfImg.className = 'ivan-elf-img elf-running';
  waveBadge.classList.remove('show');

  // Se acerca corriendo hacia el frente de la pantalla (duración 2.6 segundos)
  setTimeout(() => {
    elfChar.style.transition = 'transform 2.6s cubic-bezier(0.25, 0.8, 0.25, 1), bottom 2.6s ease-out';
    elfChar.style.bottom = '15px';
    elfChar.style.transform = 'translateX(-50%) scale(1.05)';
  }, 100);

  // --- ESCENA B: Llega frente a la cámara, se detiene y saluda ---
  setTimeout(() => {
    elfImg.className = 'ivan-elf-img elf-waving';
    waveBadge.textContent = '👋 ¡Feliz Navidad!';
    waveBadge.classList.add('show');
  }, 2800);

  // --- ESCENA C: Sale corriendo hacia un lado ---
  setTimeout(() => {
    waveBadge.classList.remove('show');
    elfImg.className = 'ivan-elf-img elf-running';
    elfChar.style.transition = 'left 1.3s ease-in, opacity 1.3s ease-in';
    elfChar.style.left = '-25%';
    elfChar.style.opacity = '0';
  }, 5400);

  // --- ESCENA D: Se asoma por el borde izquierdo y saluda ---
  setTimeout(() => {
    elfChar.style.transition = 'none';
    elfChar.style.left = '-120px';
    elfChar.style.bottom = '25px';
    elfChar.style.transform = 'rotate(18deg) scale(0.95)';
    elfChar.style.opacity = '1';

    setTimeout(() => {
      elfChar.style.transition = 'left 0.8s ease-out';
      elfChar.style.left = '-15px';
      elfImg.className = 'ivan-elf-img elf-waving';
      waveBadge.textContent = '👋 ¡Hola!';
      waveBadge.classList.add('show');
    }, 80);
  }, 7200);

  // Se esconde del lado izquierdo
  setTimeout(() => {
    waveBadge.classList.remove('show');
    elfChar.style.transition = 'left 0.7s ease-in';
    elfChar.style.left = '-160px';
  }, 9800);

  // --- ESCENA E: Se asoma por el borde derecho y saluda nuevamente ---
  setTimeout(() => {
    elfChar.style.transition = 'none';
    elfChar.style.left = 'calc(100vw + 40px)';
    elfChar.style.transform = 'rotate(-18deg) scale(0.95)';

    setTimeout(() => {
      elfChar.style.transition = 'left 0.8s ease-out';
      elfChar.style.left = 'calc(100vw - 145px)';
      elfImg.className = 'ivan-elf-img elf-waving';
      waveBadge.textContent = '✨ ¡Felices Fiestas!';
      waveBadge.classList.add('show');
    }, 80);
  }, 11000);

  // Se retira del lado derecho y reinicia todo el ciclo continuamente
  setTimeout(() => {
    waveBadge.classList.remove('show');
    elfChar.style.transition = 'left 0.8s ease-in, opacity 0.8s ease-in';
    elfChar.style.left = 'calc(100vw + 80px)';
    elfChar.style.opacity = '0';
  }, 13600);

  setTimeout(() => {
    runElfChoreography();
  }, 15200);
}

// Inicia la aparición de tu duende 2.5 segundos después de abrir la tarjeta
setTimeout(runElfChoreography, 2500);
