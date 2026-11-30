// 14–18 · Francisco · LOS CINCO SISTEMAS DE INFORMACIÓN · kit Wrapped 2025
// Pensado desde el público: las cinco se leen como una serie (puntos TPS·CRM·MIS·DSS·ERP arriba a la derecha,
// el de la diapositiva encendido), cada una con su sigla gigante y su nombre (salen del tema de Leo), la
// situación, y los dos puntos de Leo como pasos 1 → 2 junto a un objeto que se mueve y explica el sistema.
//  14 TPS · carbón + verde · un recibo se imprime: entrada, registro, resultado (aprobado / fallido)
//  15 CRM · hueso + rosa   · el mensaje abre un caso que se llena y pasa al historial
//  16 MIS · rojo pleno     · los inicios fallidos caen en carriles; las barras crecen; la lupa marca el segmento
//  17 DSS · carbón + lila  · carrera: entrega actual vs. alternativa, por arranque y cortes
//  18 ERP · hueso + lima   · dos registros se cruzan renglón por renglón; la diferencia se marca antes del cierre
import { BEAT, EASE, READ, splitChars } from './wr.js';
import { logo } from './logos.js';
import { slab, band, grain, scribble, slabIn, slabBreathe, drawIn, bandIn, esc, maskUp } from './kit.js';

const K = '#232323', P = '#EFF0EB';
const ST = (c = K, w = 4) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const SYS = ['TPS', 'CRM', 'MIS', 'DSS', 'ERP'];
const base = (E) => ({ title: E.title, topic: E.topic, speaker: E.speaker, time: E.time, source: E.source, notes: [E.lead, ...E.points, E.topic, E.source].join('\n\n') });
const sysName = (E) => E.topic.split(' · ')[0];

// Marco común de la serie: puntos, título, sigla gigante, nombre del sistema y situación
const frame = (E, k, color) => `
  <div class="fr-dots" data-mask>${SYS.map((s, j) => `<span class="${j === k ? 'on' : ''}"><i></i>${s}</span>`).join('')}</div>
  <h2 class="k-title fr-title" data-mask>${esc(E.title)}</h2>
  ${slab(SYS[k], { color, size: 230, style: 'left:116px;top:300px' })}
  <b class="fr-name" data-mask>${esc(sysName(E))}</b>
  <p class="fr-lead" data-mask>${esc(E.lead)}</p>`;
const step = (n, text, x, y, w = 420) => `<div class="fr-step" data-step2 style="left:${x}px;top:${y}px;width:${w}px"><i>${n}</i><span>${esc(text)}</span></div>`;

function intro(gsap, el, delay) {
  const tl = gsap.timeline({ delay });
  maskUp(tl, el.querySelectorAll('[data-mask]'), 0.05);
  const chars = slabIn(tl, el.querySelector('[data-slab]'), 0.15);
  tl.fromTo(el.querySelectorAll('[data-step2]'), { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: EASE.in, stagger: 0.12, clearProps: 'transform,opacity' }, 0.7);
  const loops = [];
  tl.add(() => loops.push(...slabBreathe(gsap, chars)), 1.5);
  return { tl, loops };
}
const lightStep = (el, k) => el.querySelectorAll('[data-step2]').forEach((s, j) => s.classList.toggle('on', j === k));

