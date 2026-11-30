// 06 (archivo 05) · Daniela · DISEÑO WRAPPED · Visión compartida (estructura de Leo)
// La ficha del lanzamiento es la protagonista. Bucle en dos actos:
//  1) DISTANCIA COGNITIVA: cada actor ilumina con su color sólo la parte de la ficha que le importa.
//  2) VISIÓN COMPARTIDA: las tres miradas convergen en la ficha y se marcan perfil, créditos y fecha.
// Remate: mini escena donde la canción cae en otro perfil con el mismo nombre (rojo) y regresa al correcto.
// Fondo: rayas tipo código de barras, lilas y tenues.
import { splitChars, BEAT, EASE, DUR, maskIn, kick } from '../js/wr.js';
import { logo } from '../js/logos.js';

const CARD = { x: 1040, y: 300, w: 470, h: 530 };
const ICON = {
  mic: '<rect x="8.5" y="2" width="7" height="12" rx="3.5"/><path d="M5 11a7 7 0 0 0 14 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="11" y="17.5" width="2" height="3.5"/><rect x="7.5" y="20.5" width="9" height="2.2" rx="1.1"/>',
  upload: '<path d="M12 2.5l5.5 5.5H14v6h-4V8H6.5z"/><path d="M3 13.5h4.2v4h9.6v-4H21V21H3z"/>',
  check: '<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  user: '<circle cx="12" cy="8" r="4.5"/><path d="M3.5 21c0-4.7 3.8-7.5 8.5-7.5s8.5 2.8 8.5 7.5z"/>',
  credits: '<rect x="3" y="4" width="18" height="3" rx="1.5"/><rect x="3" y="10.5" width="13" height="3" rx="1.5"/><rect x="3" y="17" width="16" height="3" rx="1.5"/>',
  date: '<rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="3" y="5" width="18" height="5" rx="2"/><rect x="7" y="2" width="2.4" height="5" rx="1.2"/><rect x="14.6" y="2" width="2.4" height="5" rx="1.2"/><rect x="7" y="13" width="4" height="4" rx="1"/>',
};
const svg = (p) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg>`;
// Actores: posición de la insignia, a qué parte de la ficha mira (distancia) y su color
const ACT = [
  { id: 'artista', name: 'Artista', goal: 'quiere que encuentren la canción', icon: svg(ICON.mic), col: '#97CB10', at: [1712, 372], look: [1162, 422] },
  { id: 'dist', name: 'Distribuidora', goal: 'entrega el audio y los datos', icon: svg(ICON.upload), col: '#A99BFF', at: [842, 672], look: [1150, 670] },
  { id: 'spotify', name: 'Spotify', goal: 'la muestra en el perfil correcto', icon: logo('spotify', '#232323', 60), col: '#1ED760', at: [1712, 760], look: [1150, 592] },
];
const ROWS = [['user', 'Perfil correcto'], ['credits', 'Créditos completos'], ['date', 'Fecha confirmada']];

export default {
  title: 'Cómo llega el sencillo al perfil correcto',
  topic: 'Visión compartida',
  focus: [1275, 560],
  speaker: 'Daniela',
  time: '0:55',
  theme: 'ink',
  source: 'Manual pp. 8–9, 11 · Ficha de ejemplo del equipo',
  world: { mode: 'bars', accent: 'lilac', rings: 0.22, density: 9, speed: 0.18, center: [1360 / 1920, 1 - 560 / 1080], fade: [0.3, 0.75], floor: 0 },
  html: `
    <svg class="pub-lines" data-lines viewBox="0 0 1920 1080">${ACT.map(a => `<line x1="${a.at[0]}" y1="${a.at[1]}" x2="${a.at[0]}" y2="${a.at[1]}" style="stroke:${a.col}"/>`).join('')}</svg>

    <div class="pub-stage" data-stage style="left:${CARD.x}px;top:${CARD.y - 20}px;width:${CARD.w}px;height:${CARD.h + 40}px">
    <div class="pub-card sp-ui" data-card>
      <div class="sp-head">
        <div class="sp-cover" data-zone="cover"><svg viewBox="-50 -50 100 100"><g data-spin>${[44, 36, 28, 20, 12].map((r, k) => `<circle r="${r}" cx="${k % 2 ? 2 : 0}" fill="${k % 2 ? '#232323' : '#A99BFF'}"/>`).join('')}<circle r="5" fill="#EFF0EB"/></g></svg></div>
        <div class="sp-meta"><span>Sencillo</span><b>Primer sencillo</b><div class="sp-artist"><i></i>La artista</div></div>
      </div>
      <div class="sp-actions"><span class="sp-play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><span class="sp-ico">${svg('<path d="M12 20.5s-8-4.9-8-10.3A4.5 4.5 0 0 1 12 7.6a4.5 4.5 0 0 1 8 2.6c0 5.4-8 10.3-8 10.3z" fill="none" stroke="currentColor" stroke-width="2"/>')}</span><span class="sp-ico">${svg('<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>')}</span></div>
      <ul class="pub-rows sp-rows">
        <li data-row="0"><i class="pub-ic">${svg(ICON.user)}</i><span><b>Perfil correcto</b><em>La artista, no otra con su nombre</em></span><b class="pub-ok">${svg(ICON.check)}</b></li>
        <li data-row="1"><i class="pub-ic">${svg(ICON.credits)}</i><span><b>Créditos completos</b><em>Interpretada, escrita y producida por</em></span><b class="pub-ok">${svg(ICON.check)}</b></li>
        <li data-row="2"><i class="pub-ic">${svg(ICON.date)}</i><span><b>Fecha confirmada</b><em>Día de lanzamiento acordado</em></span><b class="pub-ok">${svg(ICON.check)}</b></li>
      </ul>
      <p class="pub-ready" data-ready>Lista para publicar</p>
    </div>
    <p class="sp-note">Interfaz ilustrativa</p>
    </div>

    ${ACT.map(a => `<div class="pub-actor" data-actor style="left:${a.at[0]}px;top:${a.at[1]}px;--c:${a.col}">
      <div class="pub-badge">${a.icon}</div>
      <div class="pub-txt"><b>${a.name}</b><span>${a.goal}</span></div>
    </div>`).join('')}

    <div class="abs wr" style="left:128px;top:96px;width:1300px">
      <h2 class="wr-hero" data-hero style="font-size:88px;--w:100;letter-spacing:-0.03em">
        <span class="ln">Cómo llega el sencillo</span>
        <span class="ln">al perfil correcto</span>
      </h2>
    </div>
    <div class="abs wr pub-left" style="left:128px;top:330px;width:560px">
      <p class="pub-say" data-block>Tres partes miran el mismo lanzamiento de forma distinta.</p>
      <div class="pub-term" data-block data-term="0"><b>Distancia cognitiva</b><span>Cada quien sabe y se fija en algo distinto.</span></div>
      <div class="pub-term" data-block data-term="1"><b>Visión compartida</b><span>Se ponen de acuerdo en lo básico: perfil, créditos y fecha.</span></div>
    </div>

    <div class="pub-fail" data-block style="left:128px;top:770px">
      <p>Si el perfil falla, el sencillo puede aparecer en la página de otra artista.</p>
      <div class="pub-mini" data-mini>
        <span class="chip ok">${svg(ICON.user)}Perfil de la artista</span>
        <span class="chip bad">${svg(ICON.user)}Otro perfil, mismo nombre</span>
        <i class="song" data-song>♪</i>
      </div>
    </div>`,
  notes: "Idea en una frase: Para que una canción salga bien, la artista, su distribuidora y Spotify tienen que ponerse de acuerdo en los mismos datos.\nExplicación sencilla: Es como organizar una fiesta entre tres amigos: cada uno piensa en algo distinto (la música, la comida, el lugar), pero todos tienen que acordar la fecha.\nPalabras técnicas, en simple: Distancia cognitiva = cada quien sabe y se fija en cosas distintas. Visión compartida = ponerse de acuerdo en lo básico. Arquitectura de participación = cada quien entra con su propia herramienta. Protocolos = las reglas de cómo se entregan los datos y se paga.\n\nLO QUE SE DICE:\n«Cuando una artista saca una canción, tres partes miran lo mismo de forma distinta. La artista piensa en promocionarla. La distribuidora necesita la grabación y los datos completos. Spotify tiene que ponerla en el perfil correcto. Que cada quien sepa y se fije en cosas distintas se llama distancia cognitiva. Para que salga bien, tienen que ponerse de acuerdo en lo básico: el perfil, los créditos y la fecha. A ese acuerdo se le llama visión compartida. Por ejemplo, si la canción aparece en el perfil de otro artista con el mismo nombre, los tres revisan los mismos datos y lo corrigen.»\n\nPARA LA RONDA DE PREGUNTAS:\nOtros conceptos del marco (manual p. 9): flexibilidad estructural, sumar pódcasts o audiolibros amplía la red; integridad estructural, la red conserva datos de catálogo, identidad del artista y licencias; arquitectura de participación, cada actor entra con su herramienta; protocolos, metadatos, licencias y reglas para pagar a los titulares.",

  enter(el, { gsap, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const blocks = el.querySelectorAll('[data-block]');
    const card = el.querySelector('[data-card]');
    const actors = [...el.querySelectorAll('[data-actor]')];
    const segs = [...el.querySelectorAll('[data-lines] line')];
    const rows = [...el.querySelectorAll('[data-row]')];
    const cover = el.querySelector('[data-zone="cover"]');
    const ready = el.querySelector('[data-ready]');
    const terms = [...el.querySelectorAll('[data-term]')];
    const song = el.querySelector('[data-song]');
    const chips = el.querySelectorAll('.pub-mini .chip');
    const zones = [cover, rows[1], rows[0]]; // lo que mira cada actor: portada, créditos, perfil
    if (!gsap || reduced) { rows.forEach(r => r.classList.add('done')); ready.classList.add('on'); return; }

    // Hoja de tiempos: 1) la ficha cae girando y se asienta (héroe) · 2) título · 3) actores · 4) texto en bloque
    const tl = gsap.timeline({ delay });
    tl.fromTo(card, { y: 80, rotationY: -40, rotationX: 18, opacity: 0 }, { y: 0, rotationY: -12, rotationX: 5, opacity: 1, duration: DUR.hero + 0.2, ease: EASE.in }, 0)
      .from(lines, { yPercent: 115, duration: DUR.hero, ease: EASE.in, stagger: 0.08 }, 0.1)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: EASE.in, stagger: 0.01 }, 0.1)
      .fromTo(actors, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: EASE.hero, stagger: 0.12 }, 0.5);
    maskIn(tl, blocks, 0.7, { stagger: 0.1 });

    const loops = [gsap.to(el.querySelector('[data-spin]'), { rotation: 360, duration: 12, ease: 'none', repeat: -1, svgOrigin: '0 0' }),
      // La pantalla se mece en 3D, lento (no se queda plana)
      gsap.to(card, { rotationY: -6, rotationX: 2, duration: BEAT * 8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: delay + 1.6 })];
    // El acto completo dura 16 tiempos
    const act = gsap.timeline({ repeat: -1, delay: delay + 1.6 });
    const reset = () => { rows.forEach(r => r.classList.remove('done')); zones.forEach(z => z.style.removeProperty('--look')); zones.forEach(z => z.classList.remove('look')); ready.classList.remove('on'); terms.forEach(t => t.classList.remove('on')); card.classList.remove('glow'); };
    act.add(reset, 0).add(() => terms[0].classList.add('on'), 0.05);
    // 1) distancia cognitiva: cada actor por turno mira SU parte
    ACT.forEach((a, k) => {
      const t = 0.1 + k * BEAT * 2;
      act.to(segs[k], { attr: { x2: a.look[0], y2: a.look[1] }, duration: 0.45, ease: EASE.move }, t)
         .add(() => { zones[k].style.setProperty('--look', a.col); zones[k].classList.add('look'); }, t + 0.35)
         .add(() => zones[k].classList.remove('look'), t + BEAT * 2 - 0.05);
    });
    // 2) visión compartida: las tres miradas convergen en la ficha y se marcan los tres renglones
    const tv = 0.1 + BEAT * 6.4;
    act.add(() => { terms[0].classList.remove('on'); terms[1].classList.add('on'); }, tv)
       .to(segs, { attr: { x2: CARD.x + CARD.w / 2, y2: CARD.y + 420 }, duration: 0.5, ease: EASE.move, stagger: 0.06 }, tv);
    rows.forEach((r, k) => act.add(() => r.classList.add('done'), tv + 0.6 + k * BEAT));
    act.add(() => { ready.classList.add('on'); card.classList.add('glow'); }, tv + 0.6 + 3 * BEAT)
       .fromTo(card, { scale: 1.04 }, { scale: 1, duration: BEAT, ease: EASE.in, overwrite: false }, tv + 0.6 + 3 * BEAT)
       .to(segs.map((s, k) => s), { attr: { x2: (k) => ACT[k].at[0], y2: (k) => ACT[k].at[1] }, duration: 0.5, ease: EASE.move }, BEAT * 15)
       .to({}, { duration: 0.01 }, BEAT * 16);

    // Remate: la canción se va al perfil equivocado (rojo) y regresa al correcto
    const mini = gsap.timeline({ repeat: -1, delay: delay + 2, repeatDelay: BEAT * 2 });
    mini.set(song, { left: '38%' })
        .to(song, { left: '80%', duration: 0.7, ease: EASE.move }, BEAT)
        .add(() => chips[1].classList.add('hit'), BEAT + 0.7)
        .to(song, { left: '16%', duration: 0.9, ease: EASE.move }, BEAT * 4)
        .add(() => { chips[1].classList.remove('hit'); chips[0].classList.add('hit'); }, BEAT * 4 + 0.9)
        .add(() => chips[0].classList.remove('hit'), BEAT * 7)
        .to(song, { left: '38%', duration: 0.5, ease: EASE.move }, BEAT * 7);
    return () => { tl.kill(); act.kill(); mini.kill(); loops.forEach(l => l.kill()); };
  },
};
