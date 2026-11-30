import { entries, references } from './final-content.js';
import { BEAT, EASE, kick, splitChars } from './wr.js';
// Diapositivas diseñadas (deck anterior de Francisco) que reemplazan a las equivalentes, con el texto exacto de Leo
import dVinyl from './d-vinyl.js';
import dChoice from './d-choice.js';
import dEco from './d-eco.js';
import dRelease from './d-release.js';
import dCredits from './d-credits.js';
import dPlaylist from './d-playlist.js';
import * as dDan from './d-daniela.js';
import * as dFra from './d-francisco.js';
import * as dCie from './d-cierre.js';
import { history as dHistory, funding as dFunding } from './d-extra.js';

const assets = /* EMBED_ASSETS */ {};
const photo = name => assets[name] || 'assets/' + name;
const esc = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const bars = (length = 42) => `<span class="wave">${Array.from({ length }, (_, i) => {
  const height = 11 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.23)) * 87;
  return `<i style="--bar:${height}%"></i>`;
}).join('')}</span>`;
const picture = (name, className = '') => `<img class="art-photo ${className}" src="${photo(name)}" alt="">`;
const tag = value => `<span class="art-tag">${esc(value)}</span>`;
const art = (type, inner) => `<div class="art art-${type}">${inner}</div>`;
const list = (rows, className = '') => `<div class="art-list ${className}">${rows.map(([key, value]) =>
  `<div><b>${esc(key)}</b><span>${esc(value)}</span></div>`).join('')}</div>`;
const sheet = (type, title, rows, bottom = '') => art(type,
  `<div class="sheet"><strong class="sheet-title">${esc(title)}</strong>${list(rows)}${bottom}</div>`);

