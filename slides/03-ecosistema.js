// 04 (archivo 03) · Leonardo · ECOSISTEMA · versión «sprint» de Wrapped 2025
// Sin tarjetas ni sombras: cada actor es una COLUMNA de círculos de línea fina con su ícono en la cabeza
// (como el sprint de artistas de Wrapped). Spotify arriba, unido a cada columna por una línea fina.
// Las columnas suben y bajan en ola. Falla: la columna de un actor se desploma en rojo y las demás caen
// en dominó; aparece en tipografía gigante «Si uno falla, fallan todos». Un solo acento: rosa.
import { splitChars, BEAT, EASE } from '../js/wr.js';
import { logo } from '../js/logos.js';

const BASE = 790, X0 = 912, DX = 172, TOP = [1342, 196];
const ST = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const I = {
  mic: `<rect x="9" y="3" width="6" height="11" rx="3" ${ST}/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" ${ST}/>`,
  up: `<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M4 14v6h16v-6" ${ST}/>`,
  doc: `<path d="M6 3h8l4 4v14H6z M14 3v4h4" ${ST}/><circle cx="12" cy="13.5" r="2.6" ${ST}/><path d="M10.6 16l-.8 3.5 2.2-1 2.2 1-.8-3.5" ${ST}/>`,
  ear: `<path d="M4.5 15a7.5 7.5 0 0 1 15 0" ${ST}/><rect x="3.5" y="14" width="4" height="6.5" rx="1.6" ${ST}/><rect x="16.5" y="14" width="4" height="6.5" rx="1.6" ${ST}/>`,
  mega: `<path d="M3.5 10h3.5L16 5v14l-9-5H3.5zM7 14l1.4 5.5h2.6L9.6 14M19 9.5a3.5 3.5 0 0 1 0 5" ${ST}/>`,
  dev: `<rect x="3" y="5" width="7.5" height="14" rx="1.8" ${ST}/><rect x="13" y="3" width="8" height="18" rx="1.8" ${ST}/><circle cx="17" cy="14" r="2.4" ${ST}/>`,
};
const A = [ // nombre, aporte, ícono, color de línea, círculos de la columna
  ['Artistas y creadores', 'ponen la música', 'mic', '#97CB10', 6],
  ['Sellos y distribuidoras', 'la suben al catálogo', 'up', '#A99BFF', 5],
  ['Titulares de derechos', 'autorizan que se use', 'doc', '#FFD84D', 4],
  ['Oyentes', 'ponen su atención y dicen qué les gusta', 'ear', '#FF6FB5', 7],
  ['Anunciantes', 'pagan por llegar a ti', 'mega', '#FF4834', 3],
  ['Socios tecnológicos', 'hacen que suene en tu celular o bocina', 'dev', '#EFF0EB', 5],
];
const STEP = 40; // separación vertical entre círculos (se enciman, como en Wrapped)

