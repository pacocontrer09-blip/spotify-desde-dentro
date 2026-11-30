// Escenario 3D compartido: un solo renderer para toda la presentación.
// Cada diapositiva puede traer una escena con la forma:
//   scene(THREE, stage) => { root, camera?, update(t, dt), step(n), dispose() }
import * as THREE from 'three';

const canvas = document.getElementById('gl');
let renderer;
try {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: true });
  if (context) {
    renderer = new THREE.WebGLRenderer({ canvas, context });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.autoClear = false;
  }
} catch {
  // El contenido y las transiciones HTML funcionan también sin WebGL.
}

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
  // Segundo campo de anillos (dos fuentes que se cruzan) y franja vertical donde se ven
  uDual: { value: 0 }, uCenter2: { value: new THREE.Vector2(0.25, 0.5) }, uAccent2: { value: new THREE.Color(0xA99BFF) },
  uBand: { value: new THREE.Vector2(0, 1) }, uBandOn: { value: 0 }, uSpeed2: { value: 0.32 }, uPulse: { value: 0 }, uBase: { value: 1 }, uMode: { value: 0 },
};
bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
  uniforms: world, depthTest: false, depthWrite: false,
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `
    varying vec2 vUv;
    uniform float uTime, uDensity, uAmount, uRadius, uHole, uSpeed, uAspect, uFadeIn, uFadeOut, uFloor, uSheen, uWarp;
    uniform vec3 uInk, uAccent, uAccent2; uniform vec2 uCenter, uCenter2, uBand; uniform float uDual, uBandOn, uSpeed2, uPulse, uBase, uMode;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
      return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
    void main(){
      vec2 p = vUv - uCenter; p.x *= uAspect;
      vec2 p2 = vUv - uCenter2; p2.x *= uAspect;
      float d = length(p), a = atan(p.y, p.x), d2 = length(p2);
      // Distorsión lenta: los anillos respiran como onda de sonido
      float w = (noise(vec2(cos(a) * 1.6 + uTime * 0.12, sin(a) * 1.6 + d * 2.2 - uTime * 0.18)) - 0.5) * 0.07;
      w += sin(a * 3.0 + uTime * 0.55) * 0.010 * smoothstep(0.0, 0.6, d);
      float x = (d + w * uWarp) * uDensity - uTime * uSpeed;
      float s = abs(fract(x) - 0.5) * 2.0;
      float aa = fwidth(x) * 1.5;
      float ring = 1.0 - smoothstep(0.5 - aa, 0.5 + aa, s);
      // Segundo campo: donde los dos se cruzan aparece el moiré (XOR), como la ilusión óptica de Wrapped
      float x2 = (d2 - w * uWarp) * uDensity - uTime * uSpeed2;
      float s2 = abs(fract(x2) - 0.5) * 2.0;
      float aa2 = fwidth(x2) * 1.5;
      float ring2 = 1.0 - smoothstep(0.5 - aa2, 0.5 + aa2, s2);
      ring = mix(ring, abs(ring - ring2), uDual);
      // Modo 1: tablero ondulado (Wrapped 2025). Las casillas se deforman como tela y avanzan lento.
      if (uMode > 0.5) {
        vec2 q = vec2(vUv.x * uAspect, vUv.y) * uDensity;
        q.x += uTime * uSpeed;
        q.y += sin(q.x * 0.55 + uTime * 0.7) * 0.45 * uWarp;
        q.x += sin(q.y * 0.45 - uTime * 0.5) * 0.35 * uWarp;
        float sq = sin(q.x * 3.14159) * sin(q.y * 3.14159);   // signo alterna como tablero
        float aw = fwidth(sq) * 1.2;
        ring = smoothstep(-aw, aw, sq);
      }
      // Modo 4: pista de baile — tablero en perspectiva bajo el horizonte (uCenter.y), avanza hacia ti
      if (uMode > 3.5) {
        float hz = uCenter.y;
        float dep = hz - vUv.y;
        if (dep > 0.0) {
          vec2 q = vec2((vUv.x - uCenter.x) * uAspect * 0.95 / dep, 0.5 / dep + uTime * uSpeed);
          float sq4 = sin(q.x * 3.14159) * sin(q.y * 3.14159);
          float aw4 = fwidth(sq4) * 1.2;
          ring = smoothstep(-aw4, aw4, sq4) * smoothstep(0.0, 0.16, dep) * smoothstep(0.02, 0.13, vUv.y);
        } else { ring = 0.0; }
      }
      // Modo 3: rayas tipo código de barras (Wrapped 2025). Anchos distintos por raya, avanzan lento.
      if (uMode > 2.5 && uMode < 3.5) {
        float gx = vUv.x * uAspect * uDensity + uTime * uSpeed;
        float idx = floor(gx);
        float wdt = 0.18 + 0.6 * hash(vec2(idx, 3.7));
        float fx = fract(gx);
        float aw3 = fwidth(gx) * 1.2;
        ring = (1.0 - smoothstep(wdt - aw3, wdt + aw3, fx)) * step(0.35, hash(vec2(idx, 9.1)));
      }
      // Modo 2: semitono (Wrapped 2025). Puntos en rejilla cuyo tamaño respira como una onda que sale del centro.
      if (uMode > 1.5 && uMode < 2.5) {
        vec2 g = vec2(vUv.x * uAspect, vUv.y) * uDensity;
        vec2 cell = fract(g) - 0.5;
        float wv = 0.5 + 0.5 * sin(d * 14.0 - uTime * 2.2);
        float rad = mix(0.08, 0.36, wv) * (0.35 + 0.65 * (1.0 - smoothstep(0.1, 1.1, d)));
        float dd = length(cell);
        float aw2 = fwidth(dd) * 1.2;
        ring = 1.0 - smoothstep(rad - aw2, rad + aw2, dd);
      }
      float dm = mix(d, min(d, d2), uDual);
      float far = 1.0 - smoothstep(uFadeIn, uFadeOut, dm);      // se apaga hacia la zona del texto
      float mask = 1.0 - smoothstep(uRadius - 0.004, uRadius, dm); // máscara de entrada
      float hole = smoothstep(uHole, uHole + 0.003, d) * mix(1.0, smoothstep(uHole, uHole + 0.003, d2), uDual);
      float band = mix(1.0, smoothstep(uBand.x, uBand.x + 0.003, vUv.y) * (1.0 - smoothstep(uBand.y - 0.003, uBand.y, vUv.y)), uBandOn);
      // Pulso: anillos tenues (uBase) y una onda brillante que sale del centro al ritmo (uPulse = segundos entre ondas)
      float rp = fract(uTime / max(uPulse, 0.001)) * 1.6;            // onda que sale del centro cada uPulse segundos
      float lit = uPulse > 0.0 ? exp(-pow((d - rp) / 0.07, 2.0)) : 1.0;
      float k = ring * uAmount * mix(uBase, 1.0, lit) * mix(uFloor, 1.0, far) * mask * hole * band;
      vec3 acc = mix(uAccent, uAccent2, smoothstep(0.4985, 0.5015, vUv.x) * uDual); // costura dura detrás de Spotify
      // Brillo que gira (vinil): dos lóbulos de luz que dan la vuelta
      k *= mix(1.0, 0.55 + 0.45 * pow(abs(cos(a - uTime * 1.6)), 6.0), uSheen);
      gl_FragColor = vec4(mix(uInk, acc, k), 1.0);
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
let staticScreen = false;

export const stage = {
  THREE, scene, camera, renderer,
  get reduced() { return reduced; },
  // Convierte una posición 3D a coordenadas de la diapositiva (1920 x 1080)
  toSlide(v) {
    const p = v.clone().project(camera);
    return { x: (p.x * 0.5 + 0.5) * 1920, y: (-p.y * 0.5 + 0.5) * 1080 };
  },
  // Paleta compartida
  color: { ink: 0x232323, paper: 0xEFF0EB, lime: 0x97CB10, red: 0xFF4834, lilac: 0xA99BFF, pink: 0xFF6FB5, bone2: 0xDFE0D8, ink2: 0x2E2E2E, green: 0x1ED760 },
  world,
};

// Lleva el mundo a los parámetros de una diapositiva. Los colores y valores se interpolan
// (con GSAP si está, si no de golpe) para que el fondo se transforme en vez de cortarse.
export function setWorld(spec = {}, dur = 1.1) {
  staticScreen = Boolean(spec.static);
  const C = stage.color;
  const ink = new THREE.Color(C[spec.ink] ?? C.ink), acc = new THREE.Color(C[spec.accent] ?? C.lime), acc2 = new THREE.Color(C[spec.accent2] ?? C.lilac);
  const to = {
    uAmount: spec.rings ?? 0, uDensity: spec.density ?? 13, uHole: spec.hole ?? 0,
    uSpeed: spec.speed ?? 0.32, uRadius: spec.radius ?? 2.5,
    uFadeIn: spec.fade?.[0] ?? 0.45, uFadeOut: spec.fade?.[1] ?? 0.9, uFloor: spec.floor ?? 0.07, uSheen: spec.sheen ?? 0, uWarp: spec.warp ?? 1, uDual: spec.center2 ? 1 : 0, uBandOn: spec.band ? 1 : 0, uSpeed2: spec.speed2 ?? spec.speed ?? 0.32, uPulse: spec.pulse ?? 0, uBase: spec.base ?? 1, uMode: ({ checker: 1, dots: 2, bars: 3, floor: 4 })[spec.mode] ?? 0,
  };
  const g = window.gsap;
  if (!g || reduced || dur === 0) {
    if (g) for (const uniform of Object.values(world)) {
      g.killTweensOf(uniform);
      if (typeof uniform.value === 'object') g.killTweensOf(uniform.value);
    }
    world.uInk.value.copy(ink); world.uAccent.value.copy(acc);
    for (const k in to) world[k].value = to[k];
    if (spec.center) world.uCenter.value.set(...spec.center);
    if (spec.center2) world.uCenter2.value.set(...spec.center2);
    world.uAccent2.value.copy(acc2);
    if (spec.band) world.uBand.value.set(...spec.band);
    return;
  }
  g.to(world.uInk.value, { r: ink.r, g: ink.g, b: ink.b, duration: dur, ease: 'expo.inOut', overwrite: true });
  g.to(world.uAccent.value, { r: acc.r, g: acc.g, b: acc.b, duration: dur, ease: 'expo.inOut', overwrite: true });
  for (const k in to) g.to(world[k], { value: to[k], duration: dur, ease: 'expo.inOut', overwrite: true });
  g.to(world.uAccent2.value, { r: acc2.r, g: acc2.g, b: acc2.b, duration: dur, ease: 'expo.inOut', overwrite: true });
  if (spec.center2) g.to(world.uCenter2.value, { x: spec.center2[0], y: spec.center2[1], duration: dur, ease: 'expo.inOut', overwrite: true });
  if (spec.band) g.to(world.uBand.value, { x: spec.band[0], y: spec.band[1], duration: dur, ease: 'expo.inOut', overwrite: true });
  if (spec.center) g.to(world.uCenter.value, { x: spec.center[0], y: spec.center[1], duration: dur, ease: 'expo.inOut', overwrite: true });
}

export function setReduced(v) { reduced = v; }

export function resize(r) {

  Object.assign(canvas.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  if (!renderer) return;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(r.width, r.height, false);
  world.uAspect.value = r.width / r.height;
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

// Foto del fondo actual (anillos + escena 3D) en un lienzo 2D: la diapositiva que sale la conserva
// mientras el fondo compartido ya cambia al de la nueva (sin esto, su fondo cambiaría a media transición).
export function snapshot() {
  const c = document.createElement('canvas');
  if (!renderer) return c;
  renderer.clear();
  renderer.render(bgScene, bgCam);
  if (current) { renderer.clearDepth(); renderer.render(scene, camera); }
  c.width = canvas.width; c.height = canvas.height;
  c.getContext('2d').drawImage(canvas, 0, 0);
  return c;
}

export function step(n) { if (current && current.step) current.step(n); }

function loop(now) {
  requestAnimationFrame(loop);
  if (!renderer || staticScreen) return;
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
