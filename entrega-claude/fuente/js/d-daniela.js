// 09–13 · Daniela · kit Wrapped 2025. Cada diapositiva usa un tipo de tarjeta distinto y su propio color:
//  09 dj       · hueso + lila   · palabra gigante «DJ» + globo de petición + panel de influencia
//  10 wrapped  · rosa pleno     · la misma canción, dos efectos + onda que se corta + tarjeta para compartir
//  11 play     · carbón + lima  · Play gigante + mapa del servicio (lo que ves / lo que lo permite) en simultáneo
//  12 quality  · hueso + rojo   · dos líneas de tiempo: lo esperado y lo que pasó; el hueco es la espera
//  13 metrics  · lima pleno     · una sesión como pista con marcas; «¿Te sirvió?» gigante al final
// Texto de Leo palabra por palabra (lead, puntos y textos del visual original).
import { BEAT, EASE, splitChars } from './wr.js';
import { logo } from './logos.js';
import { slab, band, grain, scribble, slabIn, slabBreathe, drawIn, bandIn, esc, before, after, head, maskUp, cover } from './kit.js';

const K = '#232323', P = '#EFF0EB';
const ST = (c = K, w = 4.5) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const base = (E) => ({ title: E.title, topic: E.topic, speaker: E.speaker, time: E.time, source: E.source, notes: [E.lead, ...E.points, E.topic, E.source].join('\n\n') });
const bars = (n, h = (i) => 20 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.31)) * 80) => Array.from({ length: n }, (_, i) => `<i style="height:${h(i).toFixed(1)}%"></i>`).join('');

