// 05 (archivo 04) · Leonardo · DISEÑO WRAPPED · Modelo de ingresos (fondo hueso con tablero ondulado)
// Una HISTORIA encadenada que se repite (16 tiempos):
//  1) el calendario de Premium se llena; los días sin usar caducan → sale el pago mensual
//  2) el cabezal llega al anuncio, que destella → sale el pago del anunciante
//  3) los dos pagos llegan a Spotify (golpe) → salen las regalías a los titulares
//  4) las monedas caen en las barras según su participación → sale la parte del artista, según su contrato
// Corrección de contenido: Spotify NO le paga directo al artista; paga a los titulares y el artista recibe de ellos.
import { splitChars, BEAT, EASE, DUR, maskIn } from '../js/wr.js';
import { logo } from '../js/logos.js';

const SP = [960, 600];
const P = {
  premium: 'M 650 470 C 760 470, 770 600, 850 600',
  ads: 'M 650 772 C 760 772, 770 600, 850 600',
  royal: 'M 1070 600 C 1160 600, 1170 468, 1270 468',
  artist: 'M 1530 604 L 1530 664',
};
const ICON = {
  star: '<path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z"/>',
  mega: '<path d="M2.5 9.5h4.5L17 4v16l-10-5.5H2.5z"/><path d="M6.5 14.5l1.6 6.5h3.4L9.8 14.5z"/><path d="M19.5 8.5a4.5 4.5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  license: '<path d="M5 2h10l5 5v15H5z"/><circle cx="12.5" cy="13.5" r="3.4" fill="none" stroke="var(--bg)" stroke-width="2"/><path d="M10.5 17l-1 4.5 3-1.5 3 1.5-1-4.5" fill="var(--bg)"/>',
  mic: '<rect x="8.5" y="2" width="7" height="12" rx="3.5"/><path d="M5 11a7 7 0 0 0 14 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="11" y="17.5" width="2" height="3.5"/><rect x="7.5" y="20.5" width="9" height="2.2" rx="1.1"/>',
};
const ic = (k, bg, fg = '#232323') => `<span class="m-ic" style="--bg:${bg};color:${fg}"><svg viewBox="0 0 24 24" fill="currentColor">${ICON[k]}</svg></span>`;
const days = Array.from({ length: 30 }, () => '<i></i>').join('');
const bars = [86, 58, 40, 26, 16].map(h => `<i style="--h:${h}%"></i>`).join('');
const UNUSED = new Set([3, 8, 12, 13, 19, 24, 26, 29]);

