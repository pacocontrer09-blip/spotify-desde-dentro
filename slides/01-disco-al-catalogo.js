// 01 · Leonardo · DISEÑO WRAPPED
// Transición: los anillos de la portada se encogen y SE VUELVEN el vinil (mismo shader del fondo).
// Bucle: el disco se derrite en un catálogo de portadas y se vuelve a armar (licuefacción de recursos).
const S = { p: 0 }; // 0 = disco, 1 = catálogo (lo comparten el bucle GSAP y la escena 3D)
const CX = 1450, CY = 560, R = 300, LABEL = 92;

const split = el => {
  const txt = el.textContent; el.textContent = '';
  const inner = document.createElement('span');
  [...txt].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c === ' ' ? ' ' : c; inner.appendChild(s); });
  el.appendChild(inner); return inner;
};

export default {
  title: 'Del disco al catálogo',
  speaker: 'Leonardo',
  time: '0:50',
  theme: 'ink',
  source: 'Manual pp. 3–5, 9',
  world: { accent: 'lime', rings: 1, center: [CX / 1920, 1 - CY / 1080], density: 46, radius: R / 1080, hole: (LABEL + 3) / 1080, speed: 0, fade: [2, 3], floor: 1, sheen: 1, warp: 0.35 },
  html: `
    <div class="disc-label" data-label style="left:${CX - LABEL}px;top:${CY - LABEL}px;width:${LABEL * 2}px;height:${LABEL * 2}px"><i></i></div>

    <div class="abs col wr" style="left:128px;top:112px;width:960px">
      <h2 class="wr-hero" data-hero style="font-size:138px;--w:100">
        <span class="ln">Del disco</span>
        <span class="ln">al catálogo</span>
      </h2>

      <div class="timeline" data-tl style="margin-top:58px">
        <div class="tl-line"><b></b></div>
        <div class="tl-stop" data-stop><i></i><p class="tl-when">Antes</p><p class="tl-what">Disco</p><p class="tl-how">Comprabas el objeto: vinilo, casete o CD.</p></div>
        <div class="tl-stop" data-stop><i></i><p class="tl-when">Después</p><p class="tl-what">Descarga</p><p class="tl-how">Comprabas cada archivo, como en iTunes.</p></div>
        <div class="tl-stop now" data-stop><i></i><p class="tl-when">Hoy</p><p class="tl-what">Catálogo</p><p class="tl-how">Entras a un catálogo con licencia y escuchas lo que quieras.</p></div>
      </div>

      <p class="def" data-in style="margin-top:52px">Un servicio son actividades que resuelven una necesidad. La necesidad de escuchar no cambió: cambió cómo se cubre.</p>
      <div class="terms" data-in style="margin-top:30px">
        <p><b>Intangible.</b> Pagas el acceso, no un objeto.</p>
        <p><b>Licuefacción de recursos.</b> El audio se despega del disco y viaja por internet.</p>
      </div>
    </div>`,
  notes: "Idea en una frase: Antes comprabas la música; ahora pagas por poder escucharla cuando quieras.\nExplicación sencilla: Es como la diferencia entre comprar películas en DVD y tener Netflix: ya no guardas el disco, entras a un catálogo.\nPalabras técnicas, en simple: Licuefacción de recursos = el audio se 'despega' del disco físico y puede viajar por internet, como el agua que toma la forma de cualquier vaso.\n\nLO QUE SE DICE:\n«Antes, para escuchar una canción cuando quisieras, comprabas un disco: vinilo, casete o CD. Luego llegaron las descargas, como iTunes, donde comprabas cada archivo. Con Spotify ya no compras una copia: entras a un catálogo con licencia y escuchas lo que quieras, cuando quieras. El audio se separó del disco y ahora viaja por internet. Eso es un servicio: actividades e interacciones que resuelven una necesidad. La necesidad de escuchar música no cambió; cambió la forma de cubrirla. Y como no te llevas nada físico, decimos que el servicio es intangible: pagas por el acceso, no por un objeto.»\n\nPARA LA RONDA DE PREGUNTAS:\nLa definición viene de Fitzsimmons, Fitzsimmons y Bordoloi y de Vargo y Lusch (manual p. 5). Que el audio se separe del disco y se combine con datos es la licuefacción de recursos del marco de Lusch y Nambisan (p. 9).",

  enter(el, { gsap, stage, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(split);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const label = el.querySelector('[data-label]');
    const bar = el.querySelector('.tl-line b');
    const stops = el.querySelectorAll('[data-stop]');
    const ins = el.querySelectorAll('[data-in]');
    S.p = 0;
    if (!gsap || reduced) return;
    const w = stage.world;
    const R0 = R / 1080, H0 = (LABEL + 3) / 1080;

    const tl = gsap.timeline({ delay });
    tl.from(label, { scale: 0, duration: 0.9, ease: 'back.out(1.7)' }, 0.35)
      .from(lines, { yPercent: 115, duration: 1.0, ease: 'expo.out', stagger: 0.09 }, 0)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: 'expo.out', stagger: 0.015 }, 0)
      .from(bar, { scaleX: 0, duration: 1.1, ease: 'expo.inOut' }, 0.3)
      .from(stops, { y: 36, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: 0.16 }, 0.45)
      .from(ins, { y: 36, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1 }, 0.85);

    // Bucle: disco que gira → se derrite en portadas → el catálogo respira → vuelve a ser disco
    const loop = gsap.timeline({ repeat: -1, delay: delay + 2.2, defaults: { ease: 'expo.inOut' } });
    loop.to(S, { p: 1, duration: 1.3 }, 1.6)
        .to(w.uRadius, { value: 0, duration: 1.1 }, 1.6)
        .to(w.uHole, { value: 0, duration: 1.1 }, 1.6)
        .to(label, { scale: 0, duration: 0.8, ease: 'expo.in' }, 1.6)
        .to(stops[2], { '--glow': 1, duration: 0.6, ease: 'power2.out' }, 2.2)
        .to(S, { p: 0, duration: 1.3 }, 5.6)
        .to(w.uRadius, { value: R0, duration: 1.2 }, 5.9)
        .to(w.uHole, { value: H0, duration: 1.2 }, 5.9)
        .to(label, { scale: 1, duration: 0.9, ease: 'back.out(1.6)' }, 6.3)
        .to(stops[2], { '--glow': 0, duration: 0.6 }, 5.6)
        .to({}, { duration: 0.4 });

    return () => { tl.kill(); loop.kill(); S.p = 0; };
  },

  scene(THREE, stage) {
    const C = stage.color;
    const root = new THREE.Group();
    const U = (2 * 18 * Math.tan(THREE.MathUtils.degToRad(17.5))) / 1080; // unidades 3D por píxel (cámara a 18, 35°)
    root.position.set((CX - 960) * U, -(CY - 540) * U, 0);
    const cols = 5, N = 25, gap = 1.28;
    const geo = new THREE.BoxGeometry(1.1, 1.1, 0.06);
    const side = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.6 });
    const covers = [], to = [], seed = [];
    for (let k = 0; k < N; k++) {
      const face = new THREE.MeshStandardMaterial({ map: cover(THREE, k), roughness: 0.5 });
      const mesh = new THREE.Mesh(geo, [side, side, side, side, face, side]);
      covers.push(mesh); root.add(mesh);
      to.push(new THREE.Vector3((k % cols - 2) * gap, (2 - Math.floor(k / cols)) * gap, 0));
      seed.push(Math.random());
    }
    return {
      root,
      update(t) {
        const p = S.p;
        root.visible = p > 0.002;
        for (let k = 0; k < N; k++) {
          // cada portada sale del centro con retraso según su distancia (ola desde el disco)
          const dist = to[k].length() / 3.7;
          const e = Math.min(1, Math.max(0, (p - dist * 0.35) / 0.65));
          const ee = e * e * (3 - 2 * e);
          const ang = Math.atan2(to[k].y, to[k].x) + (1 - ee) * 2.2; // remolino al salir del disco
          const rad = to[k].length() * ee, m = covers[k];
          m.position.set(Math.cos(ang) * rad, Math.sin(ang) * rad, (1 - ee) * -2 + Math.sin(t * 1.4 + seed[k] * 6) * 0.18 * ee);
          m.rotation.set(Math.sin(t * 0.9 + seed[k] * 6) * 0.22 * ee, Math.cos(t * 0.8 + seed[k] * 6) * 0.22 * ee + (1 - ee) * 3, 0);
          m.scale.setScalar(Math.max(0.001, ee));
        }
      },
    };
  },
};

