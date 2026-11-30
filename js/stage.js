// Escenario 3D compartido: un solo renderer para toda la presentación.
// Cada diapositiva puede traer una escena con la forma:
//   scene(THREE, stage) => { root, camera?, update(t, dt), step(n), dispose() }
import * as THREE from 'three';

const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.1, 200);
camera.position.set(0, 0, 18);
scene.add(new THREE.AmbientLight(0xffffff, 1.1));
const key = new THREE.DirectionalLight(0xffffff, 1.6);
key.position.set(6, 10, 12);
scene.add(key);

let current = null;
let last = performance.now();
const t0 = performance.now();
let reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const stage = {
  THREE, scene, camera, renderer,
  get reduced() { return reduced; },
  // Convierte una posición 3D a coordenadas de la diapositiva (1920 x 1080)
  toSlide(v) {
    const p = v.clone().project(camera);
    return { x: (p.x * 0.5 + 0.5) * 1920, y: (-p.y * 0.5 + 0.5) * 1080 };
  },
  // Paleta compartida
  color: { ink: 0x232323, paper: 0xEFF0EB, lime: 0x97CB10, red: 0xFF4834, lilac: 0xA99BFF, pink: 0xFF6FB5 },
};

export function setReduced(v) { reduced = v; }

export function resize(r) {

  Object.assign(canvas.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(r.width, r.height, false);
  camera.aspect = 16 / 9;
  camera.updateProjectionMatrix();
}

export function mount(factory) {
  unmount();
  if (!factory) { renderer.clear(); return; }
  camera.position.set(0, 0, 18);
  camera.lookAt(0, 0, 0);
  current = factory(THREE, stage);
  if (current && current.root) scene.add(current.root);
}

export function unmount() {
  if (!current) return;
  if (current.root) {
    scene.remove(current.root);
    current.root.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.dispose());
    });
  }
  if (current.dispose) current.dispose();
  current = null;
  renderer.clear();
}

export function step(n) { if (current && current.step) current.step(n); }

function loop(now) {
  requestAnimationFrame(loop);
  if (!current) return;
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  const t = (now - t0) / 1000;
  if (current.update) current.update(reduced ? 1000 : t, reduced ? 0 : dt);
  renderer.render(scene, camera);
}
requestAnimationFrame(loop);

// Ayudante: lleva un valor hacia su meta de forma suave (ease out)
export function approach(value, target, dt, speed = 6) {
  return value + (target - value) * (1 - Math.exp(-speed * dt));
}
