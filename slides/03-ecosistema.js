// 03 · Leonardo · DISEÑO WRAPPED
// Spotify al centro como fuente de los anillos (acento rosa). Seis actores orbitan en una elipse inclinada
// (2.5D: los de atrás se ven más chicos). Bucle: un actor falla (rojo), se apagan las conexiones y los
// anillos, y el sistema se recupera. Así se VE «si uno falla, fallan todos».
import { splitChars } from '../js/wr.js';
import { logo } from '../js/logos.js';

const HUB = [1352, 560], RX = 390, RY = 310; // centro de la órbita y radios (px)
const actors = [
  ['Artistas y creadores', 'ponen la música'],
  ['Sellos y distribuidoras', 'la suben al catálogo'],
  ['Titulares de derechos', 'autorizan que se use'],
  ['Oyentes', 'ponen su atención y dicen qué les gusta'],
  ['Anunciantes', 'pagan por llegar a ti'],
  ['Socios tecnológicos', 'hacen que suene en tu celular o bocina'],
];

export default {
  title: 'Todo está relacionado',
  speaker: 'Leonardo',
  time: '1:00',
  theme: 'ink',
  source: 'Manual pp. 8–9 · Elaboración propia',
  world: { accent: 'pink', rings: 1, center: [HUB[0] / 1920, 1 - HUB[1] / 1080], hole: 0.105, density: 10, speed: 0.28, warp: 0.6, fade: [0.22, 0.56], floor: 0.0 },
  html: `
    <svg class="eco-lines" data-lines viewBox="0 0 1920 1080">${actors.map(() => '<line/>').join('')}</svg>
    <div class="eco-hub" data-hub style="left:${HUB[0] - 105}px;top:${HUB[1] - 105}px">${logo('spotify', '#232323', 60)}<b>Spotify</b><span>coordina</span></div>
    ${actors.map(([n, a]) => `<div class="eco-node" data-node><b>${n}</b><span>${a}</span></div>`).join('')}

    <div class="abs wr" style="left:128px;top:108px;width:700px">
      <h2 class="wr-hero" data-hero style="font-size:112px;--w:100">
        <span class="ln">Todo está</span>
        <span class="ln">relacionado</span>
      </h2>
      <p class="eco-say" data-in>Para que suene una canción participan muchos. Spotify los coordina, y si uno falla, fallan todos.</p>
      <div class="eco-def" data-in>
        <b>Ecosistema de servicios</b>
        <span>La red de quienes dan y reciben algo, con reglas compartidas.</span>
      </div>
      <p class="eco-k" data-in>Lo analizamos con el marco de Lusch y Nambisan, en tres partes:</p>
      <div class="eco-parts" data-in><span class="on">Ecosistema</span><span>Plataforma</span><span>Cocreación</span></div>
    </div>`,
  notes: "Idea en una frase: Para que suene una canción participan muchas personas y empresas que dependen unas de otras.\nExplicación sencilla: Es como un equipo de fútbol: si falla el portero, pierde todo el equipo aunque los demás jueguen bien.\nPalabras técnicas, en simple: Ecosistema de servicios = la red de todos los que aportan algo y reciben algo a cambio, con reglas compartidas.\n\nLO QUE SE DICE:\n«Para que suene una sola canción participan muchos. La artista pone la música. Un sello o una distribuidora la sube al catálogo. Los dueños de los derechos autorizan que se use. Tú, como oyente, pones tu atención, y lo que escuchas le dice a Spotify qué te gusta. Los anunciantes pagan por llegar a ti y los socios tecnológicos hacen que suene en tu celular o tu bocina. Spotify coordina todo, y si uno falla, fallan todos. A esa red de personas y empresas que dan y reciben algo, con reglas compartidas, se le llama ecosistema de servicios. Para analizarlo usamos el marco de Lusch y Nambisan, que tiene tres partes: el ecosistema, la plataforma y la cocreación. Las vamos a ir viendo.»\n\nPARA LA RONDA DE PREGUNTAS:\nDistinguir a los titulares de derechos musicales de los accionistas que escuchan la presentación. Dónde se ve cada parte del marco: ecosistema en 03 y 05; plataforma en 01 (el audio se separa del disco), 07 (reunir catálogo, datos y curaduría) y 09 (funciones conectadas); cocreación en 06.",

  enter(el, { gsap, stage, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const ins = el.querySelectorAll('[data-in]');
    const nodes = [...el.querySelectorAll('[data-node]')];
    const segs = [...el.querySelectorAll('[data-lines] line')];
    const hub = el.querySelector('[data-hub]');
    const st = { a: 0, open: reduced || !gsap ? 1 : 0 };

    // Coloca cada actor en la elipse; z (profundidad) controla tamaño, opacidad y orden
    const place = () => {
      nodes.forEach((n, k) => {
        const ang = st.a + (k / nodes.length) * Math.PI * 2 - Math.PI / 2;
        const z = (Math.sin(ang) + 1) / 2;                       // 0 = atrás, 1 = adelante
        const r = st.open;
        const x = HUB[0] + Math.cos(ang) * RX * r, y = HUB[1] + Math.sin(ang) * RY * r;
        const sc = 0.9 + z * 0.18;
        n.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${sc * (0.4 + 0.6 * r)})`;
        n.style.zIndex = String(10 + Math.round(z * 10));
        n.style.setProperty('--depth', (0.62 + z * 0.38).toFixed(3));
        segs[k].setAttribute('x1', HUB[0]); segs[k].setAttribute('y1', HUB[1]);
        segs[k].setAttribute('x2', x.toFixed(1)); segs[k].setAttribute('y2', y.toFixed(1));
      });
    };
    place();
    if (!gsap || reduced) return;

    const w = stage.world;
    const tick = () => { st.a += 0.0016; place(); };
    gsap.ticker.add(tick);
    const tl = gsap.timeline({ delay });
    tl.fromTo(w.uRadius, { value: 0 }, { value: 2.5, duration: 2.2, ease: 'expo.out' }, 0)
      .from(hub, { scale: 0, duration: 0.9, ease: 'back.out(1.7)' }, 0.05)
      .to(st, { open: 1, duration: 1.4, ease: 'expo.out' }, 0.25)
      .from(nodes, { opacity: 0, duration: 0.6, stagger: 0.07 }, 0.3)
      .from(lines, { yPercent: 115, duration: 1.0, ease: 'expo.out', stagger: 0.09 }, 0)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: 'expo.out', stagger: 0.015 }, 0)
      .from(ins, { y: 34, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.09 }, 0.5);

    // Bucle: cada ciclo falla un actor distinto y todo el sistema se apaga un momento
    let who = 0;
    const fail = gsap.timeline({ repeat: -1, delay: delay + 3.2, repeatDelay: 3.4, onRepeat: () => { who = (who + 1) % nodes.length; } });
    fail.add(() => { nodes[who].classList.add('down'); el.classList.add('eco-fail'); }, 0)
        .to(w.uAmount, { value: 0.12, duration: 0.5, ease: 'power2.out' }, 0)
        .add(() => { nodes[who].classList.remove('down'); el.classList.remove('eco-fail'); }, 1.9)
        .to(w.uAmount, { value: 1, duration: 0.9, ease: 'expo.out' }, 1.9);

    return () => { gsap.ticker.remove(tick); tl.kill(); fail.kill(); w.uAmount.value = 1; };
  },
};