// ───────────────────────── 14 · TPS ─────────────────────────
export const receipt = (E) => ({
  ...base(E), theme: 'ink', focus: [1120, 560],
  world: { mode: 'rings', accent: 'ink2', rings: 0.5, center: [1120 / 1920, 1 - 560 / 1080], density: 10, speed: 0.1, warp: 0.2, fade: [0.2, 0.5], floor: 0, base: 0.5 },
  html: `
    ${frame(E, 0, '#1ED760')}
    <div class="f14-card" data-card>${logo('spotify', '#1ED760', 48)}<b>Cargo de Premium</b><i class="f14-pulse" data-pulse></i></div>
    ${scribble(['M1110 400 C 1110 430, 1110 450, 1110 478', 'M1098 464 L1110 480 L1122 464'], { color: P, width: 4, cls: 'f14-ar' })}
    <div class="f14-slot"></div>
    <div class="f14-receipt" data-receipt>
      ${[['Entrada', 'Intento de cobro'], ['Registro', 'Importe y fecha'], ['Resultado', 'Aprobado o fallido']].map(([a, b]) => `<div class="f14-row" data-rrow><span>${a}</span><b>${b}</b></div>`).join('')}
      <div class="f14-stamp" data-stamp><b class="ok">Aprobado</b><b class="ko">Fallido</b></div>
      <i class="f14-teeth"></i>
    </div>
    ${step(1, E.points[0], 1400, 300, 390)}
    ${step(2, E.points[1], 1400, 600, 390)}
    ${scribble(['M1392 322 C 1370 318, 1350 318, 1330 318', 'M1392 628 C 1370 640, 1350 660, 1330 680'], { color: P, width: 3, cls: 'f14-link' })}
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const rec = el.querySelector('[data-receipt]'), rows = [...el.querySelectorAll('[data-rrow]')], stamp = el.querySelector('[data-stamp]');
    const card = el.querySelector('[data-card]'), pulse = el.querySelector('[data-pulse]');
    if (!gsap || reduced) { splitChars(el.querySelector('[data-slab]')); return; }
    const { tl, loops } = intro(gsap, el, delay);
    tl.fromTo(card, { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: EASE.in }, 0.3);
    el.querySelectorAll('.f14-ar path, .f14-link path').forEach((p, k) => drawIn(gsap, tl, p, 0.8 + k * 0.12, 0.35));
    let ok = true;
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.4 + READ });
    loop.add(() => { lightStep(el, 0); rows.forEach(r => r.classList.remove('on')); stamp.className = 'f14-stamp'; }, 0)
      .set(rec, { clipPath: 'inset(0 0 100% 0)' }, 0)
      .fromTo(pulse, { scale: 0.6, opacity: 1 }, { scale: 2.4, opacity: 0, duration: 0.7, ease: 'power2.out' }, 0.1)
      .to(rec, { clipPath: 'inset(0 0 0% 0)', duration: BEAT * 2, ease: 'steps(10)' }, BEAT * 0.5)
      .add(() => lightStep(el, 1), BEAT * 2);
    rows.forEach((r, k) => loop.add(() => r.classList.add('on'), BEAT * (0.8 + k * 0.6)));
    loop.add(() => { stamp.className = 'f14-stamp in ' + (ok ? 'is-ok' : 'is-ko'); ok = !ok; }, BEAT * 2.8)
      .fromTo(stamp, { scale: 1.6, rotation: -24, opacity: 0 }, { scale: 1, rotation: -10, opacity: 1, duration: 0.35, ease: 'power3.out' }, BEAT * 2.8)
      .to({}, { duration: 0.01 }, BEAT * 12);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});

// ───────────────────────── 15 · CRM ─────────────────────────
const PHONE = (x, c) => `<g transform="translate(${x} 0)"><rect x="0" y="0" width="64" height="112" rx="12" ${ST(c, 4)}/><path d="M24 98h16" ${ST(c, 4)}/></g>`;
export const support = (E) => ({
  ...base(E), theme: 'lilac', focus: [1500, 640],
  world: { mode: 'rings', accent: 'ink', rings: 0.2, center: [1, 1], density: 12, speed: 0.08, warp: 0.05, fade: [0.2, 0.55], floor: 0, base: 0.35 },
  html: `
    ${frame(E, 1, '#FF6FB5')}
    <svg class="f15-phones" data-phones viewBox="0 0 360 120" aria-hidden="true">${PHONE(0, K)}<path d="M96 56 H230 M214 42 L232 56 L214 70" ${ST(K, 4)}/>${PHONE(262, K)}
      <g data-pl transform="translate(14 22)"><rect width="36" height="10" rx="3" fill="#FF6FB5"/><rect y="18" width="36" height="10" rx="3" fill="#FF6FB5"/><rect y="36" width="24" height="10" rx="3" fill="#FF6FB5"/></g>
      <text data-q x="294" y="74" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="40" fill="#FF6FB5">?</text></svg>
    <div class="f15-bubble" data-bubble><b>No encuentro mis playlists</b></div>
    ${scribble(['M1250 470 C 1300 470, 1320 500, 1352 528', 'M1334 520 L1354 530 L1342 510'], { color: K, width: 4, cls: 'f15-ar' })}
    <div class="f15-stack"><i></i><i></i></div>
    <div class="f15-case" data-case>
      <div class="f15-ch"><b>Caso de soporte</b><span data-state>Abierto</span></div>
      ${[['Mensaje', 'No encuentro mis playlists'], ['Seguimiento', 'Qué revisó y explicó soporte'], ['Estado', '¿Quedó resuelto?']].map(([a, b], k) => `<div class="f15-row" data-crow><i></i><div><span>${a}</span><b>${b}</b></div>${k === 2 ? '<u data-tick><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" ' + ST(K, 3.4) + '/></svg></u>' : ''}</div>`).join('')}
    </div>
    <span class="f15-hist" data-mask>El caso conserva el historial</span>
    ${step(1, E.points[0], 860, 590, 400)}
    ${step(2, E.points[1], 860, 770, 400)}
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const bubble = el.querySelector('[data-bubble]'), cs = el.querySelector('[data-case]'), crows = [...el.querySelectorAll('[data-crow]')];
    const tick = el.querySelector('[data-tick]'), state = el.querySelector('[data-state]'), pl = el.querySelector('[data-pl]'), q = el.querySelector('[data-q]');
    if (!gsap || reduced) { splitChars(el.querySelector('[data-slab]')); return; }
    const { tl, loops } = intro(gsap, el, delay);
    tl.fromTo(cs, { x: 120, opacity: 0, rotation: 6 }, { x: 0, opacity: 1, rotation: 0, duration: 0.9, ease: EASE.in }, 0.3)
      .fromTo(el.querySelector('[data-phones]'), { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE.in }, 0.4)
      .fromTo(bubble, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: EASE.hero }, 0.6);
    el.querySelectorAll('.f15-ar path').forEach((p, k) => drawIn(gsap, tl, p, 1 + k * 0.3, k ? 0.12 : 0.35));
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.6 + READ });
    loop.add(() => { lightStep(el, -1); crows.forEach(r => r.classList.remove('on')); tick.classList.remove('on'); state.textContent = 'Abierto'; state.classList.remove('done'); }, 0)
      .set(pl, { x: 0, opacity: 1 }, 0).set(q, { opacity: 0 }, 0).set(bubble, { x: 0, opacity: 1 }, 0)
      // cambia de teléfono: las playlists no llegan
      .to(pl, { x: 140, opacity: 0, duration: BEAT * 1.4, ease: 'power2.in' }, 0.2)
      .to(q, { opacity: 1, duration: 0.3 }, BEAT * 1.5)
      .fromTo(bubble, { scale: 1 }, { scale: 1.07, duration: 0.14, yoyo: true, repeat: 1 }, BEAT * 2)
      .add(() => { lightStep(el, 0); crows[0].classList.add('on'); }, BEAT * 2.6)
      .to(bubble, { x: 120, opacity: 0, duration: 0.4, ease: 'power2.in' }, BEAT * 2.6)
      .add(() => crows[1].classList.add('on'), BEAT * 4)
      .add(() => { lightStep(el, 1); crows[2].classList.add('on'); }, BEAT * 5.4)
      .add(() => { tick.classList.add('on'); state.textContent = 'Resuelto'; state.classList.add('done'); }, BEAT * 6.6)
      .to(cs, { y: -10, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' }, BEAT * 6.6)
      .to({}, { duration: 0.01 }, BEAT * 14);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});