export default {
  title: 'Todo está relacionado',
  topic: 'Ecosistema de servicios',
  focus: [1342, 196],
  speaker: 'Leonardo',
  time: '1:00',
  theme: 'ink',
  source: 'Manual pp. 8–9 · Elaboración propia',
  world: { mode: 'bars', accent: 'paper', rings: 0.05, density: 7, speed: 0.04, center: [0.72, 0.45], fade: [0.15, 0.7], floor: 0 },
  html: `
    <svg class="sp3-strings" data-strings viewBox="0 0 1920 1080">${A.map((a, k) => `<line x1="${TOP[0]}" y1="${TOP[1] + 70}" x2="${X0 + k * DX}" y2="${BASE - (a[4] - 1) * STEP - 52}"/>`).join('')}</svg>
    <div class="sp3-top" data-top style="left:${TOP[0] - 70}px;top:${TOP[1] - 70}px">${logo('spotify', '#EFF0EB', 140)}</div>
    <p class="sp3-top-k" data-topk style="left:${TOP[0] + 92}px;top:${TOP[1] - 30}px">Spotify<br>coordina</p>
    ${A.map(([n, a, ic, col, h], k) => `<div class="sp3-col" data-col style="left:${X0 + k * DX}px;--c:${col}">
        ${Array.from({ length: h - 1 }, (_, j) => `<i class="sp3-dot" style="top:${BASE - j * STEP - 32}px"></i>`).join('')}
        <div class="sp3-head" style="top:${BASE - (h - 1) * STEP - 52}px"><svg viewBox="0 0 24 24">${I[ic]}</svg></div>
        <div class="sp3-lbl"><b>${n}</b><span>${a}</span></div>
      </div>`).join('')}
    <p class="sp3-shout" data-shout>Si uno falla,<br>fallan todos.</p>

    <div class="abs wr" style="left:128px;top:112px;width:640px">
      <h2 class="wr-hero" data-hero style="font-size:136px;--w:118;line-height:0.84">
        <span class="ln">Todo</span>
        <span class="ln">está</span>
        <span class="ln">relacio-</span>
        <span class="ln">nado</span>
      </h2>
      <p class="sp3-p" data-block>Para que suene una canción participan muchos. Spotify los coordina, y si uno falla, fallan todos.</p>
      <p class="sp3-p sp3-def" data-block><b>Ecosistema de servicios:</b> la red de quienes dan y reciben algo, con reglas compartidas.</p>
      <p class="sp3-p sp3-small" data-block>Lo analizamos con el marco de Lusch y Nambisan: <b>ecosistema</b>, plataforma y cocreación.</p>
    </div>`,
  notes: "Idea en una frase: Para que suene una canción participan muchas personas y empresas que dependen unas de otras.\nExplicación sencilla: Es como un equipo de fútbol: si falla el portero, pierde todo el equipo aunque los demás jueguen bien.\nPalabras técnicas, en simple: Ecosistema de servicios = la red de todos los que aportan algo y reciben algo a cambio, con reglas compartidas.\n\nLO QUE SE DICE:\n«Para que suene una sola canción participan muchos. La artista pone la música. Un sello o una distribuidora la sube al catálogo. Los dueños de los derechos autorizan que se use. Tú, como oyente, pones tu atención, y lo que escuchas le dice a Spotify qué te gusta. Los anunciantes pagan por llegar a ti y los socios tecnológicos hacen que suene en tu celular o tu bocina. Spotify coordina todo, y si uno falla, fallan todos. A esa red de personas y empresas que dan y reciben algo, con reglas compartidas, se le llama ecosistema de servicios. Para analizarlo usamos el marco de Lusch y Nambisan, que tiene tres partes: el ecosistema, la plataforma y la cocreación. Las vamos a ir viendo.»\n\nPARA LA RONDA DE PREGUNTAS:\nDistinguir a los titulares de derechos musicales de los accionistas que escuchan la presentación. Dónde se ve cada parte del marco: ecosistema en 03 y 05; plataforma en 01 (el audio se separa del disco), 07 (reunir catálogo, datos y curaduría) y 09 (funciones conectadas); cocreación en 06.",

  enter(el, { gsap, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const blocks = el.querySelectorAll('[data-block]');
    const cols = [...el.querySelectorAll('[data-col]')];
    const strings = [...el.querySelectorAll('[data-strings] line')];
    const top = el.querySelector('[data-top]'), topk = el.querySelector('[data-topk]');
    const shout = el.querySelector('[data-shout]');
    if (!gsap || reduced) return;
    const parts = cols.map(c => ({ dots: [...c.querySelectorAll('.sp3-dot')], head: c.querySelector('.sp3-head'), lbl: c.querySelector('.sp3-lbl') }));

    // Entrada en bloque (como Wrapped): todo el título sube junto; las columnas CRECEN desde la base, círculo por círculo
    const tl = gsap.timeline({ delay });
    tl.from(lines, { yPercent: 110, duration: 0.9, ease: EASE.in }, 0)
      .fromTo(chars, { '--w': 70 }, { '--w': 118, duration: 1.1, ease: EASE.in }, 0)
      .from(blocks, { yPercent: 40, opacity: 0, duration: 0.8, ease: EASE.in }, 0.35)
      .from([top, topk], { y: -40, opacity: 0, duration: 0.8, ease: EASE.in }, 0.2);
    parts.forEach((p, k) => {
      const t = 0.4 + k * 0.07;
      tl.from(p.dots, { scale: 0.2, opacity: 0, duration: 0.35, ease: EASE.in, stagger: 0.05 }, t)
        .from(p.head, { y: 60, opacity: 0, duration: 0.6, ease: EASE.in }, t + p.dots.length * 0.05)
        .from(p.lbl, { opacity: 0, duration: 0.5 }, t + 0.4);
    });
    tl.fromTo(strings, { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.04 }, 1.0);

    // Ola: las cabezas suben y bajan un poco, desfasadas, al pulso (sin rebotes)
    const wave = gsap.to(parts.map(p => p.head), { y: -14, duration: BEAT * 2, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: BEAT / 3, repeat: -1, yoyo: true }, delay: delay + 1.6 });

    // Falla en dominó, cada 12 tiempos un actor distinto
    let who = 0;
    const fall = (k, red) => gsap.to([...parts[k].dots, parts[k].head], { y: (i, t) => BASE - parseFloat(t.style.top) - 30, opacity: red ? 1 : 0.25, duration: 0.5, ease: 'power3.in', stagger: { each: 0.03, from: 'end' } });
    const rise = (k) => gsap.to([...parts[k].dots, parts[k].head], { y: 0, opacity: 1, duration: 0.7, ease: EASE.in, stagger: 0.04 });
    const fail = gsap.timeline({ repeat: -1, delay: delay + 4, repeatDelay: BEAT * 12, onRepeat: () => { who = (who + 1) % cols.length; } });
    fail.add(() => { wave.pause(); cols[who].classList.add('down'); fall(who, true); }, 0)
        .add(() => cols.forEach((c, k) => k !== who && gsap.delayedCall(((k - who + 6) % 6) * 0.1, () => { c.classList.add('stall'); fall(k, false); })), 0.45)
        .to(strings, { opacity: 0.12, duration: 0.3 }, 0.45)
        .to(top, { opacity: 0.25, duration: 0.3 }, 0.45)
        .fromTo(shout, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: EASE.in }, 0.9)
        .to(shout, { yPercent: -30, opacity: 0, duration: 0.35, ease: 'power2.in' }, BEAT * 6)
        .add(() => { cols.forEach((c, k) => { c.classList.remove('down', 'stall'); gsap.delayedCall(k * 0.06, () => rise(k)); }); }, BEAT * 6 + 0.2)
        .to(strings, { opacity: 1, duration: 0.5 }, BEAT * 6 + 0.4)
        .to(top, { opacity: 1, duration: 0.5 }, BEAT * 6 + 0.4)
        .add(() => wave.resume(), BEAT * 6 + 1.2);
    return () => { tl.kill(); wave.kill(); fail.kill(); };
  },
};
