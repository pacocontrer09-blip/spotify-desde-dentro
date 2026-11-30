// 08 · Daniela · COCREACIÓN Y PARTICIPACIÓN · kit Wrapped 2025 (fondo carbón, acento verde Spotify)
// Lectura: «Tu playlist» gigante sale por arriba → la frase del ciclo → el garabato del ciclo con sus cuatro
// paradas → tres medallones de anillos (como los de los artistas en Wrapped) con un dibujo de línea que se
// mueve: tu lista recibe la canción guardada, en Jam varias personas agregan a la misma cola, en Blend dos
// gustos se cruzan. Un solo bucle recorre todo en el orden en que habla la ponente. Texto de Leo exacto.
import { splitChars, BEAT, EASE, READ } from './wr.js';
import { slab, grain, scribble, slabIn, slabBreathe, drawIn } from './kit.js';

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const before = p => p.split(' · ')[0];
const after = p => p.includes(' · ') ? p.split(' · ').slice(1).join(' · ') : p;

const MX = [400, 960, 1520], MY = 655, R = 170;          // medallones
const STOPS = [['Buscar', 420], ['Encontrar', 960], ['Guardar', 1500], ['Volver', 1640]];
const CYCLE = 'M240 372 C 520 352, 760 388, 1000 368 S 1480 352, 1680 372 C 1790 384, 1790 452, 1680 452 C 1400 456, 760 440, 300 452 C 200 455, 180 392, 236 376';
const G = '#1ED760', P = '#EFF0EB', K = '#232323';
const ST = `fill="none" stroke="${K}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"`;

