// Ayudantes del sistema Wrapped compartidos por las diapositivas.
// Parte una línea en letras (cada una animable en su ancho). Los espacios quedan como espacio duro
// porque un espacio normal dentro de un inline-block se colapsa y las palabras se pegan.
export function splitChars(el) {
  const txt = el.textContent.trim(); el.textContent = '';
  const inner = document.createElement('span');
  for (const c of txt) {
    const s = document.createElement('span');
    s.className = 'ch';
    s.textContent = c === ' ' ? '\u00a0' : c;
    inner.appendChild(s);
  }
  el.appendChild(inner);
  return inner;
}

// ── Sistema de movimiento (una sola voz para toda la presentación) ──────────────
// Todo late a 112 bpm: los bucles marcan el mismo pulso, como si sonara la misma canción.
export const BEAT = 60 / 112;
// Curvas: entrar = expo.out (rápido al inicio, se asienta); moverse en pantalla = expo.inOut;
// sólo el elemento héroe de cada diapositiva puede rebotar un poco (back.out suave).
export const EASE = { in: 'expo.out', move: 'power3.inOut', hero: 'expo.out' };
// Pausa de lectura: el bucle explicativo arranca sólo después de que el público leyó la diapositiva
export const READ = 1.4;
export const DUR = { hero: 1.1, block: 0.8, detail: 0.5 };

// Texto de apoyo: entra EN BLOQUE con una máscara que se abre de abajo hacia arriba (como Wrapped),
// no letra por letra ni pieza por pieza.
export function maskIn(tl, els, at, { stagger = 0.06, dur = DUR.block } = {}) {
  return tl.fromTo(els, { clipPath: 'inset(0% 0% 100% 0%)', y: 18 },
    { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: dur, ease: EASE.in, stagger, clearProps: 'clipPath' }, at);
}

// Golpe de bombo: sube rápido y se asienta en lo que dura un tiempo. Para nodos centrales.
export function kick(gsap, el, { amount = 0.06, every = 1 } = {}) {
  return gsap.timeline({ repeat: -1, repeatDelay: BEAT * every - BEAT })
    .to(el, { scale: 1 + amount, duration: 0.08, ease: 'power2.out' })
    .to(el, { scale: 1, duration: BEAT - 0.08, ease: 'expo.out' });
}
