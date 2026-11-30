// 06 (archivo 05) · Daniela · VISIÓN COMPARTIDA · lenguaje Wrapped 2025
// Protagonista: un teléfono con la pantalla de lanzamiento (interfaz ilustrativa estilo app).
// Detrás: un disco de op-art blanco y negro a todo contraste que se abre desde el teléfono.
// Tres actores como círculos de línea fina. Conceptos como tipografía suelta (el activo se enciende).
// Acto 1, distancia cognitiva: cada actor marca SU parte de la pantalla. Acto 2, visión compartida:
// los tres apuntan al mismo lanzamiento y se marcan perfil, créditos y fecha. Sin cajas, sin sombras, sin rebotes.
import { splitChars, BEAT, EASE } from '../js/wr.js';
import { logo } from '../js/logos.js';

const PH = { x: 1210, y: 250, w: 404, h: 860 }, C = [1412, 560];
const ST = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const LI = {
  mic: `<rect x="9" y="3" width="6" height="11" rx="3" ${ST}/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" ${ST}/>`,
  up: `<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M4 14v6h16v-6" ${ST}/>`,
};
const F = (p) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg>`;
const ICON = {
  user: '<circle cx="12" cy="8" r="4.5"/><path d="M3.5 21c0-4.7 3.8-7.5 8.5-7.5s8.5 2.8 8.5 7.5z"/>',
  credits: '<rect x="3" y="4" width="18" height="3" rx="1.5"/><rect x="3" y="10.5" width="13" height="3" rx="1.5"/><rect x="3" y="17" width="16" height="3" rx="1.5"/>',
  date: '<rect x="3" y="5" width="18" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="3" y="5" width="18" height="5" rx="2"/><rect x="7" y="2" width="2.4" height="5" rx="1.2"/><rect x="14.6" y="2" width="2.4" height="5" rx="1.2"/>',
  check: '<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>',
  home: '<path d="M12 3l9 8h-3v10h-4.5v-6h-3v6H6V11H3z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  lib: '<rect x="3" y="3" width="3" height="18" rx="1"/><rect x="8.5" y="3" width="3" height="18" rx="1"/><path d="M14 4l3-1 4 17-3 1z"/>',
};
const ACT = [
  { name: 'Artista', goal: 'quiere que encuentren la canción', icon: `<svg viewBox="0 0 24 24">${LI.mic}</svg>`, col: '#EFF0EB', at: [930, 300], zone: 'cover' },
  { name: 'Distribuidora', goal: 'entrega el audio y los datos', icon: `<svg viewBox="0 0 24 24">${LI.up}</svg>`, col: '#EFF0EB', at: [930, 570], zone: 'row1' },
  { name: 'Spotify', goal: 'la muestra en el perfil correcto', icon: logo('spotify', '#232323', 50), col: '#EFF0EB', at: [930, 840], zone: 'row0' },
];

export default {
  title: 'Cómo llega el sencillo al perfil correcto',
  topic: 'Visión compartida',
  focus: [1388, 540],
  speaker: 'Daniela',
  time: '0:55',
  theme: 'ink',
  source: 'Manual pp. 8–9, 11 · Pantalla ilustrativa, ejemplo del equipo',
  world: { mode: 'rings', accent: 'paper', rings: 1, center: [C[0] / 1920, 1 - C[1] / 1080], density: 13, speed: 0.1, warp: 0.25, radius: 0.37, hole: 0, fade: [3, 4], floor: 1 },
  html: `
    <svg class="v3-lines" data-lines viewBox="0 0 1920 1080">${ACT.map(a => `<line x1="${a.at[0]}" y1="${a.at[1]}" x2="${a.at[0]}" y2="${a.at[1]}" style="stroke:${a.col}"/>`).join('')}</svg>

    <div class="v3-phone" data-phone style="left:${PH.x}px;top:${PH.y}px;width:${PH.w}px;height:${PH.h}px">
      <div class="v3-screen">
        <div class="v3-status"><b>9:41</b><span></span></div>
        <div class="v3-hero">
          <div class="v3-cover" data-zone="cover"><svg viewBox="-50 -50 100 100"><g data-spin>${[46, 38, 30, 22, 14].map((r, k) => `<circle r="${r}" fill="${k % 2 ? '#121212' : '#EFF0EB'}"/>`).join('')}<circle r="6" fill="#A99BFF"/></g></svg></div>
          <span class="v3-kind">Sencillo</span>
          <b class="v3-title">Primer sencillo</b>
          <div class="v3-artist"><i></i>La artista</div>
        </div>
        <div class="v3-actions"><span class="v3-play">${F('<path d="M8 5v14l11-7z"/>')}</span></div>
        <ul class="v3-rows">
          <li data-zone="row0"><i>${F(ICON.user)}</i><span><b>Perfil correcto</b><em>La artista, no otra con su nombre</em></span><u>${F(ICON.check)}</u></li>
          <li data-zone="row1"><i>${F(ICON.credits)}</i><span><b>Créditos completos</b><em>Interpretada, escrita y producida por</em></span><u>${F(ICON.check)}</u></li>
          <li data-zone="row2"><i>${F(ICON.date)}</i><span><b>Fecha confirmada</b><em>Día de lanzamiento acordado</em></span><u>${F(ICON.check)}</u></li>
        </ul>
        <p class="v3-ready" data-ready>Lista para publicar</p>
        <nav class="v3-nav"><span>${F(ICON.home)}Inicio</span><span>${F(ICON.search)}Buscar</span><span>${F(ICON.lib)}Tu biblioteca</span></nav>
      </div>
    </div>
    <svg class="v3-scribble" data-scrib viewBox="0 0 300 110"><path d="M40 62 C 30 20, 230 8, 268 40 S 220 104, 120 98 S 8 80, 52 34 S 210 10, 282 30"/></svg>

    ${ACT.map(a => `<div class="v3-actor" data-actor style="left:${a.at[0]}px;top:${a.at[1]}px;--c:${a.col}">
      <div class="v3-ring">${a.icon}</div>
      <p><b>${a.name}</b>${a.goal}</p>
    </div>`).join('')}

    <div class="abs wr" style="left:128px;top:96px;width:660px">
      <h2 class="wr-hero" data-hero style="font-size:64px;--w:104;line-height:0.9">
        <span class="ln">Cómo llega el</span>
        <span class="ln">sencillo al</span>
        <span class="ln">perfil correcto</span>
      </h2>
      <p class="v3-p" data-block style="margin-top:28px">Tres partes miran el mismo lanzamiento de forma distinta.</p>
      <div class="v3-big" data-block>
        <p class="v3-word" data-word><b>Distancia<br>cognitiva</b><span>Cada quien sabe y se fija en algo distinto.</span></p>
        <p class="v3-word" data-word><b>Visión<br>compartida</b><span>Se ponen de acuerdo en lo básico: perfil, créditos y fecha.</span></p>
      </div>
      <p class="v3-fail" data-block>Si el perfil falla, el sencillo puede aparecer en la página de otra artista.</p>
    </div>`,
  notes: "Idea en una frase: Para que una canción salga bien, la artista, su distribuidora y Spotify tienen que ponerse de acuerdo en los mismos datos.\nExplicación sencilla: Es como organizar una fiesta entre tres amigos: cada uno piensa en algo distinto (la música, la comida, el lugar), pero todos tienen que acordar la fecha.\nPalabras técnicas, en simple: Distancia cognitiva = cada quien sabe y se fija en cosas distintas. Visión compartida = ponerse de acuerdo en lo básico. Arquitectura de participación = cada quien entra con su propia herramienta. Protocolos = las reglas de cómo se entregan los datos y se paga.\n\nLO QUE SE DICE:\n«Cuando una artista saca una canción, tres partes miran lo mismo de forma distinta. La artista piensa en promocionarla. La distribuidora necesita la grabación y los datos completos. Spotify tiene que ponerla en el perfil correcto. Que cada quien sepa y se fije en cosas distintas se llama distancia cognitiva. Para que salga bien, tienen que ponerse de acuerdo en lo básico: el perfil, los créditos y la fecha. A ese acuerdo se le llama visión compartida. Por ejemplo, si la canción aparece en el perfil de otro artista con el mismo nombre, los tres revisan los mismos datos y lo corrigen.»\n\nPARA LA RONDA DE PREGUNTAS:\nOtros conceptos del marco (manual p. 9): flexibilidad estructural, sumar pódcasts o audiolibros amplía la red; integridad estructural, la red conserva datos de catálogo, identidad del artista y licencias; arquitectura de participación, cada actor entra con su herramienta; protocolos, metadatos, licencias y reglas para pagar a los titulares.",

  enter(el, { gsap, stage, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const blocks = el.querySelectorAll('[data-block]');
    const phone = el.querySelector('[data-phone]');
    const actors = [...el.querySelectorAll('[data-actor]')];
    const segs = [...el.querySelectorAll('[data-lines] line')];
    const zone = (id) => el.querySelector(`[data-zone="${id}"]`);
    const rows = [zone('row0'), zone('row1'), zone('row2')];
    const ready = el.querySelector('[data-ready]');
    const terms = [...el.querySelectorAll('[data-word]')];
    const scrib = el.querySelector('[data-scrib] path');
    if (!gsap || reduced) { rows.forEach(r => r.classList.add('done')); ready.classList.add('on'); terms[1].classList.add('on'); return; }
    const slen = scrib.getTotalLength(); gsap.set(scrib, { strokeDasharray: slen, strokeDashoffset: slen });
    // Punto de una zona de la pantalla en coordenadas de la diapositiva (la pantalla está inclinada en 3D)
    const at = (node, side = 'left') => {
      const sr = el.getBoundingClientRect(), r = node.getBoundingClientRect(), k = 1920 / sr.width;
      return [((side === 'right' ? r.right : r.left) - sr.left) * k, ((r.top + r.bottom) / 2 - sr.top) * k];
    };
    const w = stage.world;
    const placeScrib = () => {
      const sr = el.getBoundingClientRect(), r = ready.getBoundingClientRect(), k = 1920 / sr.width;
      const cx = ((r.left + r.right) / 2 - sr.left) * k, cy = ((r.top + r.bottom) / 2 - sr.top) * k;
      Object.assign(scrib.parentNode.style, { left: (cx - 150) + 'px', top: (cy - 55) + 'px' });
    };

    // Entrada: el teléfono sube en bloque y el disco de op-art se abre desde él; título y texto suben juntos
    const tl = gsap.timeline({ delay });
    tl.fromTo(w.uRadius, { value: 0 }, { value: 0.37, duration: 1.6, ease: EASE.in }, 0.1)
      .fromTo(phone, { yPercent: 30, opacity: 0, rotationY: -26 }, { yPercent: 0, opacity: 1, rotationY: -12, duration: 1.1, ease: EASE.in }, 0)
      .from(lines, { yPercent: 110, duration: 0.9, ease: EASE.in }, 0.05)
      .fromTo(chars, { '--w': 70 }, { '--w': 112, duration: 1.1, ease: EASE.in }, 0.05)
      .fromTo(blocks, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: EASE.in, clearProps: 'opacity,transform' }, 0.4)
      .from(actors, { opacity: 0, y: 20, duration: 0.7, ease: EASE.in }, 0.6);

    const loops = [gsap.to(el.querySelector('[data-spin]'), { rotation: 360, duration: 14, ease: 'none', repeat: -1, svgOrigin: '0 0' })];
    const act = gsap.timeline({ repeat: -1, delay: delay + 1.5 });
    const point = (k, target) => act.to(segs[k], { attr: { x2: () => target()[0], y2: () => target()[1] }, duration: 0.5, ease: EASE.move }, '<');
    act.add(() => { rows.forEach(r => r.classList.remove('done')); ['cover', 'row0', 'row1'].forEach(z => zone(z).classList.remove('look')); ready.classList.remove('on'); terms[0].classList.add('on'); terms[1].classList.remove('on'); }, 0);
    // Acto 1 · distancia cognitiva: cada uno a su parte
    ACT.forEach((a, k) => {
      const t = 0.15 + k * BEAT * 2;
      act.to(segs[k], { attr: { x2: () => at(zone(a.zone), a.at[0] > C[0] ? 'right' : 'left')[0], y2: () => at(zone(a.zone))[1] }, duration: 0.5, ease: EASE.move }, t)
         .add(() => { zone(a.zone).style.setProperty('--look', a.col); zone(a.zone).classList.add('look'); }, t + 0.4)
         .add(() => zone(a.zone).classList.remove('look'), t + BEAT * 2 - 0.05);
    });
    // Acto 2 · visión compartida: los tres al mismo lanzamiento; se marcan los tres renglones
    const tv = 0.15 + BEAT * 6.4;
    act.add(() => { terms[0].classList.remove('on'); terms[1].classList.add('on'); }, tv)
       .to(segs, { attr: { x2: () => at(phone, 'left')[0] - 6, y2: (k) => at(rows[k])[1] }, duration: 0.6, ease: EASE.move }, tv);
    rows.forEach((r, k) => act.add(() => r.classList.add('done'), tv + 0.7 + k * BEAT * 0.8));
    act.add(() => { placeScrib(); ready.classList.add('on'); }, tv + 0.7 + BEAT * 2.6)
       .to(scrib, { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' }, tv + 0.7 + BEAT * 2.6)
       .to(scrib, { strokeDashoffset: -slen, duration: 0.3, ease: 'power2.in' }, BEAT * 14.6)
       .set(scrib, { strokeDashoffset: slen }, BEAT * 15.2)
       .to(segs, { attr: { x2: (k) => ACT[k].at[0], y2: (k) => ACT[k].at[1] }, duration: 0.5, ease: EASE.move }, BEAT * 15)
       .to({}, { duration: 0.01 }, BEAT * 16);
    return () => { tl.kill(); act.kill(); loops.forEach(l => l.kill()); };
  },
};
