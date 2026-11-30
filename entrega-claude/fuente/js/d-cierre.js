// 19–23 · kit Wrapped 2025. Un tipo de tarjeta distinto por diapositiva; texto de Leo palabra por palabra.
//  19 privacy · carbón + rosa · interruptor gigante + panel de ajustes (se revela la actividad, el cursor encuentra el ajuste)
//  20 voice   · hueso + rojo   · onda original vs. imitación con sello + ruta Reportar → Revisar → Informar cronometrada
//  21 outside · lila pleno     · dos mitades: entrar a un mundo / agregar una capa + piloto de portada impresa
//  22 access  · hueso + verde  · audio y transcripción sincronizados + lector de pantalla que salta de buscar a reproducir
//  23 impact  · carbón + rojo  · «55 542» gigante + prueba: baja el impacto por hora, la reproducción sigue igual
import { BEAT, EASE, splitChars } from './wr.js';
import { slab, band, grain, scribble, slabIn, slabBreathe, drawIn, bandIn, esc, before, after, head, maskUp, cover } from './kit.js';

const K = '#232323', P = '#EFF0EB';
const ST = (c = K, w = 4) => `fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const I = (p, c = K, w = 4) => `<svg viewBox="0 0 48 48" aria-hidden="true">${p.replace(/\$S/g, ST(c, w))}</svg>`;
const base = (E) => ({ title: E.title, topic: E.topic, speaker: E.speaker, time: E.time, source: E.source, notes: [E.lead, ...E.points, E.topic, E.source].join('\n\n') });
const num = (n) => `<i class="c-n">${n}</i>`;

// ───────────────────────── 19 · Privacidad ─────────────────────────
const EYE = '<path d="M4 24c6-10 14-15 20-15s14 5 20 15c-6 10-14 15-20 15S10 34 4 24z" $S/><circle cx="24" cy="24" r="6" $S/>';
const GEAR = '<circle cx="24" cy="24" r="7" $S/><path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4" $S/>';
export const privacy = (E) => ({
  ...base(E), theme: 'ink', focus: [1370, 520],
  world: { mode: 'rings', accent: 'ink2', rings: 0.5, center: [330 / 1920, 1 - 700 / 1080], density: 10, speed: 0.1, warp: 0.2, fade: [0.15, 0.4], floor: 0, base: 0.5 },
  html: `
    ${head(E, { width: 760, size: 52 })}
    <div class="c19-tog" data-tog><i></i></div>
    <div class="c19-panel" data-panel>
      <b class="c19-ph">¿Qué orienta tus sugerencias?</b>
      <div class="c19-row" data-row>${num(1)}<i class="c19-ic">${I(EYE, P)}</i><b>Entender qué actividad se usa</b>
        <div class="c19-act">${[0, 1, 2, 3].map(k => `<span data-act>${cover(k)}</span>`).join('')}</div></div>
      <div class="c19-row" data-row>${num(2)}<i class="c19-ic">${I(GEAR, P)}</i><b>Poder encontrar el ajuste</b><u class="c19-sw" data-sw><i></i></u></div>
      <svg class="c19-cur" data-cur viewBox="0 0 40 40" aria-hidden="true"><path d="M8 4 L32 22 L20 23 L26 36 L21 38 L15 25 L8 32 Z" fill="${P}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/></svg>
    </div>
    <div class="c-steps" style="left:960px;top:830px">
      <p data-st>${num(1)}<span>${esc(E.points[0])}</span></p>
      <p data-st>${num(2)}<span>${esc(E.points[1])}</span></p>
    </div>
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const masks = el.querySelectorAll('[data-mask]'), tog = el.querySelector('[data-tog]'), panel = el.querySelector('[data-panel]');
    const rows = [...el.querySelectorAll('[data-row]')], acts = [...el.querySelectorAll('[data-act]')], sw = el.querySelector('[data-sw]'), cur = el.querySelector('[data-cur]');
    const steps = [...el.querySelectorAll('[data-st]')];
    if (!gsap || reduced) return;
    const tl = gsap.timeline({ delay });
    maskUp(tl, masks, 0.05);
    tl.fromTo(tog, { x: -200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: EASE.in }, 0.2)
      .fromTo(panel, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE.in }, 0.3)
      .fromTo(steps, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: EASE.in, stagger: 0.1, clearProps: 'transform,opacity' }, 0.7);
    const lit = (k) => { rows.forEach((r, j) => r.classList.toggle('on', j === k)); steps.forEach((r, j) => r.classList.toggle('on', j === k)); };
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.4 });
    loop.add(() => { lit(0); acts.forEach(a => a.classList.remove('on')); sw.classList.remove('on'); tog.classList.remove('on'); }, 0)
      .set(cur, { x: 640, y: 40, opacity: 0 }, 0);
    acts.forEach((a, k) => loop.add(() => a.classList.add('on'), BEAT * (0.6 + k * 0.4)));
    loop.add(() => lit(1), BEAT * 3.2)
      .to(cur, { opacity: 1, duration: 0.2 }, BEAT * 3.2)
      .to(cur, { x: 690, y: 290, duration: BEAT * 1.4, ease: EASE.move }, BEAT * 3.3)
      .to(cur, { scale: 0.85, duration: 0.1, yoyo: true, repeat: 1 }, BEAT * 4.8)
      .add(() => { sw.classList.add('on'); tog.classList.add('on'); }, BEAT * 4.9)
      .to(cur, { opacity: 0, duration: 0.3 }, BEAT * 7)
      .to({}, { duration: 0.01 }, BEAT * 11);
    return () => { tl.kill(); loop.kill(); };
  },
});