export default {
  title: '¿Quién paga, quién cobra y qué recibe?',
  topic: 'Modelo de ingresos',
  focus: [960, 600],
  speaker: 'Leonardo',
  time: '0:50',
  theme: 'paper',
  source: 'Manual pp. 4–5, 8–9, 16 · Calendario y barras ilustrativos',
  world: { mode: 'checker', accent: 'bone2', rings: 1, density: 6, speed: -0.1, warp: 0.8, center: [0.5, 0.0], fade: [0.35, 1.0], floor: 0 },
  html: `
    <svg class="money-paths" data-paths viewBox="0 0 1920 1080">${Object.entries(P).map(([k, d]) => `<path class="mp" data-p="${k}" d="${d}"/>`).join('')}</svg>
    <div class="m-coins" data-coins></div>
    <p class="m-tag" data-tag style="left:668px;top:500px">pago mensual</p>
    <p class="m-tag" data-tag style="left:668px;top:712px">pago por anuncios</p>
    <p class="m-tag" data-tag style="left:1100px;top:488px">regalías</p>
    <p class="m-tag" data-tag style="left:1556px;top:618px">su parte, según contrato</p>

    <div class="abs wr" style="left:128px;top:84px;width:1300px">
      <h2 class="wr-hero" data-hero style="font-size:74px;--w:100;letter-spacing:-0.03em">
        <span class="ln">¿Quién paga, quién cobra</span>
        <span class="ln">y qué recibe?</span>
      </h2>
    </div>
    <p class="m-col" data-in style="left:128px;top:290px">Entra el dinero</p>
    <p class="m-col" data-in style="left:1270px;top:290px">Sale el dinero</p>

    <div class="m-card" data-card="l" style="left:128px;top:330px;width:522px;height:280px">
      <div class="m-head">${ic('star', '#1ED760')}<b>Premium</b><span>Pagas acceso por mes.</span></div>
      <div class="cal" data-cal>${days}</div>
      <p class="m-note"><b>Caducidad.</b> Este mes usaste 22 de 30 días: los 8 que no usaste se pierden.</p>
    </div>
    <div class="m-card" data-card="l" style="left:128px;top:640px;width:522px;height:248px">
      <div class="m-head">${ic('mega', '#FF4834')}<b>Publicidad</b><span>Escuchas gratis con anuncios.</span></div>
      <div class="adbar" data-adbar><span class="seg">canción</span><span class="seg ad" data-ad>anuncio</span><span class="seg">canción</span><i class="head" data-head></i></div>
      <p class="m-note">Los <b>anunciantes</b> pagan por ese espacio.</p>
    </div>

    <div class="m-hub" data-hub style="left:${SP[0] - 112}px;top:${SP[1] - 112}px">${logo('spotify', '#1ED760', 62)}<b>Spotify</b><span>reparte</span></div>

    <div class="m-card m-red" data-card="r" style="left:1270px;top:330px;width:522px;height:274px">
      <div class="m-head">${ic('license', '#FFD84D')}<b>Regalías</b><span>a los titulares de derechos</span></div>
      <div class="bars-row"><div class="bars" data-bars>${bars}</div><span>más escuchas,<br>mayor parte</span></div>
      <p class="m-note">Según su participación en las reproducciones.</p>
    </div>
    <div class="m-card" data-card="r" style="left:1270px;top:664px;width:522px;height:224px">
      <div class="m-head">${ic('mic', '#97CB10')}<b>Artistas</b></div>
      <p class="m-note" style="margin-top:14px">Reciben su parte del titular, según lo que diga su contrato. El titular y el artista pueden ser distintos.</p>
    </div>`,
  notes: "Idea en una frase: El dinero entra por suscripciones y anuncios, y sale en regalías para los dueños de la música.\nExplicación sencilla: Es como una renta: pagas cada mes por usar algo que no es tuyo; si no lo usas ese mes, igual se te va.\nPalabras técnicas, en simple: Caducidad = lo que no usaste a tiempo no se guarda para después. Regalías = el pago a quien tiene los derechos de una canción.\n\nLO QUE SE DICE:\n«¿Cómo gana dinero? Hay dos entradas. Quien paga Premium compra acceso por mes, y si un mes no lo usa, ese mes se pierde: eso es la caducidad, otra característica de los servicios. Quien usa la versión gratis escucha con anuncios, y los anunciantes pagan por ese espacio. Y hay una salida: Spotify reparte regalías a los dueños de los derechos según su participación en las reproducciones, y los artistas reciben lo que diga su contrato. Nuestra lectura para un inversionista: el catálogo atrae oyentes, los oyentes generan ingresos y los dueños de la música hacen posible tener ese catálogo. Ahora, ¿cómo entra una canción nueva?»\n\nPARA LA RONDA DE PREGUNTAS:\nNo dar porcentajes de ingresos, márgenes ni rentabilidad: el manual no los calcula. Regalías de grabación: se distribuyen por participación en reproducciones elegibles; no hay una tarifa fija por reproducción (manual pp. 9, 16).",

  enter(el, { gsap, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const ins = el.querySelectorAll('[data-in], [data-tag]');
    const cardsL = el.querySelectorAll('[data-card="l"]'), cardsR = el.querySelectorAll('[data-card="r"]');
    const hub = el.querySelector('[data-hub]');
    const paths = Object.fromEntries([...el.querySelectorAll('[data-p]')].map(p => [p.dataset.p, p]));
    const coinsBox = el.querySelector('[data-coins]');
    const cells = [...el.querySelectorAll('[data-cal] i')];
    const head = el.querySelector('[data-head]');
    const adSeg = el.querySelector('[data-ad]');
    const barEls = [...el.querySelectorAll('[data-bars] i')];
    const artistCard = cardsR[1];
    if (!gsap || reduced) { cells.forEach((c, k) => c.classList.add(UNUSED.has(k) ? 'lost' : 'used')); return; }

    // Moneda que viaja por un camino (con «$»), y al llegar dispara lo que sigue
    const coin = (path, cls, dur = 0.9) => {
      const c = document.createElement('div');
      c.className = `m-coin ${cls}`; c.textContent = '$'; coinsBox.appendChild(c);
      const len = path.getTotalLength(), o = { u: 0 };
      return gsap.timeline({ onComplete: () => c.remove() })
        .fromTo(c, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.15 }, 0)
        .to(o, { u: 1, duration: dur, ease: EASE.move, onUpdate: () => {
          const pt = path.getPointAtLength(o.u * len);
          c.style.left = pt.x + 'px'; c.style.top = pt.y + 'px';
        } }, 0)
        .to(c, { scale: 0.5, opacity: 0, duration: 0.15 }, dur - 0.1);
    };
    const flash = (t, cls = 'hit') => { t.classList.remove(cls); void t.offsetWidth; t.classList.add(cls); };

    Object.values(paths).forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
    const tl = gsap.timeline({ delay });
    tl.from(lines, { yPercent: 115, duration: DUR.hero, ease: EASE.in, stagger: 0.08 }, 0)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: EASE.in, stagger: 0.01 }, 0)
      .fromTo(hub, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: DUR.hero, ease: EASE.hero }, 0)
      .fromTo(cardsL, { clipPath: 'inset(0% 100% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 0.9, ease: EASE.move, stagger: 0.1, clearProps: 'clipPath' }, 0.2)
      .to([paths.premium, paths.ads], { strokeDashoffset: 0, duration: 0.7, ease: EASE.move }, 0.6)
      .to(paths.royal, { strokeDashoffset: 0, duration: 0.6, ease: EASE.move }, 0.9)
      .fromTo(cardsR, { clipPath: 'inset(0% 0% 0% 100% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 0.9, ease: EASE.move, stagger: 0.12, clearProps: 'clipPath' }, 0.8)
      .to(paths.artist, { strokeDashoffset: 0, duration: 0.4, ease: EASE.move }, 1.4)
      .from(barEls, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.8, ease: EASE.in, stagger: 0.06 }, 1.2)
      .fromTo(ins, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.05 }, 1.1);

    // La historia en bucle (16 tiempos ≈ 8.6 s)
    const story = gsap.timeline({ repeat: -1, delay: delay + 1.6 });
    // 1) calendario: se llena, caducan los días sin usar
    story.add(() => cells.forEach(c => { c.className = ''; gsap.set(c, { y: 0, opacity: 1, rotation: 0 }); }), 0);
    cells.forEach((c, k) => story.add(() => c.classList.add(UNUSED.has(k) ? 'skip' : 'used'), 0.1 + k * 0.05));
    story.add(() => cells.forEach((c, k) => UNUSED.has(k) && c.classList.add('lost')), 1.7)
         .to(cells.filter((_, k) => UNUSED.has(k)), { y: 22, rotation: () => gsap.utils.random(-40, 40), opacity: 0, duration: 0.6, ease: 'power2.in', stagger: 0.04 }, 2.0)
         .add(() => coin(paths.premium, 'c-in'), 2.1);
    // 2) el cabezal recorre la barra; al pisar el anuncio, destella y sale el pago del anunciante
    story.fromTo(head, { left: '0%' }, { left: '100%', duration: BEAT * 6, ease: 'none' }, 0.2)
         .add(() => { flash(adSeg); coin(paths.ads, 'c-in'); }, 0.2 + BEAT * 6 * 0.45);
    // 3) llegan a Spotify → golpe → regalías a los titulares
    story.add(() => { gsap.fromTo(hub, { scale: 1.1 }, { scale: 1, duration: BEAT, ease: EASE.in }); }, 3.0)
         .add(() => { coin(paths.royal, 'c-out'); }, 3.15)
         .add(() => { coin(paths.royal, 'c-out'); }, 3.35);
    // 4) las monedas caen en las barras según su participación → sale la parte del artista
    story.add(() => barEls.forEach((b, k) => gsap.fromTo(b, { scaleY: 0.7 }, { scaleY: 1, transformOrigin: '50% 100%', duration: 0.6, ease: EASE.hero, delay: k * 0.07 })), 4.2)
         .add(() => coin(paths.artist, 'c-out', 0.6), 4.9)
         .add(() => flash(artistCard), 5.45)
         .to({}, { duration: BEAT * 16 - 5.5 });

    return () => { tl.kill(); story.kill(); };
  },
};
