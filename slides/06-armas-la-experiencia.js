// 07 (archivo 06) · Daniela · COCREACIÓN DE VALOR · una Jam en 3D (estructura de Leo)
// Escena: tres teléfonos en perspectiva sobre una pista de baile de op-art. Centro: el anfitrión con la cola
// de la Jam. Lados: dos invitados girados hacia él. Bucle: un invitado toca «+», la canción VUELA por el espacio
// 3D hasta la cola del anfitrión y entra; la cola avanza. Toda la escena se mece: la perspectiva cambia sola.
import { splitChars, BEAT, EASE } from '../js/wr.js';

const P = { host: '#FF6FB5', a: '#97CB10', b: '#A99BFF' };
const SONGS = ['Para bailar', 'La que todos cantan', 'Una tranquila', 'La favorita del grupo', 'Para subir el ánimo', 'La de siempre', 'Otra más'];
const F = (p) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg>`;
const plus = F('<path d="M12 4v16M4 12h16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>');
const cover = (k) => `<i class="jam-cov" style="--k:${k}"></i>`;
const row = (t, who, k) => `<li><span class="jam-cov-w">${cover(k)}</span><span class="jam-t"><b>${t}</b><em><i style="background:${P[who]}"></i>agregada por ${who === 'host' ? 'el anfitrión' : 'un invitado'}</em></span></li>`;
const status = '<div class="jam-status"><b>9:41</b><span></span></div>';
const guest = (who, k1, k2) => `
  <div class="jam-screen">${status}
    <div class="jam-gh"><span class="jam-pill"><i style="background:${P.host}"></i>Jam del anfitrión</span></div>
    <p class="jam-gtitle">Agregar a la Jam</p>
    <div class="jam-search">${F('<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>')}Buscar canciones</div>
    <ul class="jam-sugg">
      <li data-src="${who}"><span class="jam-cov-w">${cover(k1)}</span><span class="jam-t"><b data-sname="${who}">Para bailar</b><em>Sugerencia</em></span><button class="jam-plus" data-plus="${who}" style="--c:${P[who]}">${plus}</button></li>
      <li><span class="jam-cov-w">${cover(k2)}</span><span class="jam-t"><b>Una más lenta</b><em>Sugerencia</em></span><button class="jam-plus" style="--c:${P[who]}">${plus}</button></li>
    </ul>
    <p class="jam-me"><i style="background:${P[who]}"></i>Tú, invitado</p>
  </div>`;

export default {
  title: 'Una Jam cambia con lo que aporta cada persona',
  topic: 'Cocreación de valor',
  focus: [1370, 480],
  speaker: 'Daniela',
  time: '1:00',
  theme: 'ink',
  source: 'Manual pp. 5–7, 10 · Pantallas ilustrativas',
  world: { mode: 'floor', accent: 'paper', rings: 0.9, center: [0.72, 1 - 700 / 1080], speed: 0.6, fade: [0.32, 0.72], floor: 0 },
  html: `
    <div class="jam3d" data-3d>
      <div class="jam-rig" data-rig>
        <div class="jam-phone jam-gl" data-phone="a" style="--c:${P.a}">${guest('a', 1, 4)}</div>
        <div class="jam-phone jam-gr" data-phone="b" style="--c:${P.b}">${guest('b', 2, 5)}</div>
        <div class="jam-phone jam-host" data-phone="host">
          <div class="jam-screen">${status}
            <div class="jam-hh"><b>Jam</b><span class="jam-av"><i style="background:${P.host}"></i><i style="background:${P.a}"></i><i style="background:${P.b}"></i></span></div>
            <p class="jam-sub">3 personas escuchando juntas</p>
            <div class="jam-now"><span class="jam-cov-w big">${cover(0)}</span><span class="jam-t"><em>Escuchando ahora</em><b data-now>Primera de la noche</b><span class="jam-bar"><i data-prog></i></span></span></div>
            <p class="jam-next">A continuación</p>
            <ul class="jam-queue" data-queue>${row('La que todos cantan', 'host', 3)}${row('Una tranquila', 'a', 6)}</ul>
          </div>
        </div>
      </div>
    </div>
    <div class="jam-fly" data-fly></div>
    <p class="jam-tag" style="left:1370px;top:96px">Anfitrión</p>
    <p class="jam-tag" style="left:1010px;top:200px">Invitado</p>
    <p class="jam-tag" style="left:1740px;top:200px">Invitado</p>

    <div class="abs wr" style="left:128px;top:96px;width:700px">
      <h2 class="wr-hero" data-hero style="font-size:70px;--w:106;line-height:0.9">
        <span class="ln">Una Jam cambia</span>
        <span class="ln">con lo que aporta</span>
        <span class="ln">cada persona</span>
      </h2>
      <ol class="jam-steps" data-block>
        <li>Spotify habilita el catálogo y la cola.</li>
        <li>El anfitrión abre la sesión.</li>
        <li>Los invitados añaden canciones.</li>
      </ol>
      <p class="jam-res" data-block>El grupo escucha la selección que armó entre todos.</p>
      <p class="jam-big" data-block><b>Cocreación</b>El resultado se crea entre todos.</p>
      <ul class="jam-terms" data-block>
        <li><b>Participación:</b> tú participas para obtenerlo.</li>
        <li><b>Valor en uso:</b> aparece cuando lo usas, y lo decides tú.</li>
        <li><b>Heterogeneidad:</b> no se vive igual en una fiesta que estudiando.</li>
      </ul>
    </div>`,
  notes: "Idea en una frase: El valor no lo pone sólo Spotify: lo terminas de armar tú cuando eliges, guardas y compartes.\nExplicación sencilla: Es como una pizza en la que tú escoges los ingredientes: el restaurante pone el horno y la masa, pero la pizza que te gusta la armas tú.\nPalabras técnicas, en simple: Cocreación = crear valor entre la empresa y el usuario. Valor en uso = el valor aparece cuando lo usas, no antes. Lógica dominante del servicio = una forma de ver los negocios que dice que lo importante no es el producto sino el servicio y el valor que se forma al usarlo. Premisa = cada una de sus 11 ideas básicas.\n\nLO QUE SE DICE:\n«En una Jam varias personas escuchan juntas. Spotify pone el catálogo y la cola compartida; el anfitrión abre la sesión y cada invitado agrega canciones. La cola cambia con lo que aporta cada quien, y el grupo termina escuchando la selección que armó entre todos. Como tú participas para obtenerlo, el servicio es participativo. Y el valor no viene guardado en el producto: aparece cuando lo usas, y lo decides tú; eso es el valor en uso, la idea central de la lógica dominante del servicio. Todos aportan algo y el resultado se crea entre todos: eso es la cocreación, la tercera parte del marco. Además, la misma canción no se vive igual en una fiesta que estudiando: eso es la heterogeneidad.»\n\nPARA LA RONDA DE PREGUNTAS:\nPremisas que se ven aquí (Vargo y Lusch, 2016): FP6, varios actores crean valor juntos, incluido quien lo recibe; FP7, Spotify propone y el oyente decide; FP9, todos integran recursos; FP10, cada quien decide el valor que vive. En una playlist para estudiar pasa lo mismo de forma individual: el valor aparece si te ayuda a concentrarte. Las 11 premisas y los 5 axiomas están en el respaldo.",

  enter(el, { gsap, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const blocks = el.querySelectorAll('[data-block]');
    const rig = el.querySelector('[data-rig]');
    const phones = [...el.querySelectorAll('[data-phone]')];
    const queue = el.querySelector('[data-queue]');
    const now = el.querySelector('[data-now]');
    const prog = el.querySelector('[data-prog]');
    const fly = el.querySelector('[data-fly]');
    const tags = el.querySelectorAll('.jam-tag');
    if (!gsap || reduced) return;
    const toSlide = (node) => {
      const sr = el.getBoundingClientRect(), r = node.getBoundingClientRect(), k = 1920 / sr.width;
      return { x: (r.left - sr.left) * k, y: (r.top - sr.top) * k, w: r.width * k, h: r.height * k };
    };

    // Entrada: los teléfonos suben desde la pista y giran a su lugar; el título y el texto suben en bloque
    const tl = gsap.timeline({ delay });
    tl.fromTo(phones, { y: 260, opacity: 0, rotationX: 30 }, { y: 0, opacity: 1, rotationX: 0, duration: 1.1, ease: EASE.in, stagger: 0.08 }, 0)
      .from(lines, { yPercent: 110, duration: 0.9, ease: EASE.in }, 0.05)
      .fromTo(chars, { '--w': 70 }, { '--w': 106, duration: 1.1, ease: EASE.in }, 0.05)
      .fromTo(blocks, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: EASE.in, stagger: 0.06, clearProps: 'opacity,transform' }, 0.4)
      .fromTo(tags, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.9);

    // La cámara se mece: toda la escena gira despacio y la perspectiva cambia
    const sway = gsap.fromTo(rig, { rotationY: -9, rotationX: 4 }, { rotationY: 9, rotationX: 1, duration: BEAT * 16, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    const progress = gsap.fromTo(prog, { scaleX: 0 }, { scaleX: 1, duration: BEAT * 12, ease: 'none', repeat: -1 });

    let n = 0;
    const add = (who) => {
      const btn = el.querySelector(`[data-plus="${who}"]`), src = el.querySelector(`[data-src="${who}"] .jam-cov-w`);
      const name = SONGS[n % SONGS.length]; n++;
      el.querySelector(`[data-sname="${who}"]`).textContent = name;
      // 1) el invitado toca «+»
      gsap.timeline().to(btn, { scale: 0.86, duration: 0.08 }).to(btn, { scale: 1, duration: 0.3, ease: EASE.in });
      btn.classList.add('on'); gsap.delayedCall(0.6, () => btn.classList.remove('on'));
      // 2) la canción nueva (invisible) se agrega al final de la cola para saber a dónde vuela
      const li = document.createElement('li');
      li.innerHTML = `<span class="jam-cov-w">${cover(n % 7)}</span><span class="jam-t"><b>${name}</b><em><i style="background:${P[who]}"></i>agregada por un invitado</em></span>`;
      li.style.opacity = 0; queue.appendChild(li);
      const a = toSlide(src), b = toSlide(li.querySelector('.jam-cov-w'));
      // 3) la portada vuela por el espacio en arco y entra a la cola
      const tile = document.createElement('div');
      tile.className = 'jam-tile'; tile.innerHTML = cover(n % 7) + `<span>${name}</span>`; tile.style.setProperty('--c', P[who]);
      fly.appendChild(tile);
      const o = { u: 0 };
      gsap.to(o, { u: 1, duration: 1.0, ease: EASE.move, onUpdate: () => {
        const u = o.u, arc = Math.sin(Math.PI * u) * -170;
        const x = a.x + (b.x - a.x) * u, y = a.y + (b.y - a.y) * u + arc;
        const sc = (a.w + (b.w - a.w) * u) / 44;
        tile.style.transform = `translate(${x}px, ${y}px) scale(${sc.toFixed(3)}) rotate(${(Math.sin(Math.PI * u) * (who === 'a' ? 10 : -10)).toFixed(1)}deg)`;
      }, onComplete: () => { tile.remove(); gsap.fromTo(li, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.35, ease: EASE.in }); } });
      // 4) si la cola crece, avanza: la primera pasa a «Escuchando ahora»
      if (queue.children.length > 4) {
        const first = queue.children[0];
        gsap.to(first, { opacity: 0, y: -20, duration: 0.35, delay: 1.1, ease: 'power2.in', onComplete: () => {
          now.textContent = first.querySelector('b').textContent; first.remove(); progress.restart();
        } });
      }
    };
    const story = gsap.timeline({ repeat: -1, delay: delay + 1.8 });
    story.add(() => add('a'), 0).add(() => add('b'), BEAT * 5).to({}, { duration: BEAT * 10 });
    return () => { tl.kill(); sway.kill(); progress.kill(); story.kill(); };
  },
};
