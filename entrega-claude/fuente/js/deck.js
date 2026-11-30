// Motor de navegación, transiciones, índice, pantalla completa y vista del ponente.
import { resize, setReduced, setWorld, stage, snapshot, mount } from './stage.js';
import { slides } from './final-scenes.js';

const deck = document.getElementById('deck');
const stageEl = document.getElementById('stage');
const bg = document.getElementById('stage-bg');
const counter = document.getElementById('counter');
const bar = document.getElementById('progress-bar');
const indexEl = document.getElementById('index');
const indexList = document.getElementById('index-list');
const channel = 'BroadcastChannel' in window ? new BroadcastChannel('spotify-por-dentro-final') : null;
const T_FWD = 0.75, T_BACK = 0.55;   // duración de la transición al avanzar / al regresar
let trans = null;                    // transición en curso (se termina, no se corta, si el ponente presiona rápido)
const themes = { ink: '#232323', paper: '#EFF0EB', lime: '#97CB10', red: '#FF4834', lilac: '#A99BFF', pink: '#FF6FB5' };

let i = 0, cleanup = null, first = true;
const gsap = window.gsap;
const reducedNow = () => document.body.classList.contains('reduced') || matchMedia('(prefers-reduced-motion: reduce)').matches;

function fit() {
  const w = window.innerWidth, h = window.innerHeight;
  const portrait = w < 850 && h > w;
  document.body.classList.toggle('portrait', portrait);
  const width = portrait ? 760 : 1920;
  const height = portrait ? 1340 : 1080;
  const scale = Math.min(w / width, (h - (portrait ? 48 : 0)) / height);
  const left = (w - width * scale) / 2, top = (h - height * scale - (portrait ? 48 : 0)) / 2;
  stageEl.style.transform = `translate(${left}px, ${top}px) scale(${scale})`;
  Object.assign(bg.style, { left: left + 'px', top: top + 'px', width: width * scale + 'px', height: height * scale + 'px' });
  resize({ left, top, width: width * scale, height: height * scale });
}

function render(index, back = false) {
  const prevI = i;
  i = Math.max(0, Math.min(slides.length - 1, index));
  if (!first && i === prevI) return;
  const sl = slides[i];
  const prev = slides[prevI];
  const theme = sl.theme || 'ink';
  const animate = gsap && !reducedNow() && !first && !sl.static && !prev.static;
  document.body.classList.toggle('static-screen', Boolean(sl.static));
  bg.style.backgroundColor = themes[theme] || themes.ink;

  if (trans) { trans.progress(1).kill(); trans = null; }
  if (cleanup) { try { cleanup(); } catch (e) { console.error(e); } cleanup = null; }
  for (const leaving of deck.querySelectorAll('.leaving')) {
    gsap?.killTweensOf(leaving);
    leaving.remove();
  }
  const old = deck.querySelector('.slide:not(.leaving)');
  const sec = document.createElement('section');
  sec.className = `slide gs t-${theme} ${sl.className || ''}`;
  sec.setAttribute('aria-label', sl.title);
  const footer = sl.speaker ? `<footer class="foot"><span>${sl.topic ? `<b class="topic">${sl.topic}</b>` : ''}
    <em>${sl.speaker}</em></span><span>${sl.source || ''}</span></footer>` : '';
  sec.innerHTML = sl.html + footer;
  deck.appendChild(sec);
  // Transición: si cambia el color de fondo, la nueva entra por un IRIS que se abre desde el punto focal
  // de la anterior (su centro de interés); si el fondo es del mismo color, empuje vertical. Cada diapositiva
  // puede pedir la suya con transition: 'iris' | 'push' y su origen con enterFrom: [x, y].
  const iris = animate && old && (sl.transition === 'iris' || (sl.transition !== 'push' && (prev.theme || 'ink') !== theme));
  if (old) {
    gsap?.killTweensOf(old);
    old.style.cssText = '';
    old.classList.add('leaving');
    old.setAttribute('aria-hidden', 'true');
    old.inert = true;
    if (iris) {
      const shot = snapshot();
      shot.className = 'frozen-bg';
      old.prepend(shot);
      // Al avanzar, la nueva se abre desde el punto focal de la anterior (o desde su propio enterFrom).
      // Al regresar, el gesto se invierte: la diapositiva que dejas se cierra hacia su punto focal.
      const portrait = document.body.classList.contains('portrait');
      const fwdO = portrait ? [380, 910] : (sl.enterFrom || prev.focus || [960, 540]);
      const backO = portrait ? [380, 910] : (prev.enterFrom || sl.focus || [960, 540]);
      old.style.background = themes[prev.theme];
      sec.style.background = themes[theme] || themes.ink;
      if (back) {
        const [bx, by] = backO;
        old.style.zIndex = 3;
        trans = gsap.timeline({ onComplete: () => { trans = null; } })
          .fromTo(old, { clipPath: `circle(2300px at ${bx}px ${by}px)` }, { clipPath: `circle(0px at ${bx}px ${by}px)`, duration: T_BACK, ease: 'power3.inOut',
            onComplete: () => { old.remove(); sec.style.background = ''; } }, 0)
          .fromTo(sec, { scale: 1.03, filter: 'brightness(0.85)' }, { scale: 1, filter: 'brightness(1)', duration: T_BACK, ease: 'power3.inOut', clearProps: 'transform,filter' }, 0);
      } else {
        const [ox, oy] = fwdO;
        trans = gsap.timeline({ onComplete: () => { trans = null; } })
          .fromTo(sec, { clipPath: `circle(0px at ${ox}px ${oy}px)` }, { clipPath: `circle(2300px at ${ox}px ${oy}px)`, duration: T_FWD, ease: 'power3.inOut',
            onComplete: () => { old.remove(); sec.style.background = ''; sec.style.clipPath = ''; } }, 0)
          .to(old, { scale: 0.96, transformOrigin: `${ox}px ${oy}px`, filter: 'brightness(0.82)', duration: T_FWD, ease: 'power3.inOut' }, 0);
      }
    } else if (animate) {
      const d = back ? T_BACK : T_FWD;
      trans = gsap.timeline({ onComplete: () => { trans = null; } })
        .to(old, { yPercent: back ? 100 : -100, duration: d, ease: 'power3.inOut', onComplete: () => old.remove() }, 0)
        .fromTo(sec, { yPercent: back ? -100 : 100 }, { yPercent: 0, duration: d, ease: 'power3.inOut' }, 0);
    } else old.remove();
  }

  setWorld({ ink: theme, static: sl.static, ...(sl.world || {}) }, animate ? (back ? T_BACK : T_FWD) : 0);
  // Escena 3D propia de la diapositiva (p. ej. el catálogo que sale del vinil); las demás no traen
  mount(typeof sl.scene === 'function' ? sl.scene : null);
  if (sl.enter) {
    const made = [];
    const origTl = gsap && gsap.timeline;
    if (gsap && back) gsap.timeline = (...a) => { const t = origTl.apply(gsap, a); made.push(t); return t; };
    let r;
    try { r = sl.enter(sec, { gsap, stage, reduced: reducedNow(), delay: animate ? (back ? 0 : (iris ? 0.4 : 0.32)) : 0 }); }
    finally { if (gsap && back) gsap.timeline = origTl; }
    made.forEach(t => { if (t.repeat() !== -1) t.progress(1); });
    if (typeof r === 'function') cleanup = r;
  }
  first = false;
  counter.textContent = `${i + 1} / ${slides.length}`;
  bar.style.transform = `scaleX(${(i + 1) / slides.length})`;
  document.getElementById('btn-prev').disabled = i === 0;
  document.getElementById('btn-next').disabled = i === slides.length - 1;
  if (location.hash !== '#' + i) history.replaceState(null, '', '#' + i);
  broadcast();
}