// ───────────────────────── 16 · MIS ─────────────────────────
const LANES = [['Datos móviles', 88], ['Wi-Fi', 50], ['Otro dispositivo', 29]];
export const report = (E) => ({
  ...base(E), theme: 'red', focus: [1300, 480],
  world: { mode: 'rings', accent: 'ink', rings: 0.25, center: [1, 1], density: 11, speed: 0.08, warp: 0.05, fade: [0.2, 0.5], floor: 0, base: 0.4 },
  html: `
    ${frame(E, 2, P)}
    <div class="f16-rep" data-rep>
      <b class="f16-rt">Inicios fallidos · informe semanal</b>
      <div class="f16-drop" data-drop>${Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 53) % 560}px"></i>`).join('')}</div>
      ${LANES.map(([n, v]) => `<div class="f16-lane" data-lane><span>${n}</span><div class="f16-track"><i data-bar style="width:${v}%"></i></div></div>`).join('')}
      <small class="f16-note">Distribución ilustrativa</small>
      <svg class="f16-mag" data-mag viewBox="0 0 80 80" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="rgba(255,255,255,0.2)" ${ST(K, 6)}/><path d="M48 48 L70 70" ${ST(K, 9)}/></svg>
      ${scribble(['M300 160 C 420 130, 760 136, 800 182 C 830 222, 560 240, 300 226 C 262 222, 262 172, 316 158'], { color: K, width: 4, cls: 'f16-circ' })}
    </div>
    ${step(1, E.points[0], 880, 800, 430)}
    ${step(2, E.points[1], 1350, 800, 440)}
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const bars = [...el.querySelectorAll('[data-bar]')], drops = [...el.querySelectorAll('[data-drop] i')];
    const mag = el.querySelector('[data-mag]'), circ = el.querySelector('.f16-circ path'), rep = el.querySelector('[data-rep]');
    if (!gsap || reduced) { splitChars(el.querySelector('[data-slab]')); return; }
    const { tl, loops } = intro(gsap, el, delay);
    tl.fromTo(rep, { y: 60, opacity: 0, rotation: 3 }, { y: 0, opacity: 1, rotation: -1.5, duration: 0.9, ease: EASE.in }, 0.25);
    const lc = circ.getTotalLength();
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.4 + READ });
    loop.add(() => lightStep(el, 0), 0)
      .set(bars, { scaleX: 0, transformOrigin: 'left center' }, 0).set(mag, { x: 640, y: 260, opacity: 0 }, 0).set(circ, { strokeDasharray: lc, strokeDashoffset: lc }, 0)
      // cada inicio fallido cae en su carril (red o dispositivo)
      .fromTo(drops, { y: 0, opacity: 1 }, { y: (i) => 110 + (i % 3) * 98, opacity: 0, duration: 0.7, ease: 'power2.in', stagger: 0.09 }, 0.1)
      .to(bars, { scaleX: 1, duration: BEAT * 2.4, ease: EASE.move, stagger: 0.15 }, BEAT * 0.8)
      // gerencia detecta el segmento
      .add(() => lightStep(el, 1), BEAT * 4.2)
      .to(mag, { x: 560, y: 24, opacity: 1, duration: BEAT * 1.2, ease: EASE.move }, BEAT * 4.2)
      .to(circ, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.in' }, BEAT * 5.6)
      .to({}, { duration: 0.01 }, BEAT * 13);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});