// Portadas con los motivos de Wrapped 2025: anillos, rayas, tablero, semitono, código de barras, círculo
const COLORS = ['#97CB10', '#A99BFF', '#FF4834', '#FF6FB5', '#EFF0EB'];
const texCache = {};
function cover(THREE, k) {
  if (texCache[k]) return texCache[k];
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n;
  const g = c.getContext('2d');
  const bg = COLORS[(k * 3 + Math.floor(k / 5)) % 5], ink = '#232323';
  g.fillStyle = bg; g.fillRect(0, 0, n, n); g.fillStyle = ink; g.strokeStyle = ink;
  const motif = (k * 7 + 3) % 6;
  if (motif === 0) { g.lineWidth = 11; for (let r = 18; r < 190; r += 26) { g.beginPath(); g.arc(n * 0.62, n * 0.6, r, 0, 7); g.stroke(); } }
  else if (motif === 1) { g.save(); g.translate(n / 2, n / 2); g.rotate(-0.6); for (let x = -260; x < 260; x += 34) g.fillRect(x, -260, 15, 520); g.restore(); }
  else if (motif === 2) { const q = n / 6; for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) if ((x + y) % 2) g.fillRect(x * q, y * q, q, q); }
  else if (motif === 3) { for (let y = 12; y < n; y += 22) for (let x = 12; x < n; x += 22) { const r = 2 + 8 * (x + y) / (2 * n); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
  else if (motif === 4) { let x = 26; while (x < n - 26) { const w = 3 + ((x * 13) % 4) * 4; g.fillRect(x, 54, w, 150); x += w + 6 + ((x * 7) % 3) * 4; } }
  else { g.beginPath(); g.arc(n * 0.5, n * 0.56, 78, 0, 7); g.fill(); g.fillStyle = bg; g.beginPath(); g.arc(n * 0.5, n * 0.56, 14, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return (texCache[k] = t);
}
