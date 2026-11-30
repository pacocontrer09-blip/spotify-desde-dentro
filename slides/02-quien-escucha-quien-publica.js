// 02 · Leonardo · DISEÑO WRAPPED
// Dos lados: quien escucha y quien publica, unidos por Spotify. Bucle: la canción viaja hacia quien escucha
// (puntos tinta) y los datos de escucha regresan a quien la publicó (puntos hueso). Dos mitades: verde y lila.
import { splitChars } from '../js/wr.js';
import { logo } from '../js/logos.js';
const rings = `<svg class="photo-rings" viewBox="-200 -200 400 400">${[118, 138, 158, 178].map(r => `<circle r="${r}"/>`).join('')}</svg>`;

export default {
  title: '¿Qué cambia para quien escucha y para quien publica?',
  speaker: 'Leonardo',
  time: '0:55',
  theme: 'paper',
  source: 'Manual pp. 4–5, 8, 11 · Fotografías ilustrativas generadas para el manual',
  world: { accent: 'lilac', rings: 0 },
  html: `
    <div class="half half-l" data-half="l"></div>
    <div class="half half-r" data-half="r"></div>

    <div class="abs wr" style="left:128px;top:96px;width:1150px">
      <h2 class="wr-hero" data-hero style="font-size:66px;--w:100;letter-spacing:-0.03em">
        <span class="ln">¿Qué cambia para quien escucha</span>
        <span class="ln">y para quien publica?</span>
      </h2>
      <p class="lead" data-in style="margin-top:20px;font-size:28px;max-width:720px">Música, pódcasts y, en algunos países, audiolibros. Gratis con anuncios o pagando Premium.</p>
    </div>
    <div class="years" data-in style="right:128px;top:92px">
      <div><p class="yr" data-yr="2006">2006</p><p class="yr-k">nace en Suecia</p></div>
      <div><p class="yr" data-yr="2008">2008</p><p class="yr-k">se lanza</p></div>
    </div>

    <svg class="flow" data-flow viewBox="0 0 1920 1080">
      <path d="M 620 504 L 1300 504" />
    </svg>
    <p class="flow-k" data-in style="left:640px;top:450px">← la canción llega</p>
    <p class="flow-k" data-in style="left:1080px;top:530px;text-align:right;width:200px">ves cómo la escuchan →</p>
    <div class="hub" data-hub style="left:870px;top:414px">${logo('spotify', '#1ED760', 64)}<span>Spotify</span></div>

    <div class="side" style="left:240px">
      <div class="side-photo" data-photo>${rings}<div class="wr-circle"><img src="assets/oyente_estudiando.jpg" alt="Persona que estudia con audífonos"></div></div>
      <p class="side-h" data-in>Si escuchas</p>
      <p class="side-b" data-in>Buscas, armas tus listas, descubres música nueva y sigues en otro aparato.</p>
    </div>
    <div class="side" style="left:1200px">
      <div class="side-photo" data-photo>${rings}<div class="wr-circle"><img src="assets/artista_grabacion.jpg" alt="Artista que graba en un estudio"></div></div>
      <p class="side-h" data-in>Si haces música</p>
      <p class="side-b" data-in>Subes tu canción con una distribuidora y ves cómo la están escuchando.</p>
    </div>

    <div class="versus" data-band>
      <p class="vs-q" data-vs>¿Por qué Spotify y no otra app?</p>
      <div class="vs" data-vs>${logo('applemusic', '#FA243C')}<p><b>Apple Music</b>calidad de audio</p></div>
      <div class="vs" data-vs>${logo('youtubemusic', '#FF0000')}<p><b>YouTube Music</b>video</p></div>
      <div class="vs" data-vs>${logo('amazonmusic', '#25D1DA')}<p><b>Amazon Music</b>audio HD</p></div>
      <div class="vs vs-us" data-vs>${logo('spotify', '#1ED760')}<p><b>Spotify junta tres</b>Te ayuda a descubrir. Connect pasa la música del celular a una bocina. Jam arma una lista en grupo.</p></div>
    </div>`,
  notes: "Idea en una frase: Spotify le sirve a dos tipos de personas a la vez: a quien escucha y a quien hace música.\nExplicación sencilla: Es como un mercado: le sirve al que compra y al que vende, y gana si los dos están contentos.\nPalabras técnicas, en simple: Propuesta de valor = lo que una empresa te promete que vas a obtener si la usas. Connect = seguir escuchando en otro equipo compatible, por ejemplo pasar la música del celular a una bocina. Jam = una sesión en la que varias personas agregan canciones a la misma lista. Descubrimiento semanal = una lista que Spotify arma con música que te puede gustar.\n\nLO QUE SE DICE:\n«Spotify nació en Suecia en 2006 y se lanzó en 2008. Sirve para escuchar música, pódcasts y, en algunos países, audiolibros, gratis con anuncios o pagando Premium. Le sirve a dos personas a la vez. Si escuchas, buscas, armas tus listas, descubres música nueva y sigues escuchando en otro aparato. Si haces música, subes tu canción con ayuda de una distribuidora y ves cómo la están escuchando. ¿Por qué Spotify y no Apple Music, YouTube Music o Amazon Music? Cada uno destaca en algo: calidad de audio, video o audio HD. Spotify combina tres cosas: te ayuda a descubrir música, te deja pasarla del celular a una bocina con Connect y armarla en grupo con Jam.»\n\nPARA LA RONDA DE PREGUNTAS:\nLa comparación es por necesidades de uso, no un ranking; las funciones cambian por país, aparato y plan (manual p. 4).",

  enter(el, { gsap, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const ins = el.querySelectorAll('[data-in]');
    const photos = el.querySelectorAll('[data-photo]');
    const hub = el.querySelector('[data-hub]');
    const halves = el.querySelectorAll('[data-half]');
    const band = el.querySelector('[data-band]');
    const vs = el.querySelectorAll('[data-vs]');
    const svg = el.querySelector('[data-flow]');
    const path = svg.querySelector('path');
    // Puntos que viajan por la línea: lila hacia quien escucha, tinta hacia quien publica
    const NS = 'http://www.w3.org/2000/svg', dots = [];
    for (let k = 0; k < 10; k++) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', k % 2 ? 7 : 10); c.setAttribute('cy', k % 2 ? 516 : 492); c.setAttribute('cx', 0);
      c.setAttribute('class', k % 2 ? 'dot-data' : 'dot-song');
      svg.appendChild(c); dots.push(c);
    }
    const songs = dots.filter((_, k) => !(k % 2)), datas = dots.filter((_, k) => k % 2);
    if (!gsap || reduced) {
      songs.forEach((d, k) => d.setAttribute('transform', `translate(${1260 - k * 140} 0)`));
      datas.forEach((d, k) => d.setAttribute('transform', `translate(${660 + k * 140} 0)`));
      return;
    }
    const tl = gsap.timeline({ delay });
    // Las dos mitades se abren desde la costura: el catálogo se parte en dos lados
    tl.from(halves, { scaleX: 0, duration: 1.1, ease: 'expo.inOut' }, 0)
      .from(band, { yPercent: 100, duration: 0.9, ease: 'expo.out' }, 0.7)
      .from(vs, { y: 30, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: 0.08 }, 0.9)
      .from(lines, { yPercent: 115, duration: 1.0, ease: 'expo.out', stagger: 0.09 }, 0)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: 'expo.out', stagger: 0.008 }, 0)
      .from(photos, { scale: 0, duration: 1.0, ease: 'back.out(1.5)', stagger: 0.12 }, 0.2)
      .from(path, { scaleX: 0, transformOrigin: '50% 50%', duration: 1.0, ease: 'expo.inOut' }, 0.45)
      .from(hub, { scale: 0, rotation: -30, duration: 0.8, ease: 'back.out(1.8)' }, 0.6)
      .from(ins, { y: 34, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06 }, 0.5)
      .from(el.querySelectorAll('[data-yr]'), { textContent: (k, t) => +t.dataset.yr - 30, snap: { textContent: 1 }, duration: 1.4, ease: 'expo.out' }, 0.4);

    const loops = [];
    tl.add(() => {
      loops.push(gsap.fromTo(songs, { x: 1280 }, { x: 640, duration: 3, ease: 'none', repeat: -1, stagger: { each: 0.6, repeat: -1 } }));
      loops.push(gsap.fromTo(datas, { x: 640 }, { x: 1280, duration: 3, ease: 'none', repeat: -1, stagger: { each: 0.6, repeat: -1 }, delay: 0.3 }));
      el.querySelectorAll('.photo-rings circle').forEach((c, k) => loops.push(gsap.to(c, { attr: { r: '+=14' }, opacity: 0.15, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: (k % 4) * 0.25 })));
      loops.push(gsap.to(photos, { y: -10, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 1.2 }));
      loops.push(gsap.to(hub, { scale: 1.06, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    }, 1.6);
    return () => { tl.kill(); loops.forEach(l => l.kill()); };
  },
};