// ───────────────────────── 17 · DSS ─────────────────────────
export const decision = (E) => ({
  ...base(E), theme: 'ink', focus: [1320, 500],
  world: { mode: 'rings', accent: 'ink2', rings: 0.5, center: [1320 / 1920, 1 - 500 / 1080], density: 10, speed: 0.1, warp: 0.2, fade: [0.25, 0.55], floor: 0, base: 0.5 },
  html: `
    ${frame(E, 3, '#A99BFF')}
    <b class="f17-q" data-mask>¿Cómo iniciar el audio?</b>
    ${['Entrega actual', 'Alternativa'].map((n, k) => `<div class="f17-opt o${k}" data-opt style="left:${[880, 1350][k]}px">
      <div class="f17-oh"><i>▶</i><b>${n}</b></div>
      <div class="f17-m"><span>Tiempo de arranque</span><div class="f17-tr"><i data-start style="width:${[80, 35][k]}%"></i></div></div>
      <div class="f17-m"><span>Cortes</span><div class="f17-tr"><i data-cut style="width:${[70, 20][k]}%"></i></div></div>
      ${k ? '<u class="f17-win" data-win><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" ' + ST('#A99BFF', 3.6) + '/></svg></u><svg class="f17-ring" data-ring viewBox="0 0 440 120"><path d="M40 70 C 30 20, 330 6, 400 40 S 380 112, 200 108 S 10 92, 60 36" fill="none" stroke="#A99BFF" stroke-width="5" stroke-linecap="round"/></svg>' : ''}
    </div>`).join('')}
    <b class="f17-vs">vs</b>
    <span class="f17-cmp" data-mask>Comparar espera y cortes</span>
    ${step(1, E.points[0], 880, 790, 420)}
    ${step(2, E.points[1], 1350, 790, 440)}
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const ring = el.querySelector('[data-ring] path');
    const opts = [...el.querySelectorAll('[data-opt]')], st = [...el.querySelectorAll('[data-start]')], ct = [...el.querySelectorAll('[data-cut]')], win = el.querySelector('[data-win]');
    if (!gsap || reduced) { splitChars(el.querySelector('[data-slab]')); return; }
    const { tl, loops } = intro(gsap, el, delay);
    tl.fromTo(opts, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: EASE.in, stagger: 0.12, clearProps: 'transform,opacity' }, 0.3);
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.4 + READ });
    const lr = ring.getTotalLength();
    loop.add(() => { lightStep(el, 0); win.classList.remove('on'); opts[1].classList.remove('won'); }, 0)
      .set([...st, ...ct], { scaleX: 0, transformOrigin: 'left center' }, 0).set(ring, { strokeDasharray: lr, strokeDashoffset: lr }, 0)
      .to(st, { scaleX: 1, duration: BEAT * 1.4, ease: 'power1.out' }, BEAT * 0.3)
      .to(ct, { scaleX: 1, duration: BEAT * 1.2, ease: 'power1.out' }, BEAT * 1.9)
      .add(() => { lightStep(el, 1); win.classList.add('on'); opts[1].classList.add('won'); }, BEAT * 3.4)
      .to(ring, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.in' }, BEAT * 3.4)
      .to({}, { duration: 0.01 }, BEAT * 12);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});

// ───────────────────────── 18 · ERP ─────────────────────────
const AMT = [[70, 70], [52, 52], [84, 84], [40, 58], [64, 64]];   // el 4.º renglón no cuadra
export const ledger = (E) => ({
  ...base(E), theme: 'pink', focus: [1320, 520],
  world: { mode: 'rings', accent: 'ink', rings: 0.2, center: [1, 1], density: 12, speed: 0.08, warp: 0.05, fade: [0.2, 0.55], floor: 0, base: 0.35 },
  html: `
    ${frame(E, 4, '#97CB10')}
    <div class="f18-book" data-book>
      <b class="f18-bt">Cierre de regalías</b>
      ${[['Registro 1', 'Importes que se debían pagar'], ['Registro 2', 'Pagos a titulares']].map(([a, b], k) => `<div class="f18-col c${k}"><span>${a}</span><b>${b}</b>${AMT.map(r => `<i class="f18-amt${k && r[0] !== r[1] ? ' bad' : ''}" style="width:${r[k] * 2.6}px"></i>`).join('')}</div>`).join('')}
      <svg class="f18-links" viewBox="0 0 160 330" aria-hidden="true">${AMT.map((r, k) => `<path data-link class="${r[0] !== r[1] ? 'bad' : ''}" d="M6 ${30 + k * 60} H154"/>`).join('')}</svg>
      <b class="f18-cruce">Cruce</b>
      <div class="f18-flag" data-flag>Diferencias por revisar</div>
      <div class="f18-stamp" data-stamp>Revisión antes del cierre</div>
    </div>
    ${step(1, E.points[0], 880, 800, 430)}
    ${step(2, E.points[1], 1350, 800, 440)}
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const links = [...el.querySelectorAll('[data-link]')], flag = el.querySelector('[data-flag]'), stamp = el.querySelector('[data-stamp]'), book = el.querySelector('[data-book]');
    if (!gsap || reduced) { splitChars(el.querySelector('[data-slab]')); flag.classList.add('on'); return; }
    const { tl, loops } = intro(gsap, el, delay);
    tl.fromTo(book, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE.in }, 0.25);
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.4 + READ });
    loop.add(() => { lightStep(el, 0); flag.classList.remove('on'); links.forEach(l => l.classList.remove('lit')); }, 0)
      .set(stamp, { opacity: 0, scale: 1.5 }, 0);
    links.forEach((l, k) => loop.add(() => l.classList.add('lit'), BEAT * (0.5 + k * 0.7)));
    loop.add(() => { lightStep(el, 1); flag.classList.add('on'); }, BEAT * 3.4)
      .fromTo(flag, { scale: 0.7 }, { scale: 1, duration: 0.4, ease: EASE.hero }, BEAT * 3.4)
      .to(stamp, { opacity: 1, scale: 1, rotation: -6, duration: 0.35, ease: 'power3.out' }, BEAT * 5.4)
      .to({}, { duration: 0.01 }, BEAT * 12);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});
