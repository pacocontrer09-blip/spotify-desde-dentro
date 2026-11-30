// 03 · Leonardo · DISEÑO WRAPPED
// Spotify al centro; anillos rosas TENUES con una onda brillante que sale al ritmo (112 bpm × 2).
// Seis actores como calcomanías planas orbitan en una elipse inclinada (2.5D: atrás = más chicas).
// Bucle: un actor falla, su línea se corta en rojo, todo se apaga y aparece «Si uno falla, fallan todos».
import { splitChars, BEAT, EASE, DUR, maskIn, kick } from '../js/wr.js';
import { logo } from '../js/logos.js';

const HUB = [1350, 548], RX = 365, RY = 300;
const actors = [
  ['Artistas y creadores', 'ponen la música', -3],
  ['Sellos y distribuidoras', 'la suben al catálogo', 2],
  ['Titulares de derechos', 'autorizan que se use', -2],
  ['Oyentes', 'ponen su atención y dicen qué les gusta', 3],
  ['Anunciantes', 'pagan por llegar a ti', -4],
  ['Socios tecnológicos', 'hacen que suene en tu celular o bocina', 2],
];

export default {
  title: 'Todo está relacionado',
  topic: 'Ecosistema de servicios',
  focus: [1350, 548],
  speaker: 'Leonardo',
  time: '1:00',
  theme: 'ink',
  source: 'Manual pp. 8–9 · Elaboración propia',
  world: { accent: 'pink', rings: 1, center: [HUB[0] / 1920, 1 - HUB[1] / 1080], hole: 0.118, density: 11, speed: 0.12,
           warp: 0.5, fade: [0.2, 0.62], floor: 0, base: 0.2, pulse: BEAT * 4 },
  html: `
    <svg class="eco-lines" data-lines viewBox="0 0 1920 1080">${actors.map(() => '<line/>').join('')}</svg>
    <div class="eco-hub" data-hub style="left:${HUB[0] - 120}px;top:${HUB[1] - 120}px">${logo('spotify', '#232323', 58)}<b>Spotify</b><span>coordina</span></div>
    ${actors.map(([n, a, r]) => `<div class="eco-node" data-node style="--tilt:${r}deg"><b>${n}</b><span>${a}</span></div>`).join('')}
    <p class="eco-alert" data-alert style="left:${HUB[0]}px;top:${HUB[1] + 400}px">Si uno falla, fallan todos</p>

    <div class="abs wr" style="left:128px;top:104px;width:720px">
      <h2 class="wr-hero" data-hero style="font-size:116px;--w:100">
        <span class="ln">Todo está</span>
        <span class="ln">relacionado</span>
      </h2>
      <p class="eco-say" data-block>Para que suene una canción participan muchos. Spotify los coordina, y si uno falla, fallan todos.</p>
      <div class="eco-def" data-block>
        <b>Ecosistema de servicios</b>
        <span>La red de quienes dan y reciben algo, con reglas compartidas.</span>
      </div>
      <div class="eco-frame" data-block>
        <p>Lo analizamos con el marco de Lusch y Nambisan, en tres partes:</p>
        <ol><li class="on">Ecosistema</li><li>Plataforma</li><li>Cocreación</li></ol>
      </div>
    </div>`,
  notes: "Idea en una frase: Para que suene una canción participan muchas personas y empresas que dependen unas de otras.\nExplicación sencilla: Es como un equipo de fútbol: si falla el portero, pierde todo el equipo aunque los demás jueguen bien.\nPalabras técnicas, en simple: Ecosistema de servicios = la red de todos los que aportan algo y reciben algo a cambio, con reglas compartidas.\n\nLO QUE SE DICE:\n«Para que suene una sola canción participan muchos. La artista pone la música. Un sello o una distribuidora la sube al catálogo. Los dueños de los derechos autorizan que se use. Tú, como oyente, pones tu atención, y lo que escuchas le dice a Spotify qué te gusta. Los anunciantes pagan por llegar a ti y los socios tecnológicos hacen que suene en tu celular o tu bocina. Spotify coordina todo, y si uno falla, fallan todos. A esa red de personas y empresas que dan y reciben algo, con reglas compartidas, se le llama ecosistema de servicios. Para analizarlo usamos el marco de Lusch y Nambisan, que tiene tres partes: el ecosistema, la plataforma y la cocreación. Las vamos a ir viendo.»\n\nPARA LA RONDA DE PREGUNTAS:\nDistinguir a los titulares de derechos musicales de los accionistas que escuchan la presentación. Dónde se ve cada parte del marco: ecosistema en 03 y 05; plataforma en 01 (el audio se separa del disco), 07 (reunir catálogo, datos y curaduría) y 09 (funciones conectadas); cocreación en 06.",

  enter(el, { gsap, stage, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const blocks = el.querySelectorAll('[data-block]');
    const nodes = [...el.querySelectorAll('[data-node]')];
    const segs = [...el.querySelectorAll('[data-lines] line')];
    const hub = el.querySelector('[data-hub]');
    const alert = el.querySelector('[data-alert]');
    const st = { a: 0.35, open: reduced || !gsap ? 1 : 0 };

    // Cada actor en la elipse; z (profundidad) da tamaño y orden. Las calcomanías conservan su inclinación.
    const place = () => {
      nodes.forEach((n, k) => {
        const ang = st.a + (k / nodes.length) * Math.PI * 2 - Math.PI / 2;
        const z = (Math.sin(ang) + 1) / 2;
        const r = st.open;
        const x = HUB[0] + Math.cos(ang) * RX * r, y = HUB[1] + Math.sin(ang) * RY * r;
        n.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) rotate(var(--tilt)) scale(${((0.88 + z * 0.16) * (0.6 + 0.4 * r)).toFixed(3)})`;
        n.style.zIndex = String(10 + Math.round(z * 10));
        segs[k].setAttribute('x1', HUB[0]); segs[k].setAttribute('y1', HUB[1]);
        segs[k].setAttribute('x2', x.toFixed(1)); segs[k].setAttribute('y2', y.toFixed(1));
      });
    };
    place();
    if (!gsap || reduced) return;

    const w = stage.world;
    const tick = (t, dt) => { st.a += dt * 0.00009; place(); }; // una vuelta ≈ 70 s: se nota que gira, no marea
    gsap.ticker.add(tick);

    // Hoja de tiempos: 1) Spotify y la onda (héroe) · 2) el título · 3) actores salen del centro · 4) texto en bloque
    const tl = gsap.timeline({ delay });
    tl.fromTo(w.uRadius, { value: 0 }, { value: 2.5, duration: 2.2, ease: EASE.in }, 0)
      .from(hub, { scale: 0.6, opacity: 0, duration: DUR.hero, ease: EASE.hero }, 0)
      .from(lines, { yPercent: 115, duration: DUR.hero, ease: EASE.in, stagger: 0.08 }, 0.15)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: EASE.in, stagger: 0.012 }, 0.15)
      .to(st, { open: 1, duration: 1.3, ease: EASE.move }, 0.35)
      .fromTo(nodes, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05, clearProps: 'opacity' }, 0.45)
      .fromTo(segs, { opacity: 0 }, { opacity: 1, duration: 0.5, clearProps: 'opacity' }, 0.9);
    maskIn(tl, blocks, 0.75, { stagger: 0.12 });

    const loops = [kick(gsap, hub, { amount: 0.05, every: 2 })];
    // Falla: cada 4 compases un actor distinto se cae
    let who = 0;
    const fail = gsap.timeline({ repeat: -1, delay: delay + 3.4, repeatDelay: BEAT * 8, onRepeat: () => { who = (who + 1) % nodes.length; } });
    fail.add(() => { nodes[who].classList.add('down'); segs[who].classList.add('cut'); el.classList.add('eco-fail'); }, 0)
        .to(w.uAmount, { value: 0.15, duration: 0.25, ease: 'power2.out' }, 0)
        .fromTo(alert, { opacity: 0, y: 14, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: EASE.in }, 0.1)
        .to(alert, { opacity: 0, y: -8, duration: 0.25, ease: 'power2.in' }, BEAT * 4 - 0.25)
        .add(() => { nodes[who].classList.remove('down'); segs[who].classList.remove('cut'); el.classList.remove('eco-fail'); }, BEAT * 4)
        .to(w.uAmount, { value: 1, duration: 0.7, ease: EASE.in }, BEAT * 4);
    return () => { gsap.ticker.remove(tick); tl.kill(); fail.kill(); loops.forEach(l => l.kill()); w.uAmount.value = 1; };
  },
};