// ───────────────────────── 20 · Voz ─────────────────────────
const wave = (seed, amp) => Array.from({ length: 71 }, (_, i) => `${i ? 'L' : 'M'}${i * 10} ${(60 + Math.sin(i * 0.5 + seed) * Math.cos(i * 0.13 + seed) * amp).toFixed(1)}`).join(' ');
const FLAG = '<path d="M12 42V6M12 8h22l-5 7 5 7H12" $S/>';
const MAG = '<circle cx="21" cy="21" r="12" $S/><path d="M30 30l12 12" $S/>';
const MAIL = '<rect x="6" y="11" width="36" height="26" rx="3" $S/><path d="M7 13l17 13 17-13" $S/>';
export const voice = (E) => ({
  ...base(E), theme: 'paper', focus: [520, 520],
  world: { mode: 'checker', accent: 'bone2', rings: 0.4, density: 6, speed: 0.08, warp: 0.7, center: [1, 0], fade: [0.6, 1.3], floor: 0 },
  html: `
    ${band('stripes red', 'right:-60px;top:-40px;width:520px;height:130px;rotate:-6deg')}
    ${head(E, { width: 1150, size: 54 })}
    <svg class="c20-waves" viewBox="0 0 700 120" preserveAspectRatio="none" aria-hidden="true">
      <path data-wv d="${wave(0, 46)}" ${ST(K, 7)}/>
      <path data-wv d="${wave(0.35, 44)}" ${ST('#FF4834', 6)} opacity="0.95"/>
    </svg>
    <div class="c20-stamp" data-stamp>Revisar<br>autorización</div>
    <p class="k-p c20-p1" data-mask>${esc(E.points[0])}</p>
    <div class="c20-flow">
      ${[['Reportar', FLAG], ['Revisar', MAG], ['Informar', MAIL]].map(([n, ic], k) => `<div class="c20-stop" data-stop style="left:${k * 300}px"><i>${I(ic, K, 3.6)}</i><b>${n}</b></div>`).join('')}
      ${scribble(['M86 70 H 214', 'M200 58 L216 70 L200 82', 'M386 70 H 514', 'M500 58 L516 70 L500 82'], { color: K, width: 4, cls: 'c20-ar' })}
      <div class="c20-timer"><svg viewBox="0 0 48 48">${'<circle cx="24" cy="26" r="16" $S/><path d="M24 26V16M19 4h10" $S/>'.replace(/\$S/g, ST(K, 4))}</svg><i><b data-time></b></i></div>
    </div>
    <div class="c20-prop" data-mask><span>${esc(before(E.points[1]))}</span><p>${esc(after(E.points[1]))}</p></div>
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const masks = el.querySelectorAll('[data-mask]'), wv = [...el.querySelectorAll('[data-wv]')], stamp = el.querySelector('[data-stamp]');
    const stops = [...el.querySelectorAll('[data-stop]')], time = el.querySelector('[data-time]');
    if (!gsap || reduced) return;
    const tl = gsap.timeline({ delay });
    bandIn(tl, el.querySelector('[data-band]'), 0, 'right');
    maskUp(tl, masks, 0.1);
    const L = wv.map(p => drawIn(gsap, tl, p, 0.3, 1.0));
    tl.fromTo(stops, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: EASE.in, stagger: 0.12 }, 0.6);
    el.querySelectorAll('.c20-ar path').forEach((p, k) => drawIn(gsap, tl, p, 0.9 + k * 0.1, 0.25));
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.6 });
    loop.add(() => stops.forEach(s => s.classList.remove('on')), 0)
      .set(stamp, { opacity: 0, scale: 1.6, rotation: -20 }, 0).set(time, { width: '0%' }, 0)
      .to(stamp, { opacity: 1, scale: 1, rotation: -8, duration: 0.35, ease: 'power3.out' }, BEAT * 0.5)
      .to(time, { width: '100%', duration: BEAT * 6, ease: 'none' }, BEAT * 1.4);
    stops.forEach((s, k) => loop.add(() => stops.forEach((x, j) => x.classList.toggle('on', j <= k)), BEAT * (1.4 + k * 2)));
    loop.to({}, { duration: 0.01 }, BEAT * 11);
    return () => { tl.kill(); loop.kill(); };
  },
});

// ───────────────────────── 21 · Fuera de la app ─────────────────────────
const PORTAL = `<rect x="70" y="30" width="140" height="190" rx="70" ${ST(K, 6)}/><rect x="96" y="58" width="88" height="162" rx="44" fill="${K}"/>
  <path d="M20 220 H 260" ${ST(K, 6)}/><path d="M30 190 l20 -30 l20 30 z M226 196 l14 -22 l14 22 z" fill="${K}"/>`;
export const outside = (E) => ({
  ...base(E), theme: 'lilac', focus: [960, 520],
  world: { mode: 'rings', accent: 'ink', rings: 0.22, center: [0.5, 0.5], density: 9, speed: 0.08, warp: 0.1, fade: [0.15, 0.35], floor: 0, base: 0.4 },
  html: `
    ${head(E, { width: 1400, size: 54 })}
    <div class="c21-half h0">
      <b class="c21-h" data-mask>Entrar a un mundo</b>
      <svg class="c21-art" viewBox="0 0 280 240" aria-hidden="true">${PORTAL}
        <g data-av transform="translate(0 0)"><circle cx="40" cy="150" r="14" fill="${P}" stroke="${K}" stroke-width="5"/><path d="M40 166v34M26 182h28M40 200l-12 18M40 200l12 18" ${ST(K, 5)}/></g></svg>
      <span class="c21-tag">Spotify Island</span>
      <p class="c21-p" data-mask><b>${esc(before(E.points[0]))}</b> ${esc(after(E.points[0]))}</p>
    </div>
    <div class="c21-half h1">
      <b class="c21-h" data-mask>Agregar una capa</b>
      <div class="c21-cam" data-cam><i class="c21-face"></i>${[0, 1, 2, 3, 4].map(k => `<i class="c21-fx f${k}" data-fx>♪</i>`).join('')}<span class="c21-corner"></span></div>
      <span class="c21-tag">Lente de Snapchat</span>
      <p class="c21-p" data-mask><b>${esc(before(E.points[1]))}</b> ${esc(after(E.points[1]))}</p>
    </div>
    <div class="c21-pilot">
      <span class="c21-pt" data-mask>${esc(before(E.points[2]))}</span>
      <div class="c21-print" data-print>${cover(1)}<i class="c21-scan" data-scan></i><u class="c21-play" data-play>▶</u></div>
      <svg class="c21-link" viewBox="0 0 48 48" aria-hidden="true"><path d="M20 28l8-8M17 22l-5 5a6 6 0 0 0 9 9l5-5M31 26l5-5a6 6 0 0 0-9-9l-5 5" ${ST(K, 4)}/></svg>
      <p class="c21-pp" data-mask>${esc(after(E.points[2]))}</p>
    </div>
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const masks = el.querySelectorAll('[data-mask]'), av = el.querySelector('[data-av]'), fx = [...el.querySelectorAll('[data-fx]')];
    const scan = el.querySelector('[data-scan]'), play = el.querySelector('[data-play]'), halves = el.querySelectorAll('.c21-half, .c21-pilot');
    if (!gsap || reduced) return;
    const tl = gsap.timeline({ delay });
    maskUp(tl, masks, 0.05);
    tl.fromTo(halves, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: EASE.in, stagger: 0.12, clearProps: 'transform,opacity' }, 0.2);
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.4 });
    loop.set(av, { x: 0, scale: 1, opacity: 1, transformOrigin: '40px 180px' }, 0).set(fx, { scale: 0, opacity: 0 }, 0).set(scan, { top: '0%', opacity: 0 }, 0).set(play, { scale: 0 }, 0)
      // entrar al mundo: el avatar camina hacia el portal y entra
      .to(av, { x: 100, duration: BEAT * 2, ease: 'none' }, 0.1)
      .to(av, { scale: 0.4, opacity: 0, duration: BEAT * 0.8, ease: 'power2.in' }, BEAT * 2)
      // la capa: aparecen elementos encima de la cámara
      .to(fx, { scale: 1, opacity: 1, duration: 0.4, ease: EASE.hero, stagger: 0.18 }, BEAT * 2.4)
      // piloto: la portada impresa se escanea y abre un adelanto
      .to(scan, { opacity: 1, duration: 0.1 }, BEAT * 5)
      .to(scan, { top: '100%', duration: BEAT * 1.2, ease: 'none' }, BEAT * 5)
      .to(scan, { opacity: 0, duration: 0.1 }, BEAT * 6.2)
      .to(play, { scale: 1, duration: 0.4, ease: EASE.hero }, BEAT * 6.3)
      .to({}, { duration: 0.01 }, BEAT * 11);
    return () => { tl.kill(); loop.kill(); };
  },
});

