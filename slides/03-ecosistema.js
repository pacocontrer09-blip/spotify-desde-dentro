// 03 · Leonardo · Escena 3D: el ecosistema completo, con flujos que viajan entre actores
import { approach } from '../js/stage.js';

const actors = [
  { id: 'artistas', name: 'Artistas y creadores', c: 'red' },
  { id: 'sellos', name: 'Sellos y distribuidoras', c: 'lilac' },
  { id: 'titulares', name: 'Titulares de derechos', c: 'pink' },
  { id: 'oyentes', name: 'Oyentes', c: 'lime' },
  { id: 'anunciantes', name: 'Anunciantes', c: 'paper' },
  { id: 'socios', name: 'Socios tecnológicos', c: 'lilac' },
];
// Relaciones con su palabra corta
const links = [
  ['artistas', 'sellos', 'catálogo'], ['sellos', 'centro', 'catálogo'], ['centro', 'oyentes', 'reproducción'],
  ['oyentes', 'centro', 'preferencias'], ['anunciantes', 'centro', 'publicidad'], ['centro', 'titulares', 'regalías'],
  ['titulares', 'artistas', 'regalías'], ['socios', 'centro', 'reproducción'],
];

export default {
  title: 'Todo está relacionado',
  speaker: 'Leonardo',
  time: '1:00',
  theme: 'ink',
  source: 'Manual pp. 8–9 · Elaboración propia',
  html: `
    <h2 class="title in" style="--i:0">Todo está relacionado</h2>
    <p class="body in" style="--i:1;margin-top:16px;max-width:1400px">Ecosistema de servicios: la red de quienes dan y reciben algo, con reglas compartidas (marco de Lusch y Nambisan).</p>
    <div class="abs node-label" data-node="centro"><p class="pill lime" style="font-size:34px">Spotify</p></div>
    ${actors.map(a => `<div class="abs node-label" data-node="${a.id}"><p class="pill ${a.c}">${a.name}</p></div>`).join('')}
    <div class="abs row" style="left:128px;bottom:110px;gap:12px;flex-wrap:wrap;width:1664px">
      ${['catálogo', 'audiencia', 'regalías', 'preferencias', 'publicidad', 'reproducción'].map((w, k) => `<p class="pill line in" style="--i:${k + 3};font-size:22px">${w}</p>`).join('')}
    </div>`,
  notes: "Idea en una frase: Para que suene una canción participan muchas personas y empresas que dependen unas de otras.\nExplicación sencilla: Es como un equipo de fútbol: si falla el portero, pierde todo el equipo aunque los demás jueguen bien.\nPalabras técnicas, en simple: Ecosistema de servicios = la red de todos los que aportan algo y reciben algo a cambio, con reglas compartidas.\n\nLO QUE SE DICE:\n«Para que suene una sola canción participan muchos. La artista pone la música. Un sello o una distribuidora la sube al catálogo. Los dueños de los derechos autorizan que se use. Tú, como oyente, pones tu atención, y lo que escuchas le dice a Spotify qué te gusta. Los anunciantes pagan por llegar a ti y los socios tecnológicos hacen que suene en tu celular o tu bocina. Spotify coordina todo, y si uno falla, fallan todos. A esa red de personas y empresas que dan y reciben algo, con reglas compartidas, se le llama ecosistema de servicios. Para analizarlo usamos el marco de Lusch y Nambisan, que tiene tres partes: el ecosistema, la plataforma y la cocreación. Las vamos a ir viendo.»\n\nPARA LA RONDA DE PREGUNTAS:\nDistinguir a los titulares de derechos musicales de los accionistas que escuchan la presentación. Dónde se ve cada parte del marco: ecosistema en 03 y 05; plataforma en 01 (el audio se separa del disco), 07 (reunir catálogo, datos y curaduría) y 09 (funciones conectadas); cocreación en 06.",
  scene(THREE, stage) {
    const C = stage.color;
    const root = new THREE.Group();
    root.position.set(0, -0.6, 0);
    const pos = { centro: new THREE.Vector3(0, 0, 0) };
    actors.forEach((a, k) => {
      const ang = (k / actors.length) * Math.PI * 2 + Math.PI / 2;
      pos[a.id] = new THREE.Vector3(Math.cos(ang) * 6.2, Math.sin(ang) * 3.3, Math.sin(ang * 2) * 1.2);
    });
    const nodes = {};
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 3), new THREE.MeshStandardMaterial({ color: C.lime, roughness: 0.3, metalness: 0.1 }));
    root.add(core); nodes.centro = core;
    actors.forEach(a => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 16), new THREE.MeshStandardMaterial({ color: C[a.c], roughness: 0.4 }));
      s.position.copy(pos[a.id]); s.scale.setScalar(0.001); root.add(s); nodes[a.id] = s;
    });
    const lineMat = new THREE.LineBasicMaterial({ color: 0x5a5a5a, transparent: true, opacity: 0 });
    const pts = [];
    links.forEach(([a, b]) => pts.push(pos[a], pos[b]));
    const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lineMat);
    root.add(lines);
    // Pulsos que viajan por cada relación
    const pulses = links.map(([a, b], k) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8), new THREE.MeshBasicMaterial({ color: k % 2 ? C.lime : C.pink }));
      p.userData = { a: pos[a], b: pos[b], o: k * 0.37 };
      root.add(p); return p;
    });
    const labels = [...document.querySelectorAll('[data-node]')];
    const v = new THREE.Vector3();
    let grow = 0;
    return {
      root,
      update(t, dt) {
        grow = stage.reduced ? 1 : approach(grow, 1, dt, 2.2);
        root.rotation.y = Math.sin(t * 0.25) * 0.25;
        root.rotation.x = Math.sin(t * 0.18) * 0.08;
        core.rotation.y = t * 0.4;
        actors.forEach((a, k) => {
          const e = Math.min(1, Math.max(0, grow * 1.6 - k * 0.08));
          nodes[a.id].scale.setScalar(Math.max(0.001, e));
          nodes[a.id].position.y = pos[a.id].y + Math.sin(t * 1.3 + k) * 0.08;
        });
        lineMat.opacity = Math.min(1, grow * 1.2) * 0.9;
        pulses.forEach(p => {
          const u = ((t * 0.35 + p.userData.o) % 1);
          p.position.lerpVectors(p.userData.a, p.userData.b, u);
          p.visible = grow > 0.6 && !stage.reduced;
        });
        root.updateMatrixWorld();
        labels.forEach(el => {
          const n = nodes[el.dataset.node]; if (!n) return;
          n.getWorldPosition(v); v.y += el.dataset.node === 'centro' ? 1.7 : 0.85;
          const s = stage.toSlide(v);
          el.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%)`;
          el.style.opacity = el.dataset.node === 'centro' ? 1 : Math.min(1, grow * 1.4);
        });
      },
    };
  },
};