// ───────────────────────── 09 · DJ ─────────────────────────
const MIC = (c = K) => `<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3" ${ST(c, 2)}/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" ${ST(c, 2)}/></svg>`;
export const dj = (E) => ({
  ...base(E), theme: 'paper', focus: [970, 440],
  world: { mode: 'checker', accent: 'bone2', rings: 0.5, density: 6, speed: 0.1, warp: 0.9, center: [1, 0], fade: [0.55, 1.25], floor: 0 },
  html: `
    ${band('dots', 'right:-40px;top:-30px;width:520px;height:230px;rotate:6deg')}
    ${head(E, { width: 1150 })}
    <div class="d9-bubble" data-bubble><i class="d9-mic">${MIC(K)}</i><b>«Pon algo para entrenar»</b></div>
    <p class="k-p" data-mask style="left:128px;top:460px;width:640px">${esc(E.points[0])}</p>
    <div class="d9-dj" data-dj>
      <div class="d9-djtop">${logo('spotify', '#1ED760', 46)}<b>DJ</b></div>
      <div class="d9-djwave" data-djwave>${bars(18)}</div>
      <div class="d9-djfoot"><span>Tu petición cambia lo que suena</span><i>${MIC(P)}</i></div>
    </div>
    <div class="d9-queue" data-queue>${[0, 1, 2, 3].map(k => `<i data-q><span class="a">${cover(k)}</span><span class="b">${cover(k + 2, ["#232323", "#A99BFF"])}</span></i>`).join("")}</div>
    ${scribble(['M770 300 C 800 270, 820 280, 840 310', 'M822 300 L842 312 L822 324', 'M1262 430 C 1300 400, 1330 410, 1362 438', 'M1342 428 L1364 440 L1344 452'], { color: K, width: 4, cls: 'd9-ar' })}
    <div class="d9-panel">
      <b class="d9-ph" data-mask>Ajusta lo que influye en tus sugerencias</b>
      ${[0, 1, 2].map(k => `<div class="d9-row${k === 1 ? ' rep' : ''}" data-row><i class="d9-cov">${cover(k + 1)}</i><span class="d9-rep" aria-hidden="true">${k === 1 ? ('<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5" ' + ST(K, 2.2) + '/></svg>').repeat(3) : ''}</span><span class="d9-meter"><i data-meter style="width:${[46, 96, 38][k]}%"></i></span></div>`).join('')}
      <p class="d9-p2" data-mask>${esc(E.points[1])}</p>
    </div>
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const masks = el.querySelectorAll('[data-mask]');
    const bubble = el.querySelector('[data-bubble]');
    const dj = el.querySelector('[data-dj]');
    const djBars = [...el.querySelectorAll('[data-djwave] i')];
    const qs = [...el.querySelectorAll('[data-q]')];
    const rows = el.querySelectorAll('[data-row]');
    const meters = [...el.querySelectorAll('[data-meter]')];
    const ar = el.querySelectorAll('.d9-ar path');
    if (!gsap || reduced) return;
    const tl = gsap.timeline({ delay });
    bandIn(tl, el.querySelector('[data-band]'), 0, 'right');
    maskUp(tl, masks, 0.1);
    tl.fromTo(dj, { y: 80, rotation: 6, opacity: 0 }, { y: 0, rotation: -2, opacity: 1, duration: 1.0, ease: EASE.in }, 0.2)
      .fromTo(bubble, { scale: 0.6, opacity: 0, rotation: -12 }, { scale: 1, opacity: 1, rotation: -3, duration: 0.9, ease: EASE.hero }, 0.4)
      .fromTo(qs, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: EASE.in, stagger: 0.07 }, 0.6)
      .fromTo(rows, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: EASE.in, stagger: 0.08, clearProps: 'transform,opacity' }, 0.7);
    ar.forEach((p, k) => drawIn(gsap, tl, p, 0.9 + Math.floor(k / 2) * 0.4 + (k % 2) * 0.3, k % 2 ? 0.12 : 0.3));
    // La voz del DJ: barras que hablan al pulso
    const loops = [gsap.to(djBars, { scaleY: () => 0.25 + Math.random() * 0.75, duration: BEAT / 2, ease: 'sine.inOut', repeat: -1, yoyo: true, repeatRefresh: true, stagger: { each: 0.03, from: 'center' } })];
    // Bucle: tu petición llega al DJ → cambia la onda · luego la pista repetida pierde influencia
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.8 });
    loop.add(() => { bubble.classList.remove('on'); dj.classList.remove('on'); rows[1].classList.remove('cut'); qs.forEach(q => q.classList.remove('flip')); }, 0)
      .set(meters[1], { width: '96%' }, 0)
      .add(() => bubble.classList.add('on'), BEAT)
      .fromTo(bubble, { scale: 1 }, { scale: 1.06, duration: 0.12, yoyo: true, repeat: 1 }, BEAT)
      .add(() => dj.classList.add('on'), BEAT * 1.8)
      .add(() => qs.forEach((q, k) => setTimeout(() => q.classList.add('flip'), k * 140)), BEAT * 2.4)
      .add(() => rows[1].classList.add('cut'), BEAT * 5.5)
      .to(meters[1], { width: '30%', duration: 0.9, ease: EASE.move }, BEAT * 5.8)
      .to({}, { duration: 0.01 }, BEAT * 10);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});
// ───────────────────────── 10 · Wrapped ─────────────────────────
const ICO = {
  gym: `<path d="M18 50h64M26 34v32M74 34v32M16 40v20M84 40v20" ${ST(K, 6)}/>`,
  book: `<path d="M50 30c-10-7-24-8-34-4v46c10-4 24-3 34 4 10-7 24-8 34-4V26c-10-4-24-3-34 4zM50 30v46" ${ST(K, 5)}/>`,
};
export const wrapped = (E) => ({
  ...base(E), theme: 'pink', focus: [1440, 560],
  world: { mode: 'rings', accent: 'ink', rings: 0.35, center: [1440 / 1920, 1 - 560 / 1080], density: 10, speed: 0.1, warp: 0.3, fade: [0.3, 0.6], floor: 0, base: 0.4, pulse: BEAT * 4 },
  html: `
    ${head(E, { width: 900, size: 54 })}
    <div class="d10-ctx">
      <div class="d10-c" data-ctx style="left:230px"><svg viewBox="0 0 100 100">${ICO.gym}</svg></div>
      <div class="d10-cov" data-cov>${cover(0)}</div>
      <div class="d10-c" data-ctx style="left:830px"><svg viewBox="0 0 100 100">${ICO.book}</svg></div>
      ${scribble(['M440 470 C 400 420, 360 430, 318 452', 'M330 440 L316 454 L334 462', 'M620 470 C 660 420, 700 430, 742 452', 'M728 440 L744 454 L726 462'], { color: K, width: 4, cls: 'd10-ar' })}
      <span class="d10-l" style="left:30px"><b>Entrenar</b> → energía</span>
      <span class="d10-l" style="left:630px"><b>Estudiar</b> → distracción</span>
    </div>
    <div class="d10-ses">
      <b class="d10-h" data-mask>${esc(before(E.points[0]))}</b>
      <svg class="d10-line" viewBox="0 0 860 120" aria-hidden="true">
        <path data-ok d="M10 60 C 60 20, 110 100, 160 60 S 260 20, 310 60 S 410 100, 460 60" ${ST(K, 6)}/>
        <path data-cut d="M560 60 C 600 25, 640 95, 680 60 S 760 25, 840 60" ${ST(K, 6)}/>
        <path d="M486 30 L506 60 L486 90 M534 30 L514 60 L534 90" ${ST(K, 4)}/>
      </svg>
      ${after(E.points[0]).split(". ").map((t, k, a) => `<p class="d10-s s${k}" data-mask>${esc(t)}${k < a.length - 1 ? "." : ""}</p>`).join("")}
    </div>
    <div class="d10-right">
      <b class="d10-h" data-mask>${esc(before(E.points[1]))}</b>
      <p class="d10-p2" data-mask>${esc(after(E.points[1]))}</p>
    </div>
    <div class="d10-card" data-card>
      ${band('checker', 'position:absolute;left:0;top:0;width:100%;height:70px')}
      <b class="d10-ct">Tu año<br>en audio</b>
      <div class="d10-grid">${[0, 1, 2, 3].map(k => `<i data-tile>${cover(k)}</i>`).join('')}</div>
      <div class="d10-share"><span>Un recuerdo que puedes compartir</span><i><svg viewBox="0 0 24 24"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5M5 13v7h14v-7" ${ST(P, 2.2)}/></svg></i></div>
    </div>
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const masks = el.querySelectorAll('[data-mask]');
    const ctx = [...el.querySelectorAll('[data-ctx]')];
    const cov = el.querySelector('[data-cov]');
    const ar = [...el.querySelectorAll('.d10-ar path')];
    const ok = el.querySelector('[data-ok]'), cut = el.querySelector('[data-cut]');
    const card = el.querySelector('[data-card]');
    const tiles = el.querySelectorAll('[data-tile]');
    const labels = [...el.querySelectorAll('.d10-l')];
    if (!gsap || reduced) return;
    const tl = gsap.timeline({ delay });
    maskUp(tl, masks, 0.05);
    tl.fromTo(cov, { scale: 0.6, opacity: 0, rotation: -14 }, { scale: 1, opacity: 1, rotation: -4, duration: 0.9, ease: EASE.hero }, 0.2)
      .fromTo(ctx, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: EASE.in, stagger: 0.1 }, 0.4)
      .fromTo(labels, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: EASE.in, stagger: 0.1 }, 0.55)
      .fromTo(card, { y: 200, rotation: 10, opacity: 0 }, { y: 0, rotation: 3, opacity: 1, duration: 1.0, ease: EASE.in }, 0.35)
      .fromTo(tiles, { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: EASE.hero, stagger: 0.06 }, 0.9);
    ar.forEach((p, k) => drawIn(gsap, tl, p, 0.8 + (k % 2) * 0.35 + (k > 1 ? 0.1 : 0), k % 2 ? 0.12 : 0.35));
    const lo = drawIn(gsap, tl, ok, 1.0, 0.7), lc = drawIn(gsap, tl, cut, 1.6, 0.4);
    // Bucle: la canción va a cada contexto · la onda corre y se corta · la tarjeta se comparte
    const loop = gsap.timeline({ repeat: -1, delay: delay + 2.2 });
    const lit = (k) => { ctx.forEach((c, j) => c.classList.toggle('on', j === k)); labels.forEach((c, j) => c.classList.toggle('on', j === k)); };
    loop.add(() => lit(0), 0).to(cov, { x: -40, rotation: -10, duration: 0.5, ease: EASE.move }, 0)
      .add(() => lit(1), BEAT * 2).to(cov, { x: 40, rotation: 4, duration: 0.6, ease: EASE.move }, BEAT * 2)
      .add(() => lit(-1), BEAT * 4).to(cov, { x: 0, rotation: -4, duration: 0.5, ease: EASE.move }, BEAT * 4)
      .set([ok, cut], { strokeDashoffset: (i) => i ? lc : lo }, BEAT * 4.2)
      .to(ok, { strokeDashoffset: 0, duration: BEAT * 1.6, ease: 'none' }, BEAT * 4.3)
      .to(el.querySelector('.d10-line'), { x: 6, duration: 0.05, repeat: 5, yoyo: true }, BEAT * 6)
      .to(cut, { strokeDashoffset: 0, duration: BEAT * 1.2, ease: 'none' }, BEAT * 6.4)
      .to(card, { y: -18, rotation: 1, duration: 0.5, ease: EASE.move }, BEAT * 8.5)
      .to(card, { y: 0, rotation: 3, duration: 0.6, ease: EASE.move }, BEAT * 10)
      .to({}, { duration: 0.01 }, BEAT * 12);
    return () => { tl.kill(); loop.kill(); };
  },
});

