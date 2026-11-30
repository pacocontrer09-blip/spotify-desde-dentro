// Diapositivas diseñadas para la versión de Leo que no existían en el deck anterior:
// «Qué es Spotify» (anillos alrededor de la foto, como la portada) y «Quién paga para que puedas escuchar».
// El texto sale tal cual de final-content.js (E = entrada de Leo).
import { splitChars, BEAT, EASE, DUR } from './wr.js';
import { logo } from './logos.js';

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const after = p => p.split(' · ').slice(1).join(' · ');
const before = p => p.split(' · ')[0];
const notes = E => [E.lead, ...E.points, E.topic, E.source].join('\n\n');
const base = E => ({ title: E.title, topic: E.topic, speaker: E.speaker, time: E.time, source: E.source, notes: notes(E) });

// ── 1 · Qué es Spotify: foto en círculo dentro de anillos verdes, título gigante, línea 2006 → 2008
export const history = (E, photo) => ({
  ...base(E), theme: 'ink', focus: [1382, 540],
  world: { accent: 'lime', rings: 1, center: [0.7198, 0.5], density: 11, hole: 0.245, speed: 0.3, fade: [0.36, 0.78], floor: 0 },
  html: `
    <div class="wr-circle" data-photo style="left:1132px;top:290px;width:500px;height:500px"><img src="${photo}" alt=""></div>
    <div class="abs wr" style="left:128px;top:150px;width:900px">
      <h2 class="wr-hero" data-hero style="font-size:190px;--w:112;line-height:0.86">
        <span class="ln">Qué es</span><span class="ln">Spotify</span>
      </h2>
      <p class="h1-lead" data-in>${esc(E.lead)}</p>
      <div class="ytl ytl-big" data-in>
        <div class="ytl-stop"><svg class="flag" viewBox="0 0 16 10" aria-hidden="true"><rect width="16" height="10" rx="1.4" fill="#006AA7"/><rect x="5" width="2" height="10" fill="#FECC02"/><rect y="4" width="16" height="2" fill="#FECC02"/></svg><b>${esc(before(E.points[0]))}</b><span>${esc(after(E.points[0]))}</span></div>
        <div class="ytl-line"><i></i><em></em></div>
        <div class="ytl-stop"><span class="play" data-play><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><b>${esc(before(E.points[1]))}</b><span>${esc(after(E.points[1]))}</span></div>
      </div>
    </div>`,
  enter(el, { gsap, stage, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const photoEl = el.querySelector('[data-photo]');
    const ins = el.querySelectorAll('[data-in]');
    if (!gsap || reduced) return;
    const w = stage.world;
    const tl = gsap.timeline({ delay });
    tl.fromTo(w.uRadius, { value: 0 }, { value: 2.5, duration: 2.2, ease: EASE.in }, 0)
      .fromTo(photoEl, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: EASE.in }, 0.05)
      .from(photoEl.querySelector('img'), { scale: 1.4, duration: 1.6, ease: EASE.in }, 0.05)
      .from(lines, { yPercent: 110, duration: 0.9, ease: EASE.in }, 0.1)
      .fromTo(chars, { '--w': 62 }, { '--w': 112, duration: 1.2, ease: EASE.in }, 0.1)
      .fromTo(ins, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: EASE.in, stagger: 0.1, clearProps: 'opacity,transform' }, 0.5)
      .fromTo(el.querySelector('.ytl-line i'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: EASE.move }, 0.8);
    const play = el.querySelector('[data-play]');
    const loop = gsap.timeline({ repeat: -1, repeatDelay: BEAT * 2, delay: delay + 1.6 })
      .fromTo(el.querySelector('.ytl-line em'), { left: '0%' }, { left: '100%', duration: BEAT * 4, ease: EASE.move })
      .to(play, { scale: 1.2, duration: 0.1, ease: 'power2.out' })
      .to(play, { scale: 1, duration: BEAT, ease: EASE.in });
    return () => { tl.kill(); loop.kill(); };
  },
});

