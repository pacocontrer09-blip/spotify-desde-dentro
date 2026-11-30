// 01 · Leonardo · Escena 3D: un vinil que gira y se desarma en un catálogo de portadas
import { approach } from '../js/stage.js';

export default {
  title: 'Del disco al catálogo',
  speaker: 'Leonardo',
  time: '0:35',
  theme: 'ink',
  source: 'Manual pp. 3–5, 9',
  html: `
    <p class="concept">De la propiedad al acceso · intangibilidad · licuefacción de recursos</p>
    <h2 class="title in" style="--i:0">Del disco al catálogo</h2>
    <div class="abs col" style="left:128px;top:620px;width:620px;gap:20px">
      <p class="say" data-step="0">Antes: comprabas una copia.</p>
      <p class="say" data-step="1" style="color:var(--lime)">Ahora: entras a un catálogo licenciado y reproduces bajo demanda.</p>
    </div>`,
  notes: `«Antes, para volver a escuchar una canción cuando quisiéramos, comprábamos un disco o una descarga. [clic] Con Spotify, en lugar de comprar una copia, entramos a un catálogo licenciado y reproducimos bajo demanda. La música digital hizo posible separar el audio del disco y ofrecerlo por internet. Spotify convirtió ese acceso en un servicio que usamos continuamente. Por eso tiene que funcionar cada vez que volvemos a abrirlo.»
Etiqueta: paso de la propiedad al acceso, intangibilidad y licuefacción de recursos (el audio se separa de su soporte).`,
  scene(THREE, stage) {
    const C = stage.color;
    const root = new THREE.Group();
    root.position.set(3.2, 0.3, 0);
    // Vinil
    const disc = new THREE.Group();
    const vinyl = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, 0.12, 96), new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.35, metalness: 0.2 }));
    vinyl.rotation.x = Math.PI / 2;
    disc.add(vinyl);
    for (let r = 1.6; r < 3.3; r += 0.28) {
      const g = new THREE.Mesh(new THREE.RingGeometry(r, r + 0.03, 96), new THREE.MeshBasicMaterial({ color: 0x3a3a3a }));
      g.position.z = 0.065; disc.add(g);
    }
    const label = new THREE.Mesh(new THREE.CircleGeometry(1.2, 64), new THREE.MeshStandardMaterial({ color: C.lime }));
    label.position.z = 0.07; disc.add(label);
    disc.rotation.x = -0.35; disc.rotation.y = -0.5;
    root.add(disc);
    // Catálogo: portadas en cuadrícula
    const palette = [C.lime, C.red, C.lilac, C.pink, C.paper];
    const N = 48, cols = 8;
    const tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(0.82, 0.82, 0.08), new THREE.MeshStandardMaterial({ roughness: 0.5 }), N);
    const from = [], to = [], col = new THREE.Color(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3();
    for (let k = 0; k < N; k++) {
      const a = (k / N) * Math.PI * 2, rr = 1.4 + (k % 4) * 0.45;
      from.push(new THREE.Vector3(Math.cos(a) * rr, Math.sin(a) * rr, 0));
      to.push(new THREE.Vector3((k % cols - (cols - 1) / 2) * 0.98, (Math.floor(k / cols) - 2.5) * -0.98, 0));
      tiles.setColorAt(k, col.setHex(palette[k % palette.length]));
    }
    root.add(tiles);
    let target = 0, mix = 0;
    return {
      root,
      step(n) { target = n >= 1 ? 1 : 0; },
      update(t, dt) {
        mix = stage.reduced ? target : approach(mix, target, dt, 3);
        disc.rotation.z = -t * 1.2;
        disc.scale.setScalar(1 - mix * 0.999);
        tiles.visible = mix > 0.01;
        for (let k = 0; k < N; k++) {
          const delay = (k % cols) * 0.02 + Math.floor(k / cols) * 0.03;
          const e = Math.min(1, Math.max(0, (mix - delay) / (1 - 0.3)));
          const p = from[k].clone().lerp(to[k], e);
          q.setFromEuler(new THREE.Euler(-0.35 * (1 - e), (1 - e) * 2 + Math.sin(t * 0.8 + k) * 0.08 * e, 0));
          sc.setScalar(Math.max(0.001, e));
          tiles.setMatrixAt(k, m.compose(p, q, sc));
        }
        tiles.instanceMatrix.needsUpdate = true;
        root.rotation.y = Math.sin(t * 0.3) * 0.15;
      },
    };
  },
};