function next() { if (i < slides.length - 1) render(i + 1); }
function prev() { if (i > 0) render(i - 1, true); }
function go(n) { render(n); closeIndex(); }

function broadcast() {
  if (!channel) return;
  const sl = slides[i], nx = slides[i + 1];
  channel.postMessage({ type: 'state', i, total: slides.length, title: sl.title, speaker: sl.speaker || '', time: sl.time || '', notes: sl.notes || '', next: nx ? nx.title : 'Fin' });
}
if (channel) channel.onmessage = e => {
  const m = e.data;
  if (m.type === 'next') next(); else if (m.type === 'prev') prev(); else if (m.type === 'go') go(m.i); else if (m.type === 'hello') broadcast();
};

// Índice
indexList.innerHTML = slides.map((sl, k) => `<li><button data-go="${k}">${sl.title}${sl.speaker ? ' · ' + sl.speaker : ''}</button></li>`).join('');
indexList.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(+b.dataset.go); });
function openIndex() { indexEl.hidden = false; indexList.querySelectorAll('button').forEach((b, k) => b.classList.toggle('current', k === i)); indexList.querySelectorAll('button')[i].focus(); }
function closeIndex() { indexEl.hidden = true; }

function toggleFull() {
  if (document.fullscreenElement) document.exitFullscreen();
  else (document.documentElement.requestFullscreen?.() || Promise.reject()).catch(() => document.body.classList.toggle('expanded'));
}
function openPresenter() { window.open('presenter.html', 'ponente', 'width=1100,height=760'); }
function toggleReduced() { const on = document.body.classList.toggle('reduced'); setReduced(on); }

document.getElementById('btn-next').onclick = next;
document.getElementById('btn-prev').onclick = prev;
document.getElementById('btn-index').onclick = () => indexEl.hidden ? openIndex() : closeIndex();
document.getElementById('btn-full').onclick = toggleFull;
document.getElementById('btn-presenter').onclick = openPresenter;
indexEl.addEventListener('click', e => { if (e.target === indexEl) closeIndex(); });

window.addEventListener('keydown', e => {
  if (e.repeat) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (!indexEl.hidden) { if (k === 'Escape' || k === 'i' || k === 'I') closeIndex(); return; }
  if ((k === 'Enter' || k === ' ') && e.target.closest('a, button')) return;
  if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
  else if (k === 'Home') render(0); else if (k === 'End') render(slides.length - 1);
  else if (k === 'f' || k === 'F') toggleFull();
  else if (k === 'p' || k === 'P') openPresenter();
  else if (k === 'i' || k === 'I') openIndex();
  else if (k === 'm' || k === 'M') toggleReduced();
});

// Clic en la diapositiva: tercio izquierdo regresa, el resto avanza
document.getElementById('viewport').addEventListener('click', e => {
  if (e.target.closest('#controls, #index, a, button')) return;
  if (e.clientX < window.innerWidth / 3) prev(); else next();
});
// Deslizar en celular
let tx = null;
window.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
window.addEventListener('touchend', e => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) (dx < 0 ? next : prev)(); tx = null; });

window.addEventListener('resize', fit);
window.addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (!isNaN(n) && n !== i) render(n); });

fit();
const start = parseInt(location.hash.slice(1), 10);
render(isNaN(start) ? 0 : start);
