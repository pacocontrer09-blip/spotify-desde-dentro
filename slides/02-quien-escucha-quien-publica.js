// 02 · Leonardo · DISEÑO WRAPPED
// Fondo: dos campos de anillos que nacen de cada foto (verde = quien escucha, lila = quien publica)
// y se cruzan en Spotify formando el moiré de Wrapped. Los anillos sólo viven en la franja central;
// título, textos y comparación quedan sobre fondo limpio para leerse bien.
import { splitChars, BEAT, EASE, DUR, maskIn, kick } from '../js/wr.js';
import { logo } from '../js/logos.js';
const L = [480, 500], R = [1440, 500], PR = 165; // centros de las fotos y radio (px)
const uv = ([x, y]) => [x / 1920, 1 - y / 1080];

export default {
  title: 'Qué obtiene quien escucha y quien publica',
  topic: 'Propuesta de valor',
  focus: [960, 500],
  speaker: 'Leonardo',
  time: '0:30',
  theme: 'ink',
  source: 'Manual pp. 4–5, 8, 11 · Fotos ilustrativas del manual',
  world: { accent: 'lime', accent2: 'lilac', rings: 1, center: uv(L), center2: uv(R), hole: (PR + 10) / 1080,
           density: 8.5, speed: 0.22, speed2: 0.34, warp: 0.4, fade: [3, 4], floor: 1, band: [1 - 700 / 1080, 1 - 300 / 1080], radius: 2.5 },
  html: `
    <div class="abs wr" style="left:128px;top:78px;width:1200px">
      <h2 class="wr-hero" data-hero style="font-size:68px;--w:100;letter-spacing:-0.03em">
        <span class="ln">Qué obtiene quien escucha</span>
        <span class="ln">y quien publica</span>
      </h2>
    </div>
    <div class="ytl" data-ytl>
      <div class="ytl-stop"><svg class="flag" viewBox="0 0 16 10" aria-label="Bandera de Suecia"><rect width="16" height="10" rx="1.4" fill="#006AA7"/><rect x="5" width="2" height="10" fill="#FECC02"/><rect y="4" width="16" height="2" fill="#FECC02"/></svg><b>2006</b><span>nace en Suecia</span></div>
      <div class="ytl-line"><i></i><em></em></div>
      <div class="ytl-stop"><span class="play" data-play><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><b>2008</b><span>se lanza</span></div>
    </div>

    <div class="wr-circle ph ph-l" data-photo style="left:${L[0] - PR}px;top:${L[1] - PR}px;width:${PR * 2}px;height:${PR * 2}px"><img src="assets/oyente_estudiando.jpg" alt="Persona que estudia con audífonos"></div>
    <div class="wr-circle ph ph-r" data-photo style="left:${R[0] - PR}px;top:${R[1] - PR}px;width:${PR * 2}px;height:${PR * 2}px"><img src="assets/artista_grabacion.jpg" alt="Artista que graba en un estudio"></div>
    <div class="hub" data-hub style="left:870px;top:410px">${logo('spotify', '#1ED760', 64)}<span>Spotify</span></div>

    <div class="side side-l" style="left:${L[0] - 330}px">
      <p class="side-h" data-in>Oyente</p>
      <p class="side-b" data-in>Encuentra música para estudiar y guarda la selección que le sirve.</p>
    </div>
    <div class="side side-r" style="left:${R[0] - 330}px">
      <p class="side-h" data-in>Artista</p>
      <p class="side-b" data-in>Publica su primer sencillo con una distribuidora y consulta cómo llegó a su audiencia.</p>
    </div>

    </div>`,
  notes: "Idea en una frase: Spotify le sirve a dos tipos de personas a la vez: a quien escucha y a quien hace música.\nExplicación sencilla: Es como un mercado: le sirve al que compra y al que vende, y gana si los dos están contentos.\nPalabras técnicas, en simple: Propuesta de valor = lo que una empresa te promete que vas a obtener si la usas. Connect = seguir escuchando en otro equipo compatible, por ejemplo pasar la música del celular a una bocina. Jam = una sesión en la que varias personas agregan canciones a la misma lista. Descubrimiento semanal = una lista que Spotify arma con música que te puede gustar.\n\nLO QUE SE DICE:\n«Spotify nació en Suecia en 2006 y se lanzó en 2008. Sirve para escuchar música, pódcasts y, en algunos países, audiolibros, gratis con anuncios o pagando Premium. Le sirve a dos personas a la vez. Si escuchas, buscas, armas tus listas, descubres música nueva y sigues escuchando en otro aparato. Si haces música, subes tu canción con ayuda de una distribuidora y ves cómo la están escuchando.»\n\nPARA LA RONDA DE PREGUNTAS:\nSpotify da acceso a música, pódcasts y, según el mercado, audiolibros; la ventaja del oyente y la de la artista se conectan por el mismo catálogo (manual pp. 4–5, 8, 11).",

  enter(el, { gsap, stage, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const ins = el.querySelectorAll('[data-in]');
    const photos = el.querySelectorAll('[data-photo]');
    const hub = el.querySelector('[data-hub]');
    if (!gsap || reduced) return;
    const w = stage.world;
    const tl = gsap.timeline({ delay });
    // Las ondas nacen de cada foto y se encuentran en Spotify
    tl.fromTo(w.uRadius, { value: 0 }, { value: 2.5, duration: 2.4, ease: 'expo.out' }, 0.1)
      .from(photos, { scale: 0.7, opacity: 0, duration: DUR.hero, ease: EASE.hero, stagger: 0.1 }, 0)
      .from(hub, { scale: 0.6, opacity: 0, duration: 0.8, ease: EASE.hero }, 0.6)
      .from(lines, { yPercent: 115, duration: 1.0, ease: 'expo.out', stagger: 0.09 }, 0)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: 'expo.out', stagger: 0.008 }, 0)
      .from(ins, { y: 34, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.07 }, 0.45)
      .fromTo(el.querySelector('.ytl-line i'), { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: EASE.move }, 0.5)
      .from(el.querySelectorAll('.ytl-stop'), { opacity: 0, y: 12, duration: 0.6, ease: EASE.in, stagger: 0.35 }, 0.4);
    const loops = [];
    tl.add(() => {
      loops.push(kick(gsap, hub, { amount: 0.06 }));
      // El punto viaja de 2006 a 2008 (dos años en cuatro tiempos) y al llegar «suena» el play
      const play = el.querySelector('[data-play]');
      loops.push(gsap.timeline({ repeat: -1, repeatDelay: BEAT * 2 })
        .fromTo(el.querySelector('.ytl-line em'), { left: '0%' }, { left: '100%', duration: BEAT * 4, ease: EASE.move })
        .to(play, { scale: 1.25, duration: 0.1, ease: 'power2.out' })
        .to(play, { scale: 1, duration: BEAT, ease: EASE.in }));
    }, 1.6);
    return () => { tl.kill(); loops.forEach(l => l.kill()); };
  },
};
