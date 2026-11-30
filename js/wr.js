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
