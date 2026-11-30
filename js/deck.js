// Motor de la presentación: navegación, pasos, índice, pantalla completa y vista del ponente.
import { mount, step as stepScene, resize, setReduced, setWorld, stage, snapshot } from './stage.js';

// Versión (la pone index.html) para que el navegador no muestre diapositivas viejas guardadas en caché
const V = new URL(import.meta.url).searchParams.get('v') || '';
const { order } = await import(`./order.js?v=${V}`);
const slides = await Promise.all(order.map(name =>
  import(`../slides/${name}.js?v=${V}`).then(m => ({ name, ...m.default })).catch(err => {
    console.error('No se pudo cargar', name, err);
    return { name, title: `Error en ${name}.js`, theme: 'red', html: `<p class="say">No se pudo cargar slides/${name}.js. Revisa la consola.</p>`, notes: String(err) };
  })
));

const deck = document.getElementById('deck');
const stageEl = document.getElementById('stage');
const bg = document.getElementById('stage-bg');
const counter = document.getElementById('counter');
const bar = document.getElementById('progress-bar');
const indexEl = document.getElementById('index');
const indexList = document.getElementById('index-list');
const channel = 'BroadcastChannel' in window ? new BroadcastChannel('spotify-deck') : null;
const themes = { ink: '#232323', paper: '#EFF0EB', lime: '#97CB10', red: '#FF4834', lilac: '#A99BFF', pink: '#FF6FB5' };

let i = 0, s = 0, steps = [], maxStep = 0, cleanup = null, first = true;
const gsap = window.gsap;
const reducedNow = () => document.body.classList.contains('reduced') || matchMedia('(prefers-reduced-motion: reduce)').matches;

function fit() {
  const w = window.innerWidth, h = window.innerHeight;
  const scale = Math.min(w / 1920, h / 1080);
  const left = (w - 1920 * scale) / 2, top = (h - 1080 * scale) / 2;
  stageEl.style.transform = `translate(${left}px, ${top}px) scale(${scale})`;
  Object.assign(bg.style, { left: left + 'px', top: top + 'px', width: 1920 * scale + 'px', height: 1080 * scale + 'px' });
  resize({ left, top, width: 1920 * scale, height: 1080 * scale });
}

function render(index, showAll = false, back = false) {
  const prevI = i;
  i = Math.max(0, Math.min(slides.length - 1, index));
  const sl = slides[i];
  const theme = sl.theme || 'ink';
  const animate = gsap && !reducedNow() && !first && prevI !== i;
  bg.style.backgroundColor = themes[theme] || themes.ink;

  // La diapositiva que sale: se suelta su animación en bucle y sube arrastrada (sin fundido)
  if (cleanup) { try { cleanup(); } catch (e) { console.error(e); } cleanup = null; }
  const old = deck.querySelector('.slide:not(.leaving)');
  const sec = document.createElement('section');
  sec.className = `slide t-${theme}${gsap ? ' gs' : ''}${back ? ' back' : ''}`;
  sec.setAttribute('aria-label', sl.title);
  sec.innerHTML = `${sl.html}
    <div class="foot"><span>${sl.topic ? `<b class="topic">${sl.topic}</b>` : ''}<em>${sl.speaker || ''}</em></span><span>${sl.source || ''}</span></div>`;
  deck.appendChild(sec);
  // Transición: si cambia el color de fondo, la nueva entra por un IRIS que se abre desde el punto focal
  // de la anterior (su centro de interés); si el fondo es del mismo color, empuje vertical. Cada diapositiva
  // puede pedir la suya con transition: 'iris' | 'push' y su origen con enterFrom: [x, y].
  const prev = slides[prevI] || {};
  const iris = animate && old && (sl.transition === 'iris' || (sl.transition !== 'push' && (prev.theme || 'ink') !== theme));
  if (old) {
    old.classList.add('leaving');
    if (iris) {
      const shot = snapshot();
      shot.className = 'frozen-bg';
      old.prepend(shot);
      const [ox, oy] = sl.enterFrom || prev.focus || [960, 540];
      sec.style.background = themes[theme] || themes.ink;
      gsap.fromTo(sec, { clipPath: `circle(0px at ${ox}px ${oy}px)` }, { clipPath: `circle(2300px at ${ox}px ${oy}px)`, duration: 1.1, ease: 'expo.inOut',
        onComplete: () => { old.remove(); sec.style.background = ''; sec.style.clipPath = ''; } });
      gsap.to(old, { scale: 0.94, transformOrigin: `${ox}px ${oy}px`, filter: 'brightness(0.78)', duration: 1.1, ease: 'expo.inOut' });
    } else if (animate) {
      gsap.to(old, { yPercent: back ? 100 : -100, duration: 0.9, ease: 'expo.inOut', onComplete: () => old.remove() });
      gsap.fromTo(sec, { yPercent: back ? -100 : 100 }, { yPercent: 0, duration: 0.9, ease: 'expo.inOut' });
    } else old.remove();
  }

  steps = [...sec.querySelectorAll('[data-step]')];
  maxStep = steps.reduce((m, el) => Math.max(m, +el.dataset.step || 0), 0);
  mount(sl.scene || null);
  setWorld({ ink: theme, ...(sl.world || {}) }, animate ? 1.1 : 0);
  if (sl.enter) {
    const r = sl.enter(sec, { gsap, stage, reduced: reducedNow(), delay: iris ? 0.45 : animate ? 0.55 : 0.1 });
    if (typeof r === 'function') cleanup = r;
  }
  first = false;
  setStep(showAll ? maxStep : 0);
  if (location.hash !== '#' + i) history.replaceState(null, '', '#' + i);
}

function setStep(n) {
  s = Math.max(0, Math.min(maxStep, n));
  steps.forEach(el => el.classList.toggle('on', (+el.dataset.step || 0) <= s));
  stepScene(s);
  counter.textContent = `${i + 1} / ${slides.length}`;
  bar.style.transform = `scaleX(${(i + (maxStep ? s / maxStep : 1)) / slides.length})`;
  broadcast();
}

function next() { if (s < maxStep) setStep(s + 1); else if (i < slides.length - 1) render(i + 1); }
function prev() { if (s > 0) setStep(s - 1); else if (i > 0) render(i - 1, true, true); }
function go(n) { render(n); closeIndex(); }

function broadcast() {
  if (!channel) return;
  const sl = slides[i], nx = slides[i + 1];
  channel.postMessage({ type: 'state', i, s, maxStep, total: slides.length, title: sl.title, speaker: sl.speaker || '', time: sl.time || '', notes: sl.notes || '', next: nx ? nx.title : 'Fin' });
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
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (!indexEl.hidden) { if (k === 'Escape' || k === 'i' || k === 'I') closeIndex(); return; }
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
