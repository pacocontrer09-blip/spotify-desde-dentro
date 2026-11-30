// 04 · Leonardo · DISEÑO WRAPPED (fondo hueso, acento rojo)
// Dos entradas y una salida de dinero, cada una explicada con su propio bucle:
//  · Premium: un calendario de 30 días; los días que no usas CADUCAN y se caen.
//  · Gratis: una barra de reproducción con un tramo de anuncio (ahí paga el anunciante).
//  · Monedas que viajan por los caminos: entran, pasan por Spotify y salen en regalías.
//  · Nuestra lectura: un ciclo catálogo → oyentes → ingresos → titulares → catálogo con un punto que gira.
import { splitChars, EASE, DUR, maskIn, kick } from '../js/wr.js';
import { logo } from '../js/logos.js';

const SP = [960, 520]; // centro del nodo Spotify
const PATHS = [
  'M 650 432 C 760 432, 760 520, 850 520',   // Premium → Spotify
  'M 650 696 C 760 696, 760 520, 850 520',   // Anuncios → Spotify
  'M 1070 520 C 1160 520, 1160 432, 1270 432', // Spotify → regalías
  'M 1070 520 C 1160 520, 1160 696, 1270 696', // Spotify → artistas
];
const days = Array.from({ length: 30 }, () => '<i></i>').join('');
const bars = [86, 58, 40, 26, 16].map(h => `<i style="--h:${h}%"></i>`).join('');

