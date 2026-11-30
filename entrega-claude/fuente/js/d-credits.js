// 06 · Leonardo · CRÉDITOS Y REGALÍAS · kit Wrapped 2025 (fondo hueso, acento rosa)
// Lectura: palabra gigante «deja vu» (la canción) → frase → la tarjeta para compartir con la ficha y el dinero.
// Un garabato une la palabra con la ficha. Dentro de la tarjeta, cada rol se enciende junto con SU círculo;
// luego una moneda va de Spotify a titulares y se reparte en tres círculos que cambian de tamaño en cada
// vuelta: lo que recibe cada artista depende de su acuerdo. Texto de Leo palabra por palabra.
import { splitChars, BEAT, EASE, READ } from './wr.js';
import { logo } from './logos.js';
import { slab, band, grain, scribble, slabIn, slabBreathe, drawIn, bandIn } from './kit.js';

const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const after = p => p.includes(' · ') ? p.split(' · ').slice(1).join(' · ') : p;

// Geometría dentro de la tarjeta (640 × 860)
const CX = [150, 320, 490], CY = 664, SIZES = [[112, 66, 86], [70, 112, 62], [88, 74, 112]];
const SPOT = [70, 548], TIT = [372, 548];

export default (E) => {
  const p1 = after(E.points[0]);
  const [p2a, ...p2r] = after(E.points[1]).split('. ');
  const ROLES = [
    ['Composición', 'Incluye a Taylor Swift, Jack Antonoff y St. Vincent'],
    ['Producción', 'Dan Nigro'],
    ['Coros', 'Se acreditan según la ficha'],
  ];
  return {
    title: E.title, topic: E.topic, speaker: E.speaker, time: E.time, source: E.source,
    theme: 'paper',
    focus: [1450, 540],
    world: { mode: 'rings', accent: 'bone2', rings: 1, center: [1450 / 1920, 1 - 540 / 1080], density: 9, speed: 0.08, warp: 0.2, fade: [0.36, 0.62], floor: 0, base: 0.5, pulse: BEAT * 4 },
    html: `
      ${band('corner', 'left:0;top:0;width:190px;height:190px')}
      <div class="abs" style="left:128px;top:196px;width:900px">
        <h2 class="w6-title" data-mask>Quién aparece en los créditos<br>y quién cobra</h2>
        <p class="w6-lead" data-mask>${esc(E.lead)}</p>
      </div>
      ${slab('deja vu', { color: '#FF6FB5', size: 168, style: 'left:120px;top:478px', cls: 'w6-slab' })}
      <span class="w6-by" data-mask>Olivia Rodrigo</span>
      <p class="w6-p1" data-mask>${esc(p1)}</p>
      ${scribble(['M960 760 C 1040 760, 1030 480, 1112 344', 'M1088 348 L1114 340 L1110 368'], { color: '#232323', width: 4, cls: 'w6-link' })}

      <div class="w6-card" data-card>
        ${band('checker', 'left:0;top:0;width:100%;height:80px;position:absolute', 'w6-cband')}
        <b class="w6-ct">Créditos</b>
        <div class="w6-roles">${ROLES.map(([r, d]) => `<div class="w6-role" data-role><span>${r}</span><b>${d}</b></div>`).join('')}</div>
        <i class="w6-rule"></i>
        <p class="w6-p2a" data-in>${esc(p2a)}.</p>
        <div class="w6-spot" style="left:${SPOT[0]}px;top:${SPOT[1]}px">${logo('spotify', '#1ED760', 54)}</div>
        <svg class="w6-flow" viewBox="0 0 640 860" aria-hidden="true">
          <path data-main d="M${SPOT[0] + 40} ${SPOT[1]} L${TIT[0] - 92} ${TIT[1]}"/><path d="M${TIT[0] - 104} ${TIT[1] - 9} L${TIT[0] - 90} ${TIT[1]} L${TIT[0] - 104} ${TIT[1] + 9}"/>
          ${CX.map(x => `<path data-br d="M${TIT[0] - 20} ${TIT[1] + 24} C ${TIT[0] - 20} ${CY - 70}, ${x} ${CY - 110}, ${x} ${CY - 62}"/>`).join('')}
        </svg>
        <b class="w6-tit" data-tit style="left:${TIT[0] - 80}px;top:${TIT[1] - 20}px">Titulares</b>
        ${CX.map((x, k) => `<i class="w6-cir" data-cir style="left:${x}px;top:${CY}px;width:${SIZES[0][k]}px;height:${SIZES[0][k]}px"></i><span class="w6-cl" data-cl style="left:${x}px;top:${CY + 64}px">${ROLES[k][0]}</span>`).join('')}
        <p class="w6-p2r" data-in>${esc(p2r.join('. '))}</p>
        <i class="w6-coin" data-coin></i>${CX.map(() => '<i class="w6-coin s" data-coinb></i>').join('')}
      </div>
      ${grain()}`,
    notes: [E.lead, ...E.points, E.topic, E.source].join('\n\n'),

    enter(el, { gsap, reduced, delay }) {
      const word = el.querySelector('[data-slab]');
      const masks = el.querySelectorAll('[data-mask]');
      const card = el.querySelector('[data-card]');
      const ins = card.querySelectorAll('.w6-ct,.w6-role,.w6-rule,[data-in],.w6-spot,.w6-flow,.w6-tit,.w6-cir,.w6-cl');
      const roles = [...el.querySelectorAll('[data-role]')];
      const cirs = [...el.querySelectorAll('[data-cir]')];
      const cls = [...el.querySelectorAll('[data-cl]')];
      const main = el.querySelector('[data-main]');
      const brs = [...el.querySelectorAll('[data-br]')];
      const coin = el.querySelector('[data-coin]');
      const coinsB = [...el.querySelectorAll('[data-coinb]')];
      const tit = el.querySelector('[data-tit]');
      const link = el.querySelectorAll('.w6-link path');
      const bands = el.querySelectorAll('[data-band]');
      if (!gsap || reduced) { splitChars(word); roles[0].classList.add('on'); return; }

      const tl = gsap.timeline({ delay });
      tl.fromTo(bands[0], { scale: 0.2, transformOrigin: '0 0' }, { scale: 1, duration: 1.0, ease: EASE.in }, 0);
      tl.fromTo(masks, { clipPath: 'inset(0 0 100% 0)', y: 26 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.8, ease: EASE.in, stagger: 0.08, clearProps: 'clipPath' }, 0.1);
      const chars = slabIn(tl, word, 0.25);
      tl.fromTo(card, { x: 260, rotation: 6, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, duration: 1.0, ease: EASE.in }, 0.35);
      bandIn(tl, bands[1], 0.6, 'right');
      tl.fromTo(ins, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: EASE.in, stagger: 0.03, clearProps: 'opacity,transform' }, 0.75);
      drawIn(gsap, tl, link[0], 1.0, 0.7); drawIn(gsap, tl, link[1], 1.65, 0.15);

      const loops = [];
      tl.add(() => loops.push(...slabBreathe(gsap, chars)), 1.5);

      // Bucle que explica: 1) rol ↔ su círculo · 2) la moneda baja y se reparte según el acuerdo
      const along = (node, path, t) => { const p = path.getPointAtLength(t * path.getTotalLength()); node.style.left = p.x + 'px'; node.style.top = p.y + 'px'; };
      const light = k => { roles.forEach((r, j) => r.classList.toggle('on', j === k)); cirs.forEach((c, j) => c.classList.toggle('on', j === k)); cls.forEach((c, j) => c.classList.toggle('on', j === k)); };
      let round = 0;
      const loop = gsap.timeline({ repeat: -1, delay: delay + 1.8 + READ });
      roles.forEach((_, k) => loop.add(() => light(k), k * BEAT * 2));
      const t2 = BEAT * 6, g = { t: 0 };
      loop.add(() => { light(-1); g.t = 0; gsap.set(coin, { opacity: 1, scale: 1 }); }, t2)
        .to(g, { t: 1, duration: BEAT * 1.6, ease: 'power2.inOut', onUpdate: () => along(coin, main, g.t) }, t2)
        .to(coin, { opacity: 0, scale: 0.5, duration: 0.18 }, t2 + BEAT * 1.6)
        .add(() => { tit.classList.add('hit'); setTimeout(() => tit.classList.remove('hit'), 420); }, t2 + BEAT * 1.6)
        .add(() => {
          round = (round + 1) % SIZES.length;
          coinsB.forEach((c, k) => {
            const h = { t: 0 };
            gsap.set(c, { opacity: 1, scale: 1 });
            gsap.to(h, { t: 1, duration: BEAT * 1.8, ease: 'power2.inOut', onUpdate: () => along(c, brs[k], h.t), onComplete: () => {
              gsap.to(c, { opacity: 0, scale: 0.4, duration: 0.18 });
              const s = SIZES[round][k];
              gsap.to(cirs[k], { width: s, height: s, duration: 0.7, ease: EASE.hero });
            } });
          });
        }, t2 + BEAT * 1.7)
        .to({}, { duration: 0.01 }, BEAT * 13);
      return () => { tl.kill(); loop.kill(); loops.forEach(l => l.kill()); gsap.killTweensOf([...cirs, ...coinsB]); };
    },
  };
};