// ── 3 · Quién paga para que puedas escuchar: dos entradas (Gratis / Premium) → Spotify → Acceso
const days = Array.from({ length: 30 }, () => '<i></i>').join('');
const UNUSED = new Set([3, 8, 12, 13, 19, 24, 26, 29]);
const P = { gratis: 'M 700 470 C 790 470, 800 590, 856 596', premium: 'M 700 760 C 790 760, 800 610, 856 604', out: 'M 1100 600 L 1290 600' };
export const funding = (E) => ({
  ...base(E), theme: 'lilac', focus: [990, 600],
  world: { mode: 'rings', accent: 'ink', rings: 0.2, center: [1, 1], density: 12, speed: 0.08, warp: 0.05, fade: [0.2, 0.55], floor: 0, base: 0.35 },
  html: `
    <svg class="money-paths" viewBox="0 0 1920 1080"><defs><marker id="mp-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>${Object.entries(P).map(([k, d]) => `<path class="mp" data-p="${k}" d="${d}" marker-end="url(#mp-tip)"/>`).join('')}</svg>
    <div class="m-coins" data-coins></div>
    <div class="abs wr" style="left:128px;top:96px;width:1660px">
      <h2 class="wr-hero" data-hero style="font-size:84px;--w:100;letter-spacing:-0.03em">
        <span class="ln">Quién paga para que</span><span class="ln">puedas escuchar</span>
      </h2>
      <p class="lead" data-in style="margin-top:20px">${esc(E.lead)}</p>
    </div>
    <div class="m-card" data-card style="left:128px;top:356px;width:572px;height:236px">
      <div class="m-head"><b>${esc(before(E.points[0]))}</b><span>Marcas → publicidad</span></div>
      <div class="adbar"><span class="seg">canción</span><span class="seg ad" data-ad>anuncio</span><span class="seg">canción</span><i class="head" data-head></i></div>
      <p class="m-note">${esc(after(E.points[0]))}</p>
    </div>
    <div class="m-card" data-card style="left:128px;top:640px;width:572px;height:250px">
      <div class="m-head"><b>${esc(before(E.points[1]))}</b><span>Oyentes → suscripción</span></div>
      <div class="cal" data-cal>${days}</div>
      <p class="m-note">${esc(after(E.points[1]))}</p>
    </div>
    <div class="m-hub" data-hub style="left:878px;top:488px">${logo('spotify', '#1ED760', 62)}<b>Spotify</b></div>
    <div class="f-access" data-access><b>Acceso</b></div>`,
  enter(el, { gsap, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const cards = el.querySelectorAll('[data-card]'), hub = el.querySelector('[data-hub]'), acc = el.querySelector('[data-access]');
    const ins = el.querySelectorAll('[data-in]');
    const cells = [...el.querySelectorAll('[data-cal] i')], head = el.querySelector('[data-head]'), ad = el.querySelector('[data-ad]');
    const paths = Object.fromEntries([...el.querySelectorAll('[data-p]')].map(p => [p.dataset.p, p]));
    const box = el.querySelector('[data-coins]');
    if (!gsap || reduced) { cells.forEach((c, k) => c.classList.add(UNUSED.has(k) ? 'lost' : 'used')); return; }
    const coin = (path, cls, dur = 0.9) => {
      const c = document.createElement('div'); c.className = 'm-coin ' + cls; c.textContent = '$'; box.appendChild(c);
      const len = path.getTotalLength(), o = { u: 0 };
      gsap.timeline({ onComplete: () => c.remove() })
        .fromTo(c, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.15 }, 0)
        .to(o, { u: 1, duration: dur, ease: EASE.move, onUpdate: () => { const p = path.getPointAtLength(o.u * len); c.style.left = p.x + 'px'; c.style.top = p.y + 'px'; } }, 0)
        .to(c, { opacity: 0, duration: 0.15 }, dur - 0.1);
    };
    Object.values(paths).forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
    const tl = gsap.timeline({ delay });
    tl.from(lines, { yPercent: 110, duration: 0.9, ease: EASE.in }, 0)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: EASE.in }, 0)
      .fromTo(ins, { opacity: 0 }, { opacity: 1, duration: 0.5, clearProps: 'opacity' }, 0.4)
      .fromTo(cards, { clipPath: 'inset(0% 100% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 0.9, ease: EASE.move, stagger: 0.1, clearProps: 'clipPath' }, 0.2)
      .fromTo(hub, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: DUR.hero, ease: EASE.hero }, 0.5)
      .to(Object.values(paths), { strokeDashoffset: 0, duration: 0.7, ease: EASE.move }, 0.7)
      .fromTo(acc, { clipPath: 'inset(0% 100% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 0.8, ease: EASE.move, clearProps: 'clipPath' }, 1.0);
    // Historia: el cabezal pisa el anuncio → paga la marca; el mes de Premium se llena (los días sin usar caducan) → paga el oyente; Spotify da acceso
    const story = gsap.timeline({ repeat: -1, delay: delay + 1.6 });
    story.add(() => cells.forEach(c => { c.className = ''; gsap.set(c, { y: 0, opacity: 1, rotation: 0 }); }), 0)
         .fromTo(head, { left: '0%' }, { left: '100%', duration: BEAT * 6, ease: 'none' }, 0.1)
         .add(() => { ad.classList.remove('hit'); void ad.offsetWidth; ad.classList.add('hit'); coin(paths.gratis, 'c-in'); }, 0.1 + BEAT * 6 * 0.45);
    cells.forEach((c, k) => story.add(() => c.classList.add(UNUSED.has(k) ? 'skip' : 'used'), 0.2 + k * 0.05));
    story.add(() => cells.forEach((c, k) => UNUSED.has(k) && c.classList.add('lost')), 1.8)
         .to(cells.filter((_, k) => UNUSED.has(k)), { y: 22, rotation: () => gsap.utils.random(-40, 40), opacity: 0, duration: 0.6, ease: 'power2.in', stagger: 0.04 }, 2.1)
         .add(() => coin(paths.premium, 'c-in'), 2.2)
         .add(() => { gsap.fromTo(hub, { scale: 1.1 }, { scale: 1, duration: BEAT, ease: EASE.in }); }, 3.1)
         .add(() => { coin(paths.out, 'c-out', 0.7); }, 3.2)
         .add(() => { acc.classList.remove('hit'); void acc.offsetWidth; acc.classList.add('hit'); }, 3.9)
         .to({}, { duration: BEAT * 16 - 4 });
    return () => { tl.kill(); story.kill(); };
  },
});