const rings = () => `<g data-rings>${[0, 1, 2].map(k => `<circle r="${120 + k * 18}" fill="none" stroke="${P}" stroke-width="8"/>`).join('')}</g><circle r="108" fill="${P}"/>`;
const ART = [
  // Tu playlist: hoja con renglones; entra uno nuevo y se palomea
  `<rect x="-50" y="-60" width="100" height="120" rx="8" ${ST}/>
   ${[-34, -12, 10].map((y, k) => `<rect x="-36" y="${y}" width="16" height="16" fill="${K}"/><path d="M-12 ${y + 8}h${[44, 36, 40][k]}" ${ST}/>`).join('')}
   <rect x="-36" y="32" width="16" height="16" fill="${G}"/><path data-newline d="M-12 40h30" ${ST} stroke="${G}"/>
   <g data-check transform="translate(34 40)"><circle r="17" fill="${G}"/><path d="M-8 1l5 5 10-11" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  // Jam: tres personas arriba; cada una suelta una canción a la misma cola
  `${[-38, 0, 38].map((x, k) => `<g transform="translate(${x} -50)"><g data-head><circle r="13" ${ST} ${k === 1 ? `style="fill:${G}"` : ''}/></g></g>`).join('')}
   <path d="M-56 -12h112" ${ST}/>
   ${[0, 1, 2].map(k => `<g data-q><rect x="-50" y="${6 + k * 20}" width="14" height="14" fill="${[K, G, K][k]}"/><path d="M-28 ${13 + k * 20}h${[70, 56, 76][k]}" ${ST}/></g>`).join('')}`,
  // Blend: dos gustos (círculos) que se acercan; su cruce se llena de verde
  `<defs><clipPath id="w8-a"><circle data-ca cx="-30" r="40"/></clipPath></defs>
   <circle data-cb2 cx="30" r="40" fill="${G}" clip-path="url(#w8-a)"/>
   <circle data-ca2 cx="-30" r="40" ${ST}/><circle data-cb cx="30" r="40" ${ST}/>`,
];

export default (E) => ({
  title: E.title, topic: E.topic, speaker: E.speaker, time: E.time, source: E.source,
  theme: 'ink',
  transition: 'iris', enterFrom: [1388, 540],
  focus: [MX[1], MY],
  world: { mode: 'rings', accent: 'ink2', rings: 0.45, center: [0.5, 0.2], density: 7, speed: 0.06, warp: 0.3, fade: [0.6, 1.3], floor: 0, base: 0.4 },
  html: `
    ${slab('Tu playlist', { color: G, size: 138, style: 'left:120px;top:56px', cls: 'w8-slab on-ink' })}
    <p class="w8-lead" data-mask>${esc(E.lead)}</p>
    ${scribble([CYCLE, 'M724 432 L700 446 L724 460'], { color: P, width: 3.5, cls: 'w8-cycle' })}
    ${STOPS.map(([n, x], k) => `<div class="w8-stop${k === 3 ? ' back' : ''}" data-stop style="left:${x}px"><i></i><b>${n}</b></div>`).join('')}
    <i class="w8-dot" data-dot></i>
    <i class="w8-song" data-song></i>
    ${scribble([`M${STOPS[2][1]} 400 C ${STOPS[2][1] - 300} 520, ${MX[0] + 420} 470, ${MX[0] + 130} ${MY - 110}`], { color: G, width: 3, cls: 'w8-throw' })}
    ${MX.map((x, k) => `<svg class="w8-med" data-med style="left:${x - R}px;top:${MY - R}px" viewBox="${-R} ${-R} ${R * 2} ${R * 2}" aria-hidden="true">${rings()}<g class="w8-art">${ART[k]}</g></svg>`).join('')}
    ${E.points.map((p, k) => `<div class="w8-cap" data-cap data-mask style="left:${MX[k] - 230}px"><b>${esc(before(p))}</b><span>${esc(after(p))}</span></div>`).join('')}
    ${grain()}`,
  notes: [E.lead, ...E.points, E.topic, E.source].join('\n\n'),

  enter(el, { gsap, reduced, delay }) {
    const word = el.querySelector('[data-slab]');
    const masks = el.querySelectorAll('[data-mask]');
    const meds = [...el.querySelectorAll('[data-med]')];
    const caps = [...el.querySelectorAll('[data-cap]')];
    const stops = [...el.querySelectorAll('[data-stop]')];
    const cyc = el.querySelectorAll('.w8-cycle path');
    const throwP = el.querySelector('.w8-throw path');
    const dot = el.querySelector('[data-dot]');
    const song = el.querySelector('[data-song]');
    const q = (s) => el.querySelector(s), qa = (s) => [...el.querySelectorAll(s)];
    const newline = q('[data-newline]'), check = q('[data-check]');
    const heads = qa('[data-head]'), qs = qa('[data-q]');
    const ca = q('[data-ca]'), ca2 = q('[data-ca2]'), cb = q('[data-cb]'), cb2 = q('[data-cb2]');
    if (!gsap || reduced) { splitChars(word); return; }

    // Paradas: posición de cada una sobre el garabato
    const path = cyc[0], L = path.getTotalLength();
    const atX = (x, back) => { let best = 0, d = 1e9; for (let i = 0; i <= 400; i++) { const t = i / 400, p = path.getPointAtLength(L * t); if ((back ? t > 0.5 : t < 0.5) && Math.abs(p.x - x) < d) { d = Math.abs(p.x - x); best = t; } } return best; };
    const F = STOPS.map(([, x], k) => atX(x, k === 3));
    stops.forEach((s, k) => { const p = path.getPointAtLength(F[k] * L); s.style.top = p.y + 'px'; s.style.left = p.x + 'px'; });
    const place = (t) => { const p = path.getPointAtLength(t * L); dot.style.left = p.x + 'px'; dot.style.top = p.y + 'px'; };

    const tl = gsap.timeline({ delay });
    const chars = slabIn(tl, word, 0);
    tl.fromTo(masks, { clipPath: 'inset(0 0 100% 0)', y: 26 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.8, ease: EASE.in, stagger: 0.06, clearProps: 'clipPath' }, 0.2)
      .fromTo(meds, { scale: 0.85, opacity: 0, rotation: -6 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.0, ease: EASE.in, stagger: 0.09, clearProps: 'transform,opacity' }, 0.35)
      .fromTo(stops, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: EASE.in, stagger: 0.12 }, 0.9);
    drawIn(gsap, tl, cyc[0], 0.5, 1.1); drawIn(gsap, tl, cyc[1], 1.6, 0.15);

    // Anillos que viajan hacia afuera en el medallón activo (como la intro de Wrapped)
    let active = -1, phase = 0;
    const ringSets = meds.map(m => [...m.querySelectorAll('[data-rings] circle')]);
    const tick = (t, dt) => {
      phase = (phase + dt * 0.036) % 18;
      ringSets.forEach((set, k) => set.forEach((c, j) => {
        const r = 120 + j * 18 + (k === active ? phase : 0);
        c.setAttribute('r', r); c.style.opacity = k === active ? Math.max(0, Math.min(1, (172 - r) / 16)) : (j === 2 ? 0.4 : 0.9);
      }));
    };
    gsap.ticker.add(tick);
    const setActive = (k) => { active = k; meds.forEach((m, j) => m.classList.toggle('on', j === k)); caps.forEach((c, j) => c.classList.toggle('on', j === k)); };
    const lit = (k) => stops.forEach((s, j) => s.classList.toggle('on', j === k));

    const loops = [];
    tl.add(() => loops.push(...slabBreathe(gsap, chars)), 1.4);

    const pos = { t: F[0] };
    const lenT = throwP.getTotalLength();
    gsap.set(throwP, { strokeDasharray: lenT, strokeDashoffset: lenT });
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.8 + READ });
    loop.add(() => {
      setActive(-1); lit(0); pos.t = F[0]; place(pos.t); gsap.set(dot, { opacity: 1 });
      gsap.set(newline, { strokeDasharray: 40, strokeDashoffset: 40 }); gsap.set(check, { scale: 0, transformOrigin: '50% 50%' });
      gsap.set(qs, { opacity: 0, x: -12 });
      gsap.set([ca, ca2], { attr: { cx: -46 } }); gsap.set([cb, cb2], { attr: { cx: 46 } });
    }, 0);
    // El ciclo: Buscar → Encontrar → Guardar
    [1, 2].forEach(k => loop.to(pos, { t: F[k], duration: BEAT * 0.9, ease: EASE.move, onUpdate: () => place(pos.t) }, BEAT * (k * 1.2))
      .add(() => lit(k), BEAT * (k * 1.2 + 0.8)));
    // Guardar: la canción vuela a tu playlist
    const tg = BEAT * 3.4, s = { t: 0 };
    loop.add(() => { setActive(0); s.t = 0; gsap.set(song, { opacity: 1, scale: 1 }); }, tg)
      .to(throwP, { strokeDashoffset: 0, duration: BEAT * 1.2, ease: 'power2.in' }, tg)
      .to(s, { t: 1, duration: BEAT * 1.2, ease: 'power2.in', onUpdate: () => { const p = throwP.getPointAtLength(s.t * lenT); song.style.left = p.x + 'px'; song.style.top = p.y + 'px'; } }, tg)
      .to(song, { opacity: 0, scale: 0.4, duration: 0.15 }, tg + BEAT * 1.2)
      .to(throwP, { strokeDashoffset: -lenT, duration: 0.4, ease: 'power2.out' }, tg + BEAT * 1.25)
      .to(newline, { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' }, tg + BEAT * 1.25)
      .to(check, { scale: 1, duration: 0.5, ease: EASE.hero }, tg + BEAT * 1.6)
      // …y vuelves
      .to(pos, { t: F[3], duration: BEAT * 0.9, ease: EASE.move, onUpdate: () => place(pos.t) }, tg + BEAT * 2)
      .add(() => lit(3), tg + BEAT * 2.8);
    // Jam: cada persona agrega una canción a la misma cola
    const tj = BEAT * 7.2;
    loop.add(() => setActive(1), tj);
    [0, 2, 1].forEach((h, k) => loop
      .fromTo(heads[h], { y: 0 }, { y: -8, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' }, tj + BEAT * (0.4 + k))
      .to(qs[k], { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }, tj + BEAT * (0.55 + k)));
    // Blend: los dos gustos se cruzan
    const tb = BEAT * 11.2;
    loop.add(() => setActive(2), tb)
      .to([ca, ca2], { attr: { cx: -20 }, duration: BEAT * 1.2, ease: EASE.move }, tb + BEAT * 0.4)
      .to([cb, cb2], { attr: { cx: 20 }, duration: BEAT * 1.2, ease: EASE.move }, tb + BEAT * 0.4)
      .to({}, { duration: 0.01 }, BEAT * 16);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); gsap.ticker.remove(tick); };
  },
});