// ───────────────────────── 11 · Play ─────────────────────────
const COLX = [900, 1210, 1520], COLW = 280;
export const play = (E) => ({
  ...base(E), theme: 'ink', focus: [300, 520],
  world: { mode: 'rings', accent: 'ink2', rings: 0.6, center: [300 / 1920, 1 - 520 / 1080], density: 10, speed: 0.12, warp: 0.2, fade: [0.12, 0.38], floor: 0, base: 0.5, pulse: BEAT * 2 },
  html: `
    ${head(E, { width: 1200 })}
    <svg class="d11-play" data-play viewBox="0 0 300 330" aria-hidden="true"><defs><pattern id="d11-st" width="34" height="10" patternUnits="userSpaceOnUse"><rect width="26" height="10" fill="#97CB10"/></pattern></defs>
      <path d="M20 16 L284 165 L20 314 Z" fill="url(#d11-st)" stroke="${P}" stroke-width="10" stroke-linejoin="round"/></svg>
    <div class="d11-player" data-mask><span>▶</span><i class="d11-pb"><b data-prog></b></i></div>
    <i class="d11-band front"></i><i class="d11-band back"></i>
    <span class="d11-row" data-mask style="top:378px">Lo que ves</span>
    <span class="d11-row" data-mask style="top:738px">Lo que lo permite</span>
    <i class="d11-head"></i><i class="d11-ph" data-ph></i>
    ${E.points.map((p, k) => {
      const [front, back] = after(p).split('. ');
      return `<div class="d11-col" data-col style="left:${COLX[k]}px">
        <div class="d11-front"><b class="d11-n">${k + 1}</b><b class="d11-t">${esc(before(p))}</b><p class="d11-f">${esc(front)}.</p></div>
        <svg class="d11-pipe" viewBox="0 0 40 140" aria-hidden="true"><path d="M20 128 V18 M8 30 L20 16 L32 30" fill="none" stroke="${P}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${[0, 1, 2].map(j => `<circle data-pk cx="20" cy="${120 - j * 40}" r="9" fill="#97CB10"/>`).join('')}</svg>
        <p class="d11-b">${esc(back)}</p></div>`;
    }).join('')}
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const masks = el.querySelectorAll('[data-mask]');
    const tri = el.querySelector('[data-play]');
    const cols = [...el.querySelectorAll('[data-col]')];
    const ph = el.querySelector('[data-ph]');
    const prog = el.querySelector('[data-prog]');
    const bands = el.querySelectorAll('.d11-band');
    if (!gsap || reduced) return;
    const tl = gsap.timeline({ delay });
    maskUp(tl, masks, 0.1);
    tl.fromTo(tri, { scale: 0.5, opacity: 0, rotation: -30 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.0, ease: EASE.hero, transformOrigin: '40% 50%' }, 0)
      .fromTo(bands, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.9, ease: EASE.move, stagger: 0.1 }, 0.3)
      .fromTo(cols, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: EASE.in, stagger: 0.12, clearProps: 'transform,opacity' }, 0.5);
    // Bucle: la barra avanza (lo que ves) y, al mismo tiempo, el audio sube por cada tubo (lo que lo permite)
    const loops = [gsap.to(tri, { scale: 1.04, duration: 0.09, repeat: -1, repeatDelay: BEAT - 0.18, yoyo: true, ease: 'power2.out' })];
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.6 });
    const total = BEAT * 12, span = COLX[2] + COLW - COLX[0];
    loop.set(ph, { width: 0 }, 0).set(prog, { width: '0%' }, 0)
      .to(ph, { width: span, duration: total, ease: 'none' }, 0)
      .to(prog, { width: '100%', duration: total, ease: 'none' }, 0);
    cols.forEach((c, k) => {
      const pk = c.querySelectorAll('[data-pk]');
      loop.add(() => cols.forEach((x, j) => x.classList.toggle('on', j === k)), (total * k) / 3 + 0.05);
      loop.fromTo(pk, { attr: { cy: 128 }, opacity: 1 }, { attr: { cy: 22 }, opacity: 0.25, duration: BEAT * 1.1, ease: 'none', stagger: { each: BEAT * 0.37, repeat: k === 2 ? 5 : 2 } }, (total * k) / 3);
    });
    loop.to({}, { duration: 0.6 }, total);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});
// ───────────────────────── 12 · Calidad ─────────────────────────
export const quality = (E) => ({
  ...base(E), theme: 'paper', focus: [900, 520],
  world: { mode: 'checker', accent: 'bone2', rings: 0.3, density: 5, speed: -0.06, warp: 0.6, center: [0, 0], fade: [0.6, 1.3], floor: 0 },
  html: `
    ${band('stripes red', 'right:-60px;top:-40px;width:560px;height:150px;rotate:-6deg')}
    ${head(E, { width: 1150 })}
    ${[0, 1].map(k => `<div class="d12-row" style="top:${[380, 560][k]}px">
      <div class="d12-lab"><b>${['Lo que esperabas', 'Lo que pasó'][k]}</b><span>${['Que sonara al instante', 'Tuviste que esperar'][k]}</span></div>
      <i class="d12-btn">▶</i>
      ${k ? `<svg class="d12-spin" data-spin viewBox="-30 -30 60 60"><circle r="22" fill="none" stroke="#E0DED6" stroke-width="7"/><path d="M0 -22 A22 22 0 0 1 22 0" fill="none" stroke="#FF4834" stroke-width="7" stroke-linecap="round"/></svg>` : ''}
      <svg class="d12-wave" data-w${k} style="left:${k ? 880 : 560}px;width:${k ? 780 : 1100}px" viewBox="0 0 ${k ? 780 : 1100} 94" preserveAspectRatio="none"><path d="${Array.from({ length: (k ? 780 : 1100) / 10 + 1 }, (_, i) => `${i ? "L" : "M"}${i * 10} ${(47 + Math.sin(i * 0.42) * Math.cos(i * 0.07) * 36).toFixed(1)}`).join(" ")}" fill="none" stroke="#232323" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/></svg></div>`).join('')}
    <div class="d12-gap" data-gap><i></i></div>
    <b class="d12-gl" data-gl>La espera se siente</b>
    ${E.points.map((p, k) => `<div class="d12-q" data-q style="left:${[128, 960][k]}px"><i data-box><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" ${ST(K, 3.4)}/></svg></i><span>${esc(p)}</span></div>`).join('')}
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const masks = el.querySelectorAll('[data-mask]');
    const w0 = el.querySelector('[data-w0] path'), w1 = el.querySelector('[data-w1] path');
    const L0 = w0.getTotalLength(), L1 = w1.getTotalLength();
    const spin = el.querySelector('[data-spin]');
    const gap = el.querySelector('[data-gap]'), gl = el.querySelector('[data-gl]');
    const qs = [...el.querySelectorAll('[data-q]')];
    const rows = el.querySelectorAll('.d12-row');
    if (!gsap || reduced) { qs.forEach(q => q.classList.add('on')); return; }
    const tl = gsap.timeline({ delay });
    bandIn(tl, el.querySelector('[data-band]'), 0, 'right');
    maskUp(tl, masks, 0.1);
    tl.fromTo(rows, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: EASE.in, stagger: 0.12, clearProps: 'transform,opacity' }, 0.3)
      .fromTo(qs, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE.in, stagger: 0.1, clearProps: 'transform,opacity' }, 0.6);
    const loops = [gsap.to(spin, { rotation: 360, duration: 0.9, ease: 'none', repeat: -1, transformOrigin: '50% 50%' })];
    // Bucle: los dos tocan Play al mismo tiempo. Arriba suena de inmediato; abajo carga y suena tarde. El hueco = la espera.
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.4 });
    loop.add(() => { qs.forEach(q => q.classList.remove('on')); gl.classList.remove('on'); }, 0)
      .set(w0, { strokeDasharray: L0, strokeDashoffset: L0 }, 0).set(w1, { strokeDasharray: L1, strokeDashoffset: L1 }, 0).set(gap, { scaleX: 0 }, 0).set(spin, { opacity: 1 }, 0)
      .to(w0, { strokeDashoffset: 0, duration: BEAT * 4, ease: 'none' }, BEAT * 0.5)
      .to(gap, { scaleX: 1, duration: BEAT * 2.4, ease: 'none' }, BEAT * 0.5)
      .add(() => gl.classList.add('on'), BEAT * 2.9)
      .to(spin, { opacity: 0, duration: 0.2 }, BEAT * 2.9)
      .to(w1, { strokeDashoffset: 0, duration: BEAT * 2.8, ease: 'none' }, BEAT * 3)
      .add(() => qs[0].classList.add('on'), BEAT * 6)
      .add(() => qs[1].classList.add('on'), BEAT * 7.5)
      .to({}, { duration: 0.01 }, BEAT * 11);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});

