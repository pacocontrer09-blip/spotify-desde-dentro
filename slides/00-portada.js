// Portada · Leonardo · DISEÑO WRAPPED (prototipo del sistema)
// Fondo: anillos del mundo continuo (js/stage.js) con hueco donde va la foto: los anillos son su marco.
// Bucles: anillos que laten (shader), letras que se estiran como onda de sonido, garabato que se dibuja y se borra.
const NOTES = "LO QUE SE DICE:\n«Buenas tardes. Somos Daniela, Jesús Nicolas, Francisco y Leonardo. Hoy vamos a responder una pregunta que cualquier inversionista se haría: ¿qué tiene que funcionar para que alguien quiera volver a Spotify mañana?»\n\nPARA LA RONDA DE PREGUNTAS:\nLa pregunta sale de la introducción del manual (p. 3) y se responde en la diapositiva 15.";

// Parte una línea en letras para poder animar el ancho de cada una
const split = el => {
  const txt = el.textContent; el.textContent = '';
  const inner = document.createElement('span');
  [...txt].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c === ' ' ? ' ' : c; inner.appendChild(s); });
  el.appendChild(inner);
  return inner;
};

export default {
  title: 'Spotify por dentro',
  speaker: 'Leonardo',
  time: '0:15',
  theme: 'ink',
  source: 'ITESO · Otoño 2026 · Fotografía ilustrativa generada para el manual',
  world: { accent: 'lime', rings: 1, center: [0.7198, 0.5], density: 11, hole: 0.245, speed: 0.3, fade: [0.36, 0.78] },
  html: `
    <div class="wr-circle" data-photo style="left:1132px;top:290px;width:500px;height:500px">
      <img src="assets/portada_auriculares.jpg" alt="Persona con audífonos que escucha música con los ojos cerrados">
    </div>
    <div class="wr-bubble" data-bubble style="left:1520px;top:132px;width:300px;height:300px;font-size:33px">¿Qué tiene que funcionar para que vuelvas mañana?</div>

    <div class="abs col wr" style="left:128px;top:178px;width:1000px">
      <h1 class="wr-hero" data-hero style="font-size:200px;margin-top:0;--w:112">
        <span class="ln">Spotify</span>
        <span class="ln">por</span>
        <span class="ln">dentro</span>
      </h1>
      <svg class="scribble" data-scribble viewBox="0 0 620 60" style="left:-6px;top:506px;width:600px;height:60px">
        <path d="M6 38 C 90 18, 180 50, 262 30 S 420 12, 500 34 S 590 44, 612 22" stroke="#97CB10" stroke-width="9"/>
      </svg>
      <div class="wr-names" data-in style="margin-top:84px">
        <span>Daniela Olvera Campos</span><span>Jesús Nicolas Ureña Bonilla</span>
        <span>Francisco Contreras Martínez</span><span>Leonardo Figueroa Álvarez</span>
      </div>
      <p class="wr-sub" data-in style="margin-top:26px;font-size:24px">Ciencia de los Servicios, ITESO</p>
      <p class="wr-sub" data-in style="font-size:24px;opacity:.75">Profesor Sergio Aldaz García</p>
    </div>`,
  notes: NOTES,

  enter(el, { gsap, stage, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(split);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const photo = el.querySelector('[data-photo]');
    const bubble = el.querySelector('[data-bubble]');
    const path = el.querySelector('[data-scribble] path');
    const ins = el.querySelectorAll('[data-in]');
    if (!gsap || reduced) return;

    const len = path.getTotalLength();
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    const w = stage.world;
    const tl = gsap.timeline({ delay });
    // 1 · Zoom-máscara: los anillos se abren desde el centro de la foto
    tl.fromTo(w.uRadius, { value: 0 }, { value: 2.5, duration: 2.2, ease: 'expo.out' }, 0)
      .from(photo, { scale: 0.2, duration: 1.2, ease: 'expo.out' }, 0.05)
      .from(photo.querySelector('img'), { scale: 1.5, duration: 1.8, ease: 'expo.out' }, 0.05)
    // 2 · El título sube por su máscara y a la vez pasa de angosto a ancho (squash → stretch)
      .from(lines, { yPercent: 115, duration: 1.0, ease: 'expo.out', stagger: 0.09 }, 0.15)
      .fromTo(chars, { '--w': 62 }, { '--w': 112, duration: 1.3, ease: 'expo.out', stagger: 0.018 }, 0.15)
      .from(ins, { y: 40, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.08 }, 0.55)
      .from(bubble, { scale: 0, rotation: -40, duration: 0.9, ease: 'back.out(1.6)' }, 0.75)
      .to(path, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 1.0);

    // Bucles hipnóticos (empiezan cuando termina la entrada)
    const loops = [];
    tl.add(() => {
      // Las letras se estiran y encogen en ola, como una onda de sonido
      loops.push(gsap.to(chars, {
        '--w': 125, duration: 1.1, ease: 'sine.inOut',
        stagger: { each: 0.07, repeat: -1, yoyo: true },
      }));
      // El garabato se borra y se vuelve a dibujar
      loops.push(gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
        .to(path, { strokeDashoffset: -len, duration: 0.9, ease: 'power2.in' }, 2)
        .set(path, { strokeDashoffset: len })
        .to(path, { strokeDashoffset: 0, duration: 1.0, ease: 'power2.out' }, '+=0.25'));
      // La burbuja flota y gira apenas; la foto respira con el fondo
      loops.push(gsap.to(bubble, { y: -14, rotation: 6, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
      loops.push(gsap.to(photo, { scale: 1.025, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    }, 1.9);

    return () => { tl.kill(); loops.forEach(l => l.kill()); };
  },
};
