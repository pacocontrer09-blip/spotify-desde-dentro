// Kit Wrapped 2025 (sacado de las capturas reales guardadas en «Presentacion final Spotify/referencias»):
//  · palabra gigante en losa ancha con contorno y rayas por dentro (como su «16 %» y su «2025»)
//  · bandas de op-art que entran desde una orilla (rayas, tablero) · grano de papel encima de todo
//  · garabatos de línea fina que se dibujan solos · tarjeta para compartir (póster oscuro con listas)
// Cada diapositiva arma su composición con estas piezas; el contenido y el dibujo explicativo son propios.
import { BEAT, EASE, splitChars } from './wr.js';

// Palabra gigante. Cada letra lleva sus rayas (background-clip por letra para poder animarlas).
export const slab = (text, { color = '#FF6FB5', size = 200, cls = '', style = '' } = {}) =>
  `<div class="k-slab ${cls}" data-slab style="--c:${color};font-size:${size}px;${style}">${text}</div>`;

// Banda de op-art cortada por la orilla: 'stripes' | 'checker'
export const band = (kind, style = '', cls = '') => `<div class="k-band k-${kind} ${cls}" data-band style="${style}"></div>`;

// Grano de papel (SVG de ruido, muy suave)
export const grain = () => `<svg class="k-grain" aria-hidden="true"><filter id="kg"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0"/></filter><rect width="100%" height="100%" filter="url(#kg)"/></svg>`;

// Garabato de línea fina (viewBox de la diapositiva completa)
export const scribble = (paths, { color = 'currentColor', width = 3.2, cls = '' } = {}) =>
  `<svg class="k-scrib ${cls}" viewBox="0 0 1920 1080" aria-hidden="true" style="stroke:${color};stroke-width:${width}">${paths.map(d => `<path d="${d}"/>`).join('')}</svg>`;

// Entrada de la palabra gigante: las letras suben desde abajo y pasan de angostas a anchas (la letra «se forma»)
export function slabIn(tl, el, at = 0) {
  const inner = splitChars(el);
  const chars = inner.querySelectorAll('.ch');
  tl.fromTo(chars, { yPercent: 105, '--w': 62 }, { yPercent: 0, '--w': 125, duration: 1.1, ease: EASE.in, stagger: 0.035 }, at);
  return chars;
}
// La palabra respira al pulso: el ancho late en ola y las rayas se deslizan despacio
export function slabBreathe(gsap, chars) {
  return [
    gsap.to(chars, { '--w': 108, duration: BEAT * 2, ease: 'sine.inOut', stagger: { each: 0.09, repeat: -1, yoyo: true } }),
    gsap.to(chars, { backgroundPositionX: '+=68px', duration: BEAT * 8, ease: 'none', repeat: -1 }),
  ];
}
// Dibuja un trazo como hecho a mano: arranca lento y acelera
export function drawIn(gsap, tl, path, at = 0, dur = 0.9) {
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  tl.to(path, { strokeDashoffset: 0, duration: dur, ease: 'power2.in' }, at);
  return len;
}
// Banda que entra barriendo desde su orilla
export function bandIn(tl, el, at = 0, from = 'left') {
  const prop = from === 'left' || from === 'right' ? 'xPercent' : 'yPercent';
  const v = from === 'left' || from === 'top' ? -110 : 110;
  tl.fromTo(el, { [prop]: v }, { [prop]: 0, duration: 0.9, ease: EASE.move }, at);
}
