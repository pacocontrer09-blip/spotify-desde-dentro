// 07 · Leonardo · VISIÓN COMPARTIDA · kit Wrapped 2025 (carbón + lila)
// Lectura de izquierda a derecha, sin líneas que crucen texto:
//  título y frase → la palabra del acto (Distancia cognitiva / Visión compartida) → los tres actores
//  (texto a la izquierda de su círculo) → una línea recta de cada uno a SU parte de la pantalla del sencillo.
// Acto 1: cada actor mira sólo su parte (distancia cognitiva). Acto 2: los tres apuntan al mismo lanzamiento
// y se palomean perfil, créditos y fecha (visión compartida). Abajo, el riesgo: el mismo nombre, dos perfiles.
// Teléfono de frente (2.5D, sin inclinación) y completo dentro del cuadro. Texto de Leo palabra por palabra.
import { BEAT, EASE, READ } from './wr.js';
import { logo } from './logos.js';
import { grain, esc, maskUp } from './kit.js';

const K = '#232323', P = '#EFF0EB', LI = '#A99BFF';
const ST = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const LINE = {
  mic: `<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" ${ST}/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" ${ST}/></svg>`,
  up: `<svg viewBox="0 0 24 24"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M4 14v6h16v-6" ${ST}/></svg>`,
};
const F = (p) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg>`;
const ICON = {
  user: '<circle cx="12" cy="8" r="4.5"/><path d="M3.5 21c0-4.7 3.8-7.5 8.5-7.5s8.5 2.8 8.5 7.5z"/>',
  credits: '<rect x="3" y="4" width="18" height="3" rx="1.5"/><rect x="3" y="10.5" width="13" height="3" rx="1.5"/><rect x="3" y="17" width="16" height="3" rx="1.5"/>',
  date: '<rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="3" y="5" width="18" height="5" rx="2"/><rect x="7" y="2" width="2.4" height="5" rx="1.2"/><rect x="14.6" y="2" width="2.4" height="5" rx="1.2"/>',
  check: '<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
};
// Teléfono (coordenadas de la diapositiva) y sus zonas
const PH = { x: 1300, y: 170, w: 420, h: 800 };
const ZONE = { cover: 360, row0: 690, row1: 762, row2: 834 };       // y del centro de cada zona
// Actores en el orden de Leo; los renglones del teléfono se acomodan para que ninguna línea se cruce
const ACT = [
  { name: 'La artista', goal: 'quiere que encuentren su canción.', icon: LINE.mic, y: 360, zone: 'cover' },
  { name: 'La distribuidora', goal: 'entrega la grabación y los datos.', icon: LINE.up, y: 600, zone: 'row0' },
  { name: 'Spotify', goal: 'necesita el perfil, los créditos y la fecha correctos.', icon: logo('spotify', K, 46), y: 840, zone: 'row1' },
];
const AX = 1080;   // centro de los círculos de los actores

export default (E) => ({
  title: E.title, topic: E.topic, speaker: E.speaker, time: E.time, source: E.source,
  theme: 'ink',
  focus: [PH.x + PH.w / 2, 420],
  world: { mode: 'rings', accent: 'ink2', rings: 0.7, center: [(PH.x + PH.w / 2) / 1920, 1 - 520 / 1080], density: 11, speed: 0.08, warp: 0.15, fade: [0.2, 0.5], floor: 0, base: 0.5, pulse: BEAT * 4 },
  html: `
    <div class="abs" style="left:128px;top:96px;width:720px">
      <h2 class="k-title" data-mask style="font-size:54px">${esc(E.title)}</h2>
      <p class="k-lead r7-lead" data-mask>${esc(E.lead)}</p>
    </div>
    <div class="r7-act-word" data-mask><b data-word>Distancia<br>cognitiva</b><b data-word>Visión<br>compartida</b></div>
    <div class="r7-risk" data-mask>
      <div class="r7-two"><span><i></i>La artista</span><span class="x"><i></i>La artista</span></div>
      <p>El mismo nombre, dos perfiles.</p>
    </div>

    <svg class="r7-lines" data-lines viewBox="0 0 1920 1080" aria-hidden="true"><defs><marker id="r7-dot" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse"><circle cx="5" cy="5" r="5" fill="#A99BFF"/></marker></defs>${ACT.map(a => `<line x1="${AX + 50}" y1="${a.y}" x2="${AX + 50}" y2="${a.y}" marker-end="url(#r7-dot)"/>`).join('')}</svg>
    ${ACT.map(a => `<div class="r7-actor" data-actor style="top:${a.y}px"><p><b>${a.name}</b>${a.goal}</p><i class="r7-ring">${a.icon}</i></div>`).join('')}

    <div class="r7-phone" data-phone style="left:${PH.x}px;top:${PH.y}px;width:${PH.w}px;height:${PH.h}px">
      <div class="r7-screen">
        <div class="r7-status"><b>9:41</b><span></span></div>
        <div class="r7-cover" data-zone="cover"><svg viewBox="-50 -50 100 100"><g data-spin>${[46, 38, 30, 22, 14].map((r, k) => `<circle r="${r}" fill="${k % 2 ? '#121212' : P}"/>`).join('')}<circle r="6" fill="${LI}"/></g></svg></div>
        <span class="r7-kind">Sencillo</span>
        <b class="r7-title">Primer sencillo</b>
        <div class="r7-artist"><i></i>La artista</div>
        <ul class="r7-rows">
          <li data-zone="row0"><i>${F(ICON.credits)}</i><b>Créditos completos</b><u>${F(ICON.check)}</u></li>
          <li data-zone="row1"><i>${F(ICON.user)}</i><b>Perfil correcto</b><u>${F(ICON.check)}</u></li>
          <li data-zone="row2"><i>${F(ICON.date)}</i><b>Fecha confirmada</b><u>${F(ICON.check)}</u></li>
        </ul>
        <p class="r7-ready" data-ready>El sencillo llega al perfil correcto</p>
      </div>
    </div>
    ${grain()}`,
  notes: [E.lead, ...E.points, E.topic, E.source].join('\n\n'),

  enter(el, { gsap, reduced, delay }) {
    const masks = el.querySelectorAll('[data-mask]');
    const phone = el.querySelector('[data-phone]');
    const actors = [...el.querySelectorAll('[data-actor]')];
    const segs = [...el.querySelectorAll('[data-lines] line')];
    const zone = (id) => el.querySelector(`[data-zone="${id}"]`);
    const rows = ['row0', 'row1', 'row2'].map(zone);
    const ready = el.querySelector('[data-ready]');
    const words = [...el.querySelectorAll('[data-word]')];
    const risk = el.querySelector('.r7-risk');
    if (!gsap || reduced) { rows.forEach(r => r.classList.add('done')); ready.classList.add('on'); words[1].classList.add('on'); return; }
    const tl = gsap.timeline({ delay });
    maskUp(tl, masks, 0.05);
    tl.fromTo(phone, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.0, ease: EASE.in }, 0.1)
      .fromTo(actors, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: EASE.in, stagger: 0.1, clearProps: 'transform,opacity' }, 0.5);
    const loops = [gsap.to(el.querySelector('[data-spin]'), { rotation: 360, duration: 14, ease: 'none', repeat: -1, svgOrigin: '0 0' })];

    const X0 = AX + 50, XP = PH.x + 40;
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.4 + READ });
    loop.add(() => { rows.forEach(r => r.classList.remove('done')); Object.keys(ZONE).forEach(z => zone(z).classList.remove('look')); ready.classList.remove('on'); words[0].classList.add('on'); words[1].classList.remove('on'); risk.classList.add('on'); }, 0)
      .set(segs, { attr: { x2: X0, y2: (k) => ACT[k].y } }, 0);
    // Acto 1 · distancia cognitiva: cada uno mira SÓLO su parte
    ACT.forEach((a, k) => {
      const t = 0.2 + k * BEAT * 1.6;
      loop.to(segs[k], { attr: { x2: XP, y2: ZONE[a.zone] }, duration: 0.6, ease: EASE.move }, t)
        .add(() => zone(a.zone).classList.add('look'), t + 0.5);
    });
    // Acto 2 · visión compartida: los tres al mismo lanzamiento; se palomean los tres renglones
    const tv = BEAT * 6;
    loop.add(() => { words[0].classList.remove('on'); words[1].classList.add('on'); risk.classList.remove('on'); Object.keys(ZONE).forEach(z => zone(z).classList.remove('look')); }, tv)
      .to(segs, { attr: { x2: XP, y2: (k) => [ZONE.row0, ZONE.row1, ZONE.row2][k] }, duration: 0.6, ease: EASE.move, stagger: 0.06 }, tv);
    rows.forEach((r, k) => loop.add(() => r.classList.add('done'), tv + 0.7 + k * BEAT * 0.7));
    loop.add(() => ready.classList.add('on'), tv + 0.7 + BEAT * 2.2)
      .to({}, { duration: 0.01 }, BEAT * 15);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});