// ───────────────────────── 13 · Métricas ─────────────────────────
// La sesión: espera al inicio (sin barras), audio, un corte, audio hasta el final
const SEG = (i) => (i < 5 ? 0 : (i > 36 && i < 43 ? 0 : 20 + Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.27)) * 80));
export const metrics = (E) => ({
  ...base(E), theme: 'lime', focus: [1500, 780],
  world: { mode: 'rings', accent: 'ink', rings: 0.22, center: [1, 1], density: 12, speed: 0.08, warp: 0.04, fade: [0.2, 0.55], floor: 0, base: 0.4 },
  html: `
    ${head(E, { width: 1200 })}
    <b class="d13-tl" data-mask>Una sesión de escucha</b>
    <div class="d13-track" data-track>${Array.from({ length: 76 }, (_, i) => `<i style="height:${SEG(i).toFixed(1)}%"></i>`).join('')}</div>
    <i class="d13-ph" data-ph></i>
    ${[['¿Arrancó?', 150], ['¿Cuánto tardó?', 250], ['¿Hubo cortes?', 1040]].map(([t, x], k) => `<div class="d13-pin p${k}" data-pin style="left:${x}px"><i></i><b>${t}</b></div>`).join('')}
    
    ${E.points.map((p, k) => `<div class="d13-ind" data-ind style="top:${700 + k * 86}px"><i>${k + 1}</i><div><b>${esc(before(p))}</b><span>${esc(after(p))}</span></div></div>`).join('')}
    <span class="d13-end" data-mask>Al final</span>
    ${slab('¿Te sirvió?', { color: K, size: 104, style: 'left:1080px;top:774px' })}
    ${scribble(['M1000 905 C 1030 950, 1070 940, 1092 900', 'M1076 904 L1094 897 L1097 917'], { color: K, width: 4, cls: 'd13-ar' })}
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const word = el.querySelector('[data-slab]');
    const masks = el.querySelectorAll('[data-mask]');
    const tbars = [...el.querySelectorAll('[data-track] i')];
    const pins = [...el.querySelectorAll('[data-pin]')];
    const inds = [...el.querySelectorAll('[data-ind]')];
    const ph = el.querySelector('[data-ph]');
    const ar = el.querySelectorAll('.d13-ar path');
    if (!gsap || reduced) { splitChars(word); return; }
    const tl = gsap.timeline({ delay });
    maskUp(tl, masks, 0.05);
    tl.fromTo(tbars, { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: EASE.in, stagger: 0.008 }, 0.2)
      .fromTo(pins, { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: EASE.hero, stagger: 0.12 }, 0.7)
      .fromTo(inds, { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: EASE.in, stagger: 0.1, clearProps: 'transform,opacity' }, 0.6);
    const chars = slabIn(tl, word, 0.8);
    drawIn(gsap, tl, ar[0], 1.4, 0.4); drawIn(gsap, tl, ar[1], 1.8, 0.12);
    const loops = [];
    tl.add(() => loops.push(...slabBreathe(gsap, chars)), 2);
    // Bucle: el cabezal recorre la sesión; en cada marca se enciende su indicador; al final, «¿Te sirvió?»
    const X = (x) => x, at = [150, 250, 1040, 1788];
    const loop = gsap.timeline({ repeat: -1, delay: delay + 2 });
    const lit = (k) => { pins.forEach((p, j) => p.classList.toggle('on', j === k)); inds.forEach((p, j) => p.classList.toggle('on', j === Math.min(k, 2) && k >= 0 && (k < 2 ? j === k : true))); };
    loop.add(() => { lit(-1); inds.forEach(i => i.classList.remove('on')); word.classList.remove('on'); }, 0).set(ph, { left: X(128) }, 0)
      .to(ph, { left: X(at[0]), duration: BEAT * 0.6, ease: 'none' }, 0)
      .add(() => { pins.forEach((p, j) => p.classList.toggle('on', j === 0)); inds.forEach((p, j) => p.classList.toggle('on', j === 0)); }, BEAT * 0.6)
      .to(ph, { left: X(at[1]), duration: BEAT * 1, ease: 'none' }, BEAT * 1.2)
      .add(() => { pins.forEach((p, j) => p.classList.toggle('on', j === 1)); inds.forEach((p, j) => p.classList.toggle('on', j === 1)); }, BEAT * 2.2)
      .to(ph, { left: X(at[2]), duration: BEAT * 3, ease: 'none' }, BEAT * 2.6)
      .add(() => { pins.forEach((p, j) => p.classList.toggle('on', j === 2)); }, BEAT * 5.6)
      .to(ph, { left: X(at[3]), duration: BEAT * 3, ease: 'none' }, BEAT * 6.2)
      .add(() => { pins.forEach(p => p.classList.remove('on')); inds.forEach((p, j) => p.classList.toggle('on', j === 2)); word.classList.add('on'); }, BEAT * 9.2)
      .fromTo(word, { rotation: 0 }, { rotation: -3, duration: 0.15, yoyo: true, repeat: 3, transformOrigin: '50% 50%' }, BEAT * 9.2)
      .to({}, { duration: 0.01 }, BEAT * 13);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});
