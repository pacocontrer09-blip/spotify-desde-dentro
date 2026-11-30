// Escenario 3D compartido: un solo renderer para toda la presentación.
// Cada diapositiva puede traer una escena con la forma:
//   scene(THREE, stage) => { root, camera?, update(t, dt), step(n), dispose() }
import * as THREE from 'three';

const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setClearColor(0x000000, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;

renderer.autoClear = false;

// ── Mundo continuo: un fondo de anillos (shader) que vive debajo de TODAS las diapositivas.
// Cada diapositiva solo le cambia parámetros (color, acento, centro, densidad) y el fondo
// se transforma en lugar de cortarse. Gesto firma de Wrapped 2025: anillos concéntricos que laten.
const bgScene = new THREE.Scene();
const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const world = {
  uTime: { value: 0 },
  uInk: { value: new THREE.Color(0x232323) },
  uAccent: { value: new THREE.Color(0x97CB10) },
  uCenter: { value: new THREE.Vector2(0.72, 0.5) },
  uDensity: { value: 13 },
  uAmount: { value: 0 },   // 0 = fondo liso, 1 = anillos completos
  uRadius: { value: 2.5 }, // radio de la máscara circular (zoom-máscara de entrada)
  uHole: { value: 0 },     // hueco central (donde va una foto)
  uSpeed: { value: 0.32 },
  uAspect: { value: 16 / 9 },
  uFadeIn: { value: 0.45 }, uFadeOut: { value: 0.9 }, uFloor: { value: 0.07 }, uSheen: { value: 0 }, uWarp: { value: 1 },
};
bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  uniforms: world, depthTest: false, depthWrite: false,
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `
    varying vec2 vUv;
    uniform float uTime, uDensity, uAmount, uRadius, uHole, uSpeed, uAspect, uFadeIn, uFadeOut, uFloor, uSheen, uWarp;
    uniform vec3 uInk, uAccent; uniform vec2 uCenter;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
    void main(){
      vec2 p = vUv - uCenter; p.x *= uAspect;
      float d = length(p), a = atan(p.y, p.x);
      // Distorsión lenta: los anillos respiran como onda de sonido
      float w = (noise(vec2(cos(a) * 1.6 + uTime * 0.12, sin(a) * 1.6 + d * 2.2 - uTime * 0.18)) - 0.5) * 0.07;
      w += sin(a * 3.0 + uTime * 0.55) * 0.010 * smoothstep(0.0, 0.6, d);
      float x = (d + w * uWarp) * uDensity - uTime * uSpeed;
      float s = abs(fract(x) - 0.5) * 2.0;
      float aa = fwidth(x) * 1.5;
      float ring = 1.0 - smoothstep(0.5 - aa, 0.5 + aa, s);
      float far = 1.0 - smoothstep(uFadeIn, uFadeOut, d);              // se apaga hacia la zona del texto
      float mask = 1.0 - smoothstep(uRadius - 0.004, uRadius, d); // máscara de entrada
      float hole = smoothstep(uHole, uHole + 0.003, d);
      float k = ring * uAmount * mix(uFloor, 1.0, far) * mask * hole;
      // Brillo que gira (vinil): dos lóbulos de luz que dan la vuelta
      k *= mix(1.0, 0.55 + 0.45 * pow(abs(cos(a - uTime * 1.6)), 6.0), uSheen);
      gl_FragColor = vec4(mix(uInk, uAccent, k), 1.0);
      #include <colorspace_fragment>
    }`,
})));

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
  world,
};

// Lleva el mundo a los parámetros de una diapositiva. Los colores y valores se interpolan
// (con GSAP si está, si no de golpe) para que el fondo se transforme en vez de cortarse.
export function setWorld(spec = {}, dur = 1.1) {
  const C = stage.color;
  const ink = new THREE.Color(C[spec.ink] ?? C.ink), acc = new THREE.Color(C[spec.accent] ?? C.lime);
  const to = {
    uAmount: spec.rings ?? 0, uDensity: spec.density ?? 13, uHole: spec.hole ?? 0,
    uSpeed: spec.speed ?? 0.32, uRadius: spec.radius ?? 2.5,
    uFadeIn: spec.fade?.[0] ?? 0.45, uFadeOut: spec.fade?.[1] ?? 0.9, uFloor: spec.floor ?? 0.07, uSheen: spec.sheen ?? 0, uWarp: spec.warp ?? 1,
  };
  const g = window.gsap;
  if (!g || reduced || dur === 0) {
    world.uInk.value.copy(ink); world.uAccent.value.copy(acc);
    for (const k in to) world[k].value = to[k];
    if (spec.center) world.uCenter.value.set(...spec.center);
    return;
  }
  g.to(world.uInk.value, { r: ink.r, g: ink.g, b: ink.b, duration: dur, ease: 'expo.inOut', overwrite: true });
  g.to(world.uAccent.value, { r: acc.r, g: acc.g, b: acc.b, duration: dur, ease: 'expo.inOut', overwrite: true });
  for (const k in to) g.to(world[k], { value: to[k], duration: dur, ease: 'expo.inOut', overwrite: true });
  if (spec.center) g.to(world.uCenter.value, { x: spec.center[0], y: spec.center[1], duration: dur, ease: 'expo.inOut', overwrite: true });
}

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
  if (!factory) return;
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
}

export function step(n) { if (current && current.step) current.step(n); }

function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  const t = (now - t0) / 1000;
  if (!reduced) world.uTime.value = t;
  renderer.clear();
  renderer.render(bgScene, bgCam);
  if (!current) return;
  if (current.update) current.update(reduced ? 1000 : t, reduced ? 0 : dt);
  renderer.clearDepth();
  renderer.render(scene, camera);
}
requestAnimationFrame(loop);

// Ayudante: lleva un valor hacia su meta de forma suave (ease out)
export function approach(value, target, dt, speed = 6) {
  return value + (target - value) * (1 - Math.exp(-speed * dt));
}