// ───────────────────────── 22 · Accesibilidad ─────────────────────────
const WORDS = [5, 3, 7, 4, 6, 2, 5, 8, 3, 4, 6, 5, 3, 7, 4];
export const access = (E) => ({
  ...base(E), theme: 'paper', focus: [600, 540],
  world: { mode: 'checker', accent: 'bone2', rings: 0.4, density: 6, speed: -0.08, warp: 0.7, center: [0, 0], fade: [0.6, 1.3], floor: 0 },
  html: `
    ${head(E, { width: 1150, size: 54 })}
    <div class="c22-card" data-card>
      <b class="c22-ct">Un pódcast, dos formas de seguirlo</b>
      <div class="c22-row"><div class="c22-l"><b>Audio</b><span>Escucha el episodio</span></div>
        <div class="c22-wave" data-wave>${Array.from({ length: 40 }, (_, i) => `<i style="height:${(18 + Math.abs(Math.sin(i * 1.3) * Math.cos(i * 0.4)) * 82).toFixed(0)}%"></i>`).join('')}<u data-ph></u></div></div>
      <div class="c22-row"><div class="c22-l"><b>Texto</b><span>Sigue la transcripción cuando está disponible</span></div>
        <div class="c22-txt">${WORDS.map(w => `<i data-w style="width:${w * 14}px"></i>`).join('')}</div></div>
    </div>
    <p class="k-p c22-p1" data-mask>${esc(E.points[0])}</p>
    <div class="c22-sr" data-sr>
      <div class="c22-el e0" data-el><svg viewBox="0 0 48 48">${'<circle cx="21" cy="21" r="12" $S/><path d="M30 30l12 12" $S/>'.replace(/\$S/g, ST(K, 4))}</svg><i></i></div>
      <div class="c22-el e1" data-el>${cover(2)}<i></i><i></i></div>
      <div class="c22-el e2" data-el><b>▶</b></div>
      <i class="c22-focus" data-focus></i>
      <svg class="c22-spk" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 18h8l10-8v28l-10-8H8z" ${ST(K, 4)}/><path data-sw d="M32 18c3 3 3 9 0 12M37 13c6 6 6 16 0 22" ${ST(K, 4)}/></svg>
    </div>
    <p class="k-p c22-p2" data-mask>${esc(E.points[1])}</p>
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const masks = el.querySelectorAll('[data-mask]'), card = el.querySelector('[data-card]'), sr = el.querySelector('[data-sr]');
    const ph = el.querySelector('[data-ph]'), words = [...el.querySelectorAll('[data-w]')], els = [...el.querySelectorAll('[data-el]')], focus = el.querySelector('[data-focus]');
    const sw = el.querySelector('[data-sw]');
    if (!gsap || reduced) return;
    const tl = gsap.timeline({ delay });
    maskUp(tl, masks, 0.05);
    tl.fromTo(card, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: EASE.in }, 0.2)
      .fromTo(sr, { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: EASE.in }, 0.35);
    const loops = [gsap.to(sw, { opacity: 0.2, duration: BEAT / 2, yoyo: true, repeat: -1 })];
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.4 });
    const total = BEAT * 6;
    loop.set(ph, { left: '0%' }, 0).to(ph, { left: '100%', duration: total, ease: 'none' }, 0);
    words.forEach((w, k) => loop.add(() => words.forEach((x, j) => x.classList.toggle('on', j === k)), (total * k) / words.length));
    // lector de pantalla: el foco salta de buscar → resultado → reproducir
    const place = (k) => { const e = els[k]; focus.style.left = (e.offsetLeft - 8) + 'px'; focus.style.top = (e.offsetTop - 8) + 'px'; focus.style.width = (e.offsetWidth + 16) + 'px'; focus.style.height = (e.offsetHeight + 16) + 'px'; };
    loop.add(() => place(0), 0);
    [0, 1, 2].forEach(k => loop.add(() => { place(k); els.forEach((e, j) => e.classList.toggle('on', j === k)); }, BEAT * (0.5 + k * 1.8)));
    loop.to({}, { duration: 0.6 }, total);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});

// ───────────────────────── 23 · Impacto ─────────────────────────
export const impact = (E) => ({
  ...base(E), theme: 'ink', focus: [560, 520],
  world: { mode: 'rings', accent: 'ink2', rings: 0.5, center: [560 / 1920, 1 - 520 / 1080], density: 11, speed: 0.06, warp: 0.15, fade: [0.2, 0.5], floor: 0, base: 0.5 },
  html: `
    ${head(E, { width: 1250, size: 52 })}
    ${slab('55 542', { color: '#FF4834', size: 228, style: 'left:112px;top:330px', cls: 'on-ink' })}
    <b class="c23-unit" data-mask>Toneladas de CO₂ equivalente</b>
    <span class="c23-tag" data-mask>Nube · 2025 · Alcance 3, categoría 1</span>
    <p class="k-p c23-p1" data-mask>${esc(E.points[0])}</p>
    <div class="c23-test" data-test>
      <div class="c23-m"><span>Impacto por hora de audio</span><div class="c23-tr"><i data-imp></i></div><svg class="c23-down" viewBox="0 0 48 48">${'<path d="M24 8v30M12 28l12 12 12-12" $S/>'.replace(/\$S/g, ST('#FF4834', 5))}</svg></div>
      <div class="c23-m"><span>Reproducción</span><div class="c23-play" data-play>${Array.from({ length: 34 }, (_, i) => `<i style="height:${(20 + Math.abs(Math.sin(i * 1.1) * Math.cos(i * 0.3)) * 80).toFixed(0)}%"></i>`).join('')}</div></div>
      <p class="c23-p2">${esc(E.points[1])}</p>
    </div>
    ${grain()}`,
  enter(el, { gsap, reduced, delay }) {
    const word = el.querySelector('[data-slab]'), masks = el.querySelectorAll('[data-mask]'), test = el.querySelector('[data-test]');
    const imp = el.querySelector('[data-imp]'), bars = [...el.querySelectorAll('[data-play] i')];
    if (!gsap || reduced) { splitChars(word); return; }
    const tl = gsap.timeline({ delay });
    maskUp(tl, masks, 0.05);
    const chars = slabIn(tl, word, 0.15);
    tl.fromTo(test, { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.9, ease: EASE.in }, 0.5);
    const loops = [gsap.to(bars, { scaleY: () => 0.4 + Math.random() * 0.6, duration: BEAT / 2, repeat: -1, yoyo: true, repeatRefresh: true, ease: 'sine.inOut', stagger: 0.02 })];
    tl.add(() => loops.push(...slabBreathe(gsap, chars)), 1.6);
    const loop = gsap.timeline({ repeat: -1, delay: delay + 1.6 });
    loop.set(imp, { width: '86%' }, 0).to(imp, { width: '48%', duration: BEAT * 4, ease: EASE.move }, BEAT).to({}, { duration: 0.01 }, BEAT * 9);
    return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); };
  },
});