export default {
  title: '¿Quién paga, quién cobra y qué recibe?',
  speaker: 'Leonardo',
  time: '0:50',
  theme: 'paper',
  source: 'Manual pp. 4–5, 8–9 · Barras y calendario ilustrativos',
  world: { accent: 'red', rings: 0 },
  html: `
    <svg class="money-paths" data-paths viewBox="0 0 1920 1080">${PATHS.map((d, k) => `<path class="mp mp${k}" d="${d}"/>`).join('')}<g data-coins></g></svg>

    <div class="abs wr" style="left:128px;top:84px;width:1300px">
      <h2 class="wr-hero" data-hero style="font-size:74px;--w:100;letter-spacing:-0.03em">
        <span class="ln">¿Quién paga, quién cobra</span>
        <span class="ln">y qué recibe?</span>
      </h2>
    </div>
    <div class="m-legend" data-in><span><i style="background:#FFD84D"></i>Dinero que entra</span><span><i style="background:var(--red)"></i>Dinero que sale en regalías</span></div>
    <p class="m-col" data-in style="left:128px;top:262px">Entran dos</p>
    <p class="m-col" data-in style="left:1270px;top:262px">Sale una</p>

    <div class="motif motif-dots fade-tr" style="right:0;top:0;width:900px;height:520px;color:rgba(35,35,35,0.11)"></div>
    <div class="m-card" data-card="l" style="left:128px;top:296px;width:522px;height:272px">
      <div class="m-head"><b>Premium</b><span>Pagas acceso por mes.</span></div>
      <div class="cal" data-cal>${days}</div>
      <p class="m-note"><b>Caducidad.</b> El día que no usas se pierde: no se guarda para después.</p>
    </div>
    <div class="m-card" data-card="l" style="left:128px;top:590px;width:522px;height:214px">
      <div class="m-head"><b>Publicidad</b><span>Escuchas gratis con anuncios.</span></div>
      <div class="adbar" data-adbar><span class="seg">canción</span><span class="seg ad">anuncio</span><span class="seg">canción</span><i class="head"></i></div>
      <p class="m-note">Los <b>anunciantes</b> pagan por ese espacio.</p>
    </div>

    <div class="m-hub" data-hub style="left:${SP[0] - 112}px;top:${SP[1] - 112}px">${logo('spotify', '#1ED760', 62)}<b>Spotify</b><span>reparte</span></div>

    <div class="m-card m-red" data-card="r" style="left:1270px;top:296px;width:522px;height:272px">
      <div class="m-head"><b>Regalías</b><span>Para los titulares de derechos.</span></div>
      <div class="bars" data-bars>${bars}</div>
      <p class="m-note">Según su participación en las reproducciones.</p>
    </div>
    <div class="m-card" data-card="r" style="left:1270px;top:590px;width:522px;height:214px">
      <div class="m-head"><b>Artistas</b><span>Reciben lo que diga su contrato.</span></div>
      <p class="m-note" style="margin-top:14px">El contrato con su sello o distribuidora decide cuánto les llega.</p>
    </div>

    <div class="cycle" data-cycle>
      <p class="cy-k">Nuestra lectura para un inversionista</p>
      <svg class="cy-track" viewBox="0 0 1664 120" preserveAspectRatio="none"><rect x="3" y="3" width="1658" height="114" rx="57"/><circle data-cydot r="11"/></svg>
      <div class="cy-steps">
        <p><b>El catálogo</b> atrae oyentes</p><span>→</span>
        <p><b>Los oyentes</b> generan ingresos</p><span>→</span>
        <p><b>Los titulares</b> hacen posible el catálogo</p><span>↺</span>
      </div>
    </div>`,
  notes: "Idea en una frase: El dinero entra por suscripciones y anuncios, y sale en regalías para los dueños de la música.\nExplicación sencilla: Es como una renta: pagas cada mes por usar algo que no es tuyo; si no lo usas ese mes, igual se te va.\nPalabras técnicas, en simple: Caducidad = lo que no usaste a tiempo no se guarda para después. Regalías = el pago a quien tiene los derechos de una canción.\n\nLO QUE SE DICE:\n«¿Cómo gana dinero? Hay dos entradas. Quien paga Premium compra acceso por mes, y si un mes no lo usa, ese mes se pierde: eso es la caducidad, otra característica de los servicios. Quien usa la versión gratis escucha con anuncios, y los anunciantes pagan por ese espacio. Y hay una salida: Spotify reparte regalías a los dueños de los derechos según su participación en las reproducciones, y los artistas reciben lo que diga su contrato. Nuestra lectura para un inversionista: el catálogo atrae oyentes, los oyentes generan ingresos y los dueños de la música hacen posible tener ese catálogo. Ahora, ¿cómo entra una canción nueva?»\n\nPARA LA RONDA DE PREGUNTAS:\nNo dar porcentajes de ingresos, márgenes ni rentabilidad: el manual no los calcula. Regalías de grabación: se distribuyen por participación en reproducciones elegibles; no hay una tarifa fija por reproducción (manual pp. 9, 16).",

  enter(el, { gsap, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const ins = el.querySelectorAll('[data-in]');
    const cardsL = el.querySelectorAll('[data-card="l"]'), cardsR = el.querySelectorAll('[data-card="r"]');
    const hub = el.querySelector('[data-hub]');
    const paths = [...el.querySelectorAll('.mp')];
    const coinsG = el.querySelector('[data-coins]');
    const cells = [...el.querySelectorAll('[data-cal] i')];
    const head = el.querySelector('.adbar .head');
    const barEls = el.querySelectorAll('[data-bars] i');
    const cycle = el.querySelector('[data-cycle]');
    const track = el.querySelector('.cy-track rect');
    const cydot = el.querySelector('[data-cydot]');
    // Días usados (fijos para que el ejemplo sea siempre el mismo): 22 de 30
    const unused = new Set([3, 8, 12, 13, 19, 24, 26, 29]);
    if (!gsap || reduced) {
      cells.forEach((c, k) => c.classList.add(unused.has(k) ? 'lost' : 'used'));
      return;
    }

    // Monedas: 4 por camino, viajan en bucle (las de salida, rojas)
    const NS = 'http://www.w3.org/2000/svg', coins = [];
    paths.forEach((p, pi) => {
      const len = p.getTotalLength();
      for (let k = 0; k < 4; k++) {
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('r', 11); c.setAttribute('class', pi < 2 ? 'coin coin-in' : 'coin coin-out'); c.style.opacity = 0;
        coinsG.appendChild(c); coins.push({ c, p, len, off: k / 4 + pi * 0.13 });
      }
    });
    const st = { t: 0, on: 0, cy: 0 };
    const cyLen = track.getTotalLength();
    const tick = (time, dt) => {
      st.t += dt / 1000;
      coins.forEach(o => {
        const u = (st.t * 0.32 + o.off) % 1;
        const pt = o.p.getPointAtLength(u * o.len);
        o.c.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        o.c.style.opacity = st.on * Math.min(1, u * 8, (1 - u) * 8);
      });
      const pt = track.getPointAtLength(((st.t * 0.09) % 1) * cyLen);
      cydot.setAttribute('cx', pt.x); cydot.setAttribute('cy', pt.y);
    };
    gsap.ticker.add(tick);

    paths.forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = `${l}`; p.style.strokeDashoffset = `${l}`; });
    const tl = gsap.timeline({ delay });
    tl.from(lines, { yPercent: 115, duration: 1.0, ease: 'expo.out', stagger: 0.09 }, 0)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: 'expo.out', stagger: 0.01 }, 0)
      .from(ins, { opacity: 0, duration: 0.4, stagger: 0.06 }, 0.5)
      .fromTo(cardsL, { clipPath: 'inset(0% 100% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 0.9, ease: EASE.move, stagger: 0.1, clearProps: 'clipPath' }, 0.25)
      .from(hub, { scale: 0.6, opacity: 0, duration: DUR.hero, ease: EASE.hero }, 0)
      .to(paths.slice(0, 2), { strokeDashoffset: 0, duration: 0.8, ease: 'expo.inOut' }, 0.6)
      .to(paths.slice(2), { strokeDashoffset: 0, duration: 0.8, ease: 'expo.inOut' }, 0.95)
      .fromTo(cardsR, { clipPath: 'inset(0% 0% 0% 100% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 0.9, ease: EASE.move, stagger: 0.1, clearProps: 'clipPath' }, 0.9)
      .from(barEls, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.8, ease: 'expo.out', stagger: 0.06 }, 1.2)
      .fromTo(cycle, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: EASE.move, clearProps: 'clipPath' }, 1.2)
      .to(st, { on: 1, duration: 0.6 }, 1.5);

    // Calendario: se usan 22 días; los 8 sin usar caducan y se caen; vuelve a empezar
    const cal = gsap.timeline({ repeat: -1, delay: delay + 1.2, repeatDelay: 0.6 });
    cal.add(() => cells.forEach(c => { c.className = ''; gsap.set(c, { y: 0, opacity: 1, rotation: 0 }); }))
       .add(() => {}, 0.2);
    cells.forEach((c, k) => cal.add(() => c.classList.add(unused.has(k) ? 'skip' : 'used'), 0.25 + k * 0.07));
    cal.add(() => cells.forEach((c, k) => unused.has(k) && c.classList.add('lost')), 2.6)
       .to(cells.filter((_, k) => unused.has(k)), { y: 26, rotation: () => gsap.utils.random(-40, 40), opacity: 0, duration: 0.7, ease: 'power2.in', stagger: 0.05 }, 3.1)
       .to({}, { duration: 1.2 });

    // Barra con anuncio: el cabezal recorre canción → anuncio → canción
    const ad = gsap.fromTo(head, { left: '0%' }, { left: '100%', duration: 4.2, ease: 'none', repeat: -1, delay: delay + 1 });
    // Barras de participación: respiran apenas
    const br = gsap.to(barEls, { scaleY: 0.86, transformOrigin: '50% 100%', duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.15, delay: delay + 2 });
    const hp = kick(gsap, hub, { amount: 0.05 });

    return () => { gsap.ticker.remove(tick); [tl, cal, ad, br, hp].forEach(t => t.kill()); };
  },
};
