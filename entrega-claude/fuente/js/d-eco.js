// 04 (archivo 03) · Leonardo · DISEÑO WRAPPED · Ecosistema de servicios
// Concepto: seis actores FIJOS alrededor de Spotify, cada uno con su ícono. Lo que se mueve es lo que APORTAN:
// fichas con un mini ícono viajan por su camino hacia Spotify (nota, entrega, licencia, atención, pago, señal).
// «Si uno falla, fallan todos» como DOMINÓ: un actor se agrieta, su flujo para, Spotify se apaga y los demás
// flujos se congelan uno tras otro; luego todo vuelve a arrancar en cascada. Fondo: semitono rosa que respira.
import { splitChars, BEAT, EASE, DUR, maskIn, kick } from './wr.js';
import { logo } from './logos.js';

const HUB = [1362, 538], R = 330;
// Íconos gruesos (24×24) dibujados para esta diapositiva
const I = {
  mic: '<rect x="8.5" y="2" width="7" height="12" rx="3.5"/><path d="M5 11a7 7 0 0 0 14 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="11" y="17.5" width="2" height="3.5"/><rect x="7.5" y="20.5" width="9" height="2.2" rx="1.1"/>',
  upload: '<path d="M12 2.5l5.5 5.5H14v6h-4V8H6.5z"/><path d="M3 13.5h4.2v4h9.6v-4H21V21H3z"/>',
  license: '<path d="M5 2h10l5 5v15H5z"/><path d="M15 2v5h5" fill="var(--bg)" opacity=".35"/><circle cx="12.5" cy="14" r="3.4" fill="none" stroke="var(--bg)" stroke-width="2"/><path d="M10.5 17.5l-1 4 3-1.5 3 1.5-1-4" fill="var(--bg)"/>',
  phones: '<path d="M4 14a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="2.5" y="12.5" width="5.5" height="9" rx="2.2"/><rect x="16" y="12.5" width="5.5" height="9" rx="2.2"/>',
  mega: '<path d="M2.5 9.5h4.5L17 4v16l-10-5.5H2.5z"/><path d="M6.5 14.5l1.6 6.5h3.4L9.8 14.5z"/><path d="M19.5 8.5a4.5 4.5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  tech: '<rect x="1.5" y="5" width="9" height="15.5" rx="2.2"/><rect x="12.5" y="2.5" width="10" height="19" rx="2.2"/><circle cx="17.5" cy="14.5" r="3" fill="var(--bg)"/><circle cx="17.5" cy="7.5" r="1.4" fill="var(--bg)"/><rect x="4.5" y="17" width="3" height="1.5" rx=".75" fill="var(--bg)"/>',
};
// Mini íconos de lo que aporta cada uno (viajan en las fichas)
const T = {
  note: '<path d="M9 17.5V5l11-2.5v12.5" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="6.5" cy="17.5" r="3"/><circle cx="17.5" cy="15" r="3"/>',
  up: '<path d="M12 3l7 7h-4.5v10h-5V10H5z"/>',
  ok: '<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  heart: '<path d="M12 21s-8.5-5.2-8.5-11A4.8 4.8 0 0 1 12 7.2 4.8 4.8 0 0 1 20.5 10c0 5.8-8.5 11-8.5 11z"/>',
  coin: '<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 6.5v11M14.8 8.6c-.6-.8-1.6-1.2-2.8-1.2-1.6 0-2.8.8-2.8 2.1 0 3 5.8 1.7 5.8 4.8 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.5-3-1.4" fill="none" stroke="currentColor" stroke-width="2"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
};
const A = [ // ícono, color de insignia, ficha, rótulo del intercambio (textos del visual de Leo)
  ['mic', '#97CB10', 'note', 'Audio y créditos'],
  ['upload', '#A99BFF', 'up', 'Archivos y datos'],
  ['license', '#FFD84D', 'ok', 'Permiso de uso a cambio de regalías'],
  ['phones', '#FF6FB5', 'coin', 'Escucha y suscripción · Pago a cambio de espacio publicitario'],
];
const pos = A.map((_, k) => { const a = -Math.PI * 0.75 + k * Math.PI / 2; return [HUB[0] + Math.cos(a) * R * 1.12, HUB[1] + Math.sin(a) * R * 0.86, Math.cos(a)]; });
const svg = (p, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg>`;

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const after = p => p.split(' · ').slice(1).join(' · ');
const before = p => p.split(' · ')[0];
export default (E) => ({
  title: E.title,
  topic: E.topic,
  focus: [1362, 538],
  speaker: E.speaker,
  time: E.time,
  theme: 'ink',
  source: E.source,
  world: { mode: 'dots', accent: 'pink', rings: 0.3, center: [HUB[0] / 1920, 1 - HUB[1] / 1080], density: 30, fade: [0.25, 0.75], floor: 0 },
  html: `
    <svg class="eco2-paths" data-paths viewBox="0 0 1920 1080">
      <defs><marker id="eco-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto"><polygon points="0,0 10,5 0,10" fill="#EFF0EB"/></marker></defs>
      ${pos.map(([x, y]) => { const d = Math.hypot(x - HUB[0], y - HUB[1]), ex = HUB[0] + (x - HUB[0]) / d * 136, ey = HUB[1] + (y - HUB[1]) / d * 136;
        return `<path d="M ${x.toFixed(0)} ${y.toFixed(0)} Q ${((x + ex) / 2 + (y - HUB[1]) * 0.1).toFixed(0)} ${((y + ey) / 2 - (x - HUB[0]) * 0.1).toFixed(0)} ${ex.toFixed(0)} ${ey.toFixed(0)}" marker-end="url(#eco-tip)"/>`; }).join('')}
    </svg>
    <div class="eco2-tokens" data-tokens></div>
    <div class="eco2-hub" data-hub style="left:${HUB[0] - 118}px;top:${HUB[1] - 118}px">${logo('spotify', '#232323', 66)}<b>Spotify</b><span>y socios técnicos</span><em>${esc(after(E.points[4]))}</em></div>
    ${A.map(([ic, col, tok, ex], k) => { const n = before(E.points[k]), a = after(E.points[k]);
      const [x, y, cx] = pos[k]; const side = y < HUB[1] ? 't' : 'b';
      return `<div class="eco2-actor side-${side} x-${x < HUB[0] ? 'l' : 'r'}" data-actor style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px;--bg:${col}">
        <div class="eco2-badge" data-badge>${svg(I[ic])}<i class="crack"></i></div>
        <p class="eco2-ex">${esc(ex)}</p>
        <div class="eco2-txt"><b>${n}</b><span>${a}</span></div>
      </div>`; }).join('')}
    <p class="eco-alert" data-alert style="left:${HUB[0]}px;top:${HUB[1] + 150}px;visibility:hidden"></p>

    <div class="abs wr" style="left:128px;top:104px;width:640px">
      <h2 class="wr-hero" data-hero style="font-size:100px;--w:100">
        <span class="ln">Quién hace</span>
        <span class="ln">posible que</span>
        <span class="ln">suene una</span>
        <span class="ln">canción</span>
      </h2>
      <p class="eco-say" data-block>${esc(E.lead)}</p>
    </div>`,
  notes: [E.lead, ...E.points, E.topic, E.source].join('\n\n'),

  enter(el, { gsap, stage, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const blocks = el.querySelectorAll('[data-block]');
    const actors = [...el.querySelectorAll('[data-actor]')];
    const badges = actors.map(a => a.querySelector('[data-badge]'));
    const txts = actors.map(a => a.querySelector('.eco2-txt'));
    const paths = [...el.querySelectorAll('[data-paths] path')];
    const hub = el.querySelector('[data-hub]');
    const alert = el.querySelector('[data-alert]');
    const box = el.querySelector('[data-tokens]');
    if (!gsap || reduced) return;
    const w = stage.world;

    // Fichas: 3 por actor viajan del actor hacia Spotify. Cada flujo tiene su velocidad (sp) para poder congelarlo.
    const flows = paths.map((p, k) => {
      const len = p.getTotalLength(), toks = [];
      for (let j = 0; j < 3; j++) {
        const t = document.createElement('div');
        t.className = 'eco2-tok'; t.style.setProperty('--bg', A[k][1]); t.innerHTML = svg(T[A[k][2]]);
        t.style.opacity = 0; box.appendChild(t); toks.push({ t, u: j / 3 });
      }
      return { p, len, toks, sp: 0 };
    });
    const tick = (time, dt) => {
      const s = Math.min(dt, 50) / 1000;
      flows.forEach(f => f.toks.forEach(o => {
        o.u = (o.u + s * 0.32 * f.sp) % 1;
        const pt = f.p.getPointAtLength(o.u * f.len);
        const fade = Math.min(1, o.u * 6, (1 - o.u) * 6);
        o.t.style.transform = `translate(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px) translate(-50%, -50%) scale(${(0.6 + 0.4 * fade).toFixed(3)})`;
        o.t.style.opacity = (fade * Math.min(1, f.sp * 3 + 0.35 * (f.sp === 0 ? 1 : 0))).toFixed(3);
      }));
    };
    gsap.ticker.add(tick);
    paths.forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });

    // Hoja de tiempos: 1) Spotify y el semitono · 2) los caminos se dibujan DESDE Spotify hacia afuera
    // 3) cada insignia cae como calcomanía (rotación y asentado) · 4) los flujos arrancan uno por uno · 5) texto
    const tl = gsap.timeline({ delay });
    tl.fromTo(w.uRadius, { value: 0 }, { value: 2.5, duration: 2.4, ease: EASE.in }, 0)
      .fromTo(hub, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: DUR.hero, ease: EASE.hero }, 0)
      .from(lines, { yPercent: 115, duration: DUR.hero, ease: EASE.in, stagger: 0.08 }, 0.1)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: EASE.in, stagger: 0.012 }, 0.1)
      .to(paths, { strokeDashoffset: 0, duration: 0.7, ease: EASE.move, stagger: 0.06 }, 0.35)
      .fromTo(badges, { scale: 1.6, rotation: (k) => (k % 2 ? 24 : -24), opacity: 0 }, { scale: 1, rotation: (k) => [-6, 5, -4, 6, -5, 4][k], opacity: 1, duration: 0.55, ease: 'back.out(2)', stagger: 0.08 }, 0.6)
      .fromTo(txts, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: EASE.in, stagger: 0.08, clearProps: 'transform' }, 0.75)
      .add(() => flows.forEach((f, k) => gsap.to(f, { sp: 1, duration: 0.6, delay: k * 0.12 })), 1.2);
    maskIn(tl, blocks, 0.7, { stagger: 0.12 });

    const loops = [kick(gsap, hub, { amount: 0.05, every: 2 })];
    // Dominó: cada 4 compases falla un actor distinto
    let who = 0;
    const fail = gsap.timeline({ repeat: -1, delay: delay + 4, repeatDelay: BEAT * 10, onRepeat: () => { who = (who + 1) % actors.length; } });
    fail.add(() => { actors[who].classList.add('down'); gsap.to(flows[who], { sp: 0, duration: 0.2 }); gsap.fromTo(badges[who], { x: -6 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' }); }, 0)
        .add(() => { el.classList.add('eco-fail'); }, 0.35)
        .to(w.uAmount, { value: 0.12, duration: 0.4, ease: 'power2.out' }, 0.35)
        .add(() => flows.forEach((f, k) => k !== who && gsap.to(f, { sp: 0, duration: 0.25, delay: ((k - who + A.length) % A.length) * 0.12 })), 0.4)
        .add(() => actors.forEach((a, k) => k !== who && gsap.delayedCall(((k - who + A.length) % A.length) * 0.12 + 0.1, () => a.classList.add('stall'))), 0.4)
        .fromTo(alert, { opacity: 0, scale: 0.9, xPercent: -50 }, { opacity: 1, scale: 1, xPercent: -50, duration: 0.35, ease: EASE.hero }, 0.7)
        .to(alert, { opacity: 0, duration: 0.25, ease: 'power2.in' }, BEAT * 5)
        .add(() => { el.classList.remove('eco-fail'); actors.forEach(a => a.classList.remove('down', 'stall')); flows.forEach((f, k) => gsap.to(f, { sp: 1, duration: 0.5, delay: k * 0.08 })); }, BEAT * 5 + 0.1)
        .to(w.uAmount, { value: 0.55, duration: 0.8, ease: EASE.in }, BEAT * 5 + 0.1)
        .fromTo(hub, { scale: 0.9 }, { scale: 1, duration: 0.6, ease: EASE.hero }, BEAT * 5 + 0.1);

    return () => { gsap.ticker.remove(tick); tl.kill(); fail.kill(); loops.forEach(l => l.kill()); };
  },
});