const scene = {
  history: () => art('history', `${picture('portada_auriculares.jpg')}<div class="timeline-years">
    <div><b>2006</b><span>Nace en Suecia</span></div><i></i><div><b>2008</b><span>Se lanza</span></div>
    </div>`),
  vinyl: () => art('vinyl', `<div class="record"><i></i></div><div class="cover-stack">
    <div><span>Música</span>${bars(24)}</div><div>Pódcasts</div><div>Audiolibros</div>
    </div><div class="vinyl-arrow">→</div>`),
  funding: () => art('funding', `<div class="fund-path"><div><b>Gratis</b><small>Marcas → publicidad</small></div>
    <i></i><div><b>Premium</b><small>Oyentes → suscripción</small></div></div><div class="fund-out">Acceso</div>`),
  choice: () => art('choice', `<div class="choice-title">${picture('bocina_estudio.jpg')}
    <div><b>Spotify</b><span>Descubre · cambia de dispositivo · escucha en grupo</span></div></div>
    ${list([['Apple Music','Fidelidad'], ['YouTube Music','Audio y video'], ['Amazon Music','Audio HD']])}`),
  ecosystem: () => `<div class="network" aria-label="Mapa de los intercambios del ecosistema">
    <div class="network-row main-flow">
      <div class="node"><b>Artistas y colaboradores</b><span>Crean la grabación</span></div>
      <div class="edge">Audio y créditos <span>→</span></div>
      <div class="node"><b>Sello y distribuidora</b><span>Preparan y entregan el lanzamiento</span></div>
      <div class="edge">Archivos y datos <span>→</span></div>
      <div class="node hub"><b>Spotify</b><span>Organiza el catálogo y reproduce</span></div>
      <div class="edge">Acceso al catálogo <span>⇄</span><small>Escucha y suscripción</small></div>
      <div class="node"><b>Oyentes</b><span>Escuchan y participan</span></div>
    </div>
    <div class="network-row exchanges">
      <div><b>Titulares de derechos ⇄ Spotify</b><span>Permiso de uso a cambio de regalías</span></div>
      <div><b>Marcas ⇄ Spotify</b><span>Pago a cambio de espacio publicitario</span></div>
      <div><b>Socios técnicos → Spotify</b><span>Infraestructura para que llegue el audio</span></div>
    </div></div>`,
  credits: () => art('credits', `${picture('artista_grabacion.jpg')}
    <div class="credit-label"><strong>deja vu</strong><span>Olivia Rodrigo</span></div>
    ${list([['Composición','Incluye a Taylor Swift, Jack Antonoff y St. Vincent'], ['Producción','Dan Nigro'], ['Coros','Se acreditan según la ficha']])}`),
  release: () => sheet('release', 'El mismo nombre, dos perfiles', [
    ['La artista','Quiere que encuentren su sencillo'],
    ['La distribuidora','Envía la grabación y los datos'],
    ['Spotify','Identifica perfil, créditos y fecha'],
  ], '<div class="sheet-result">→ El sencillo llega al perfil correcto</div>'),
  playlist: () => art('playlist', `<div class="loop-wheel"><div>${bars(22)}<b>Tu playlist</b></div>
    <span>Buscar</span><span>Encontrar</span><span>Guardar</span><span>Volver</span></div>
    <div class="loop-caption">${tag('Jam · cola compartida')}${tag('Blend · gustos combinados')}</div>`),
  dj: () => art('dj', `<div class="dj-wave">${bars(46)}</div><div class="dj-request">
    <b>«Pon algo para entrenar»</b><span>Tu petición cambia lo que suena</span></div>
    <div class="dj-filter">Ajusta lo que influye en tus sugerencias</div>`),
  wrapped: () => art('wrapped', `${picture('oyente_estudiando.jpg')}
    <div class="wrapped-wrap"><b>Tu año<br>en audio</b><span>Un recuerdo que puedes compartir</span></div>
    <div class="context-pair"><span>Entrenar → energía</span><span>Estudiar → distracción</span></div>`),
  play: () => art('play', `<div class="play-icon" data-kick>▶</div>${bars(38)}
    <div class="play-matrix">
      <span>Lo que ves</span><b>Eliges</b><b>Tocas Play</b><b>Escuchas</b>
      <span>Lo que lo permite</span><span>Catálogo</span><span>Arranque</span><span>Entrega continua</span>
    </div>`),
  quality: () => art('quality', `<div class="quality-lines"><div><b>Lo que esperabas</b><span>Que sonara al instante</span><i></i></div>
    <div><b>Lo que pasó</b><span>Tuviste que esperar</span><i></i></div></div>
    <strong class="quality-gap">La espera se siente</strong>`),
  metrics: () => art('metrics', `<div class="metrics-frame"><b>Una sesión de escucha</b>
    <div class="audio-track">${bars(54)}</div>
    <div class="metric-points"><span>¿Arrancó?</span><span>¿Cuánto tardó?</span><span>¿Hubo cortes?</span></div>
    <div class="sheet-result">Al final · ¿Te sirvió?</div></div>`),
  receipt: () => sheet('receipt', 'Cargo de Premium', [
    ['Entrada','Intento de cobro'], ['Registro','Importe y fecha'], ['Resultado','Aprobado o fallido'],
  ], '<div class="receipt-bars"></div>'),
  support: () => sheet('support', 'Caso de soporte', [
    ['Mensaje','No encuentro mis playlists'], ['Seguimiento','Qué revisó y explicó soporte'], ['Estado','¿Quedó resuelto?'],
  ], '<div class="sheet-result">El caso conserva el historial</div>'),
  report: () => art('report', `<div class="sheet"><strong class="sheet-title">Inicios fallidos · informe semanal</strong>
    <div class="chart">${['Datos móviles','Wi-Fi','Otro dispositivo'].map((n, i) =>
      `<div><span>${n}</span><i style="--size:${[88, 50, 29][i]}%"></i></div>`).join('')}</div>
    <div class="sheet-result">Distribución ilustrativa</div></div>`),
  decision: () => art('decision', `<div class="branch"><strong>¿Cómo iniciar el audio?</strong>
    <div><span>Entrega actual</span><span>Alternativa</span></div>
    <b>Comparar espera y cortes</b></div>`),
  ledger: () => sheet('ledger', 'Cierre de regalías', [
    ['Registro 1','Importes que se debían pagar'], ['Registro 2','Pagos a titulares'], ['Cruce','Diferencias por revisar'],
  ], '<div class="sheet-result">Revisión antes del cierre</div>'),
  privacy: () => art('privacy', `<div class="control-panel"><b>¿Qué orienta tus sugerencias?</b>
    <div><span>Entender qué actividad se usa</span><i></i></div>
    <div><span>Poder encontrar el ajuste</span><i></i></div></div>`),
  voice: () => art('voice', `<div class="voice-track">${bars(48)}</div>
    <div class="voice-stamp">Revisar<br>autorización</div><div class="voice-route">Reportar → Revisar → Informar</div>`),
  outside: () => art('outside', `${picture('realidad_virtual.jpg')}
    <div class="outside-caption"><div><b>Entrar a un mundo</b><span>Spotify Island</span></div>
    <div><b>Agregar una capa</b><span>Lente de Snapchat</span></div></div>`),
  access: () => sheet('access', 'Un pódcast, dos formas de seguirlo', [
    ['Audio','Escucha el episodio'], ['Texto','Sigue la transcripción cuando está disponible'],
  ], `<div class="audio-track">${bars(37)}</div>`),
  impact: () => art('impact', `${picture('centro_de_datos.jpg')}<div class="impact-data"><b>55 542</b>
    <span>Toneladas de CO₂ equivalente</span><small>Nube · 2025 · Alcance 3, categoría 1</small></div>`),
  recap: () => art('recap', `<div class="recap-record"><div>
    <b>Escuchar</b><b>Publicar</b><b>Orientar</b></div></div>
    <div class="recap-caption">Tres pruebas que haríamos antes de invertir</div>`),
};

const palette = [
  ['ink','lime','rings'], ['paper','lilac','rings'], ['ink','pink','checker'], ['paper','lilac','bars'],
  ['ink','lime','dots'], ['paper','pink','rings'], ['paper','lilac','checker'], ['ink','lime','rings'],
  ['ink','lilac','bars'], ['paper','pink','checker'], ['ink','lime','dots'], ['paper','red','rings'],
  ['ink','lilac','bars'], ['paper','pink','checker'], ['ink','lilac','dots'], ['paper','lime','bars'],
  ['ink','pink','rings'], ['paper','lilac','checker'], ['ink','lime','bars'], ['paper','red','dots'],
  ['ink','lilac','checker'], ['paper','pink','rings'], ['ink','lime','bars'], ['paper','lilac','rings'],
];

function enter(el, { gsap, reduced, delay }) {
  if (!gsap || reduced) return;
  const visual = el.querySelector('.visual');
  const motion = gsap.timeline({ delay });
  motion.from(el.querySelector('h1'), { y: 22, duration: 0.56, ease: EASE.in }, 0);
  motion.from(visual, { y: 34, scale: 0.94, duration: 0.68, ease: EASE.hero }, 0);
  const beat = el.querySelector('[data-kick]');
  const pulse = beat && kick(gsap, beat, { amount: 0.06, every: 4 });
  return () => { motion.kill(); pulse?.kill(); };
}

export const slides = entries.map((entry, index) => {
  const { title, lead, points } = entry;
  const [theme, accent, mode] = palette[index];
  const isMap = entry.scene === 'ecosystem';
  return {
    ...entry, theme, enter, className: 'final-slide scene-' + entry.scene,
    focus: isMap ? [950, 567] : [1390, 540],
    world: { accent, mode, center: isMap ? [0.57, 0.35] : [0.75, 0.5], rings: 0.78,
      fade: [0.22, 0.69], floor: 0, density: 10 + index % 5, speed: 0.1, warp: 0.57,
      base: 0.23, pulse: BEAT * 4 },
    html: `<div class="composition" style="--accent:var(--${accent})">
      <header class="story"><h1>${esc(title)}</h1><p class="deck-lead">${esc(lead)}</p>
      ${isMap ? '' : `<ul class="points">${points.map(point => `<li>${esc(point)}</li>`).join('')}</ul>`}</header>
      <figure class="visual" ${isMap ? '' : 'aria-hidden="true"'}>${scene[entry.scene]()}</figure></div>`,
    notes: [lead, ...points, entry.topic, entry.source].join('\n\n'),
  };
});

// Reemplazos por tema: misma entrada (título, textos, tiempos, ponente, fuente), diseño y animación propios
const disenadas = {
  history: e => dHistory(e, photo('portada_auriculares.jpg')),
  vinyl: e => dVinyl(e),
  funding: e => dFunding(e),
  choice: e => dChoice(e),
  ecosystem: e => dEco(e),
  release: e => dRelease(e),
  credits: e => dCredits(e),
  playlist: e => dPlaylist(e),
  dj: dDan.dj, wrapped: dDan.wrapped, play: dDan.play, quality: dDan.quality, metrics: dDan.metrics,
  receipt: dFra.receipt, support: dFra.support, report: dFra.report, decision: dFra.decision, ledger: dFra.ledger,
  privacy: dCie.privacy, voice: dCie.voice, outside: dCie.outside, access: dCie.access, impact: dCie.impact,
};
slides.forEach((sl, k) => { const d = disenadas[entries[k].scene]; if (d) slides[k] = d(entries[k]); });

slides.push({
  title: 'Gracias', theme: 'ink', speaker: entries.at(-1).speaker, className: 'final-slide finale',
  world: { accent: 'lime', rings: 1, base: 0.8, center: [0.5, 0.52], fade: [0.65, 1.35],
    density: 13, warp: 0.63, speed: 0.24 },
  html: '<div class="closing"><div class="tape tape-top"></div><div class="tape tape-bottom"></div><h1 aria-label="Gracias">Gracias</h1><p>Spotify por dentro</p></div>',
  enter(el, { gsap, reduced, delay }) {
    if (!gsap || reduced) return;
    const word = el.querySelector('h1');
    const chars = splitChars(word).querySelectorAll('.ch');
    const motion = gsap.timeline({ delay });
    motion.from(chars, { y: 70, rotate: -12, scaleY: 0.6, stagger: 0.045, duration: 0.78, ease: EASE.hero }, 0)
      .from(el.querySelector('.tape-top'), { x: -320, duration: 0.9, ease: EASE.in }, 0)
      .from(el.querySelector('.tape-bottom'), { x: 320, duration: 0.9, ease: EASE.in }, 0);
    return () => motion.kill();
  },
});

slides.push({
  title: 'Referencias', theme: 'paper', static: true, className: 'final-slide references-slide',
  html: `<header><h1>Referencias</h1><p>Spotify por dentro · Manual editorial del equipo · Ciencia de los Servicios, ITESO</p></header>
    <div class="bibliography">${references.map(([title, items]) => `<section><h2>${esc(title)}</h2><ul>${items.map(([name, url]) =>
      `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)}</a></li>`).join('')}</ul></section>`).join('')}</div>`,
});
