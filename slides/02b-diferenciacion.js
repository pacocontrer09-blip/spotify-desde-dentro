// 02b · Leonardo · DISEÑO WRAPPED (fondo hueso, acento verde Spotify)
// Segunda parte de la antigua 02 (propuesta de Leo): por qué alguien elegiría Spotify frente a las alternativas.
// Cuatro fichas del mismo tamaño. Cada una tiene un pequeño visual en bucle que muestra SU prioridad:
//  Apple = onda de audio fina (fidelidad) · YouTube = la ficha alterna canción ↔ video · Amazon = sello HD que late.
//  Spotify = sus tres funciones se encienden por turnos al pulso del sistema.
import { splitChars, BEAT, EASE, DUR, maskIn, kick } from '../js/wr.js';
import { logo } from '../js/logos.js';

const wave = Array.from({ length: 22 }, (_, k) => `<i style="--k:${k}"></i>`).join('');
const ico = {
  find: '<svg viewBox="0 0 24 24"><path d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z"/></svg>',
  connect: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="8" height="15" rx="2"/><rect x="14" y="7" width="8" height="12" rx="2"/><circle cx="18" cy="14" r="2.2" fill="#1ED760"/></svg>',
  jam: '<svg viewBox="0 0 24 24"><circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M1 20c0-3.5 2.7-6 6-6s6 2.5 6 6zM11 20c0-3.5 2.7-6 6-6s6 2.5 6 6z"/></svg>',
};

export default {
  title: 'Qué hace que alguien elija Spotify',
  topic: 'Diferenciación frente a alternativas',
  speaker: 'Leonardo',
  time: '0:25',
  theme: 'paper',
  source: 'Manual p. 4, refs. [2–8]',
  world: { accent: 'lime', rings: 0 },
  html: `
    <div class="motif motif-check fade-bl" style="left:0;bottom:0;width:760px;height:420px;color:rgba(35,35,35,0.06)"></div>
    <div class="abs wr" style="left:128px;top:96px;width:1300px">
      <h2 class="wr-hero" data-hero style="font-size:104px;--w:100">
        <span class="ln">Qué hace que alguien</span>
        <span class="ln">elija Spotify</span>
      </h2>
    </div>

    <div class="alt-grid">
      <article class="alt alt-us" data-us>
        ${logo('spotify', '#232323', 78)}
        <h3>Spotify</h3>
        <ul class="alt-feats" data-feats>
          <li>${ico.find}<span>Descubre música nueva</span></li>
          <li>${ico.connect}<span>Sigue en otro equipo con Connect</span></li>
          <li>${ico.jam}<span>Comparte la selección con Jam</span></li>
        </ul>
      </article>
      <article class="alt" data-alt>
        ${logo('applemusic', '#FA243C', 78)}
        <h3>Apple Music</h3>
        <p>Prioriza la fidelidad con audio sin pérdida.</p>
        <div class="alt-wave" data-wave>${wave}</div>
      </article>
      <article class="alt" data-alt>
        ${logo('youtubemusic', '#FF0000', 78)}
        <h3>YouTube Music</h3>
        <p>Alterna entre la canción y su video cuando estén disponibles.</p>
        <div class="alt-toggle" data-toggle><span class="on">Canción</span><span>Video</span><i></i></div>
      </article>
      <article class="alt" data-alt>
        ${logo('amazonmusic', '#00A8E1', 78)}
        <h3>Amazon Music</h3>
        <p>Aprovecha el audio HD en planes y equipos compatibles.</p>
        <div class="alt-hd" data-hd>HD</div>
      </article>
    </div>
    <p class="alt-note" data-block>Las funciones varían por mercado, plan y dispositivo.</p>`,
  notes: "Idea en una frase: cada plataforma destaca en algo; Spotify junta descubrir, seguir en otro equipo y escuchar en grupo.\nExplicación sencilla: es como elegir dónde comer: uno va por el mejor sabor, otro por la vista; Spotify gana por la combinación.\nPalabras técnicas, en simple: Connect = seguir escuchando en otro equipo compatible, por ejemplo pasar la música del celular a una bocina. Jam = una sesión en la que varias personas agregan canciones a la misma lista.\n\nLO QUE SE DICE:\n«¿Por qué Spotify y no Apple Music, YouTube Music o Amazon Music? Cada uno destaca en algo: Apple en calidad de audio, YouTube en el video y Amazon en audio HD. Spotify combina tres cosas: te ayuda a descubrir música, te deja pasarla del celular a una bocina con Connect y armarla en grupo con Jam.»\n\nPARA LA RONDA DE PREGUNTAS:\nLa comparación es por necesidades de uso, no un ranking; las funciones cambian por país, aparato y plan (manual p. 4).",

  enter(el, { gsap, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const us = el.querySelector('[data-us]');
    const alts = el.querySelectorAll('[data-alt]');
    const feats = [...el.querySelectorAll('[data-feats] li')];
    const blocks = el.querySelectorAll('[data-block]');
    const toggle = el.querySelector('[data-toggle]');
    const hd = el.querySelector('[data-hd]');
    if (!gsap || reduced) { feats.forEach(f => f.classList.add('on')); return; }

    // Hoja de tiempos: 1) la ficha de Spotify se llena de verde desde abajo (héroe) · 2) título · 3) las otras tres en bloque
    const tl = gsap.timeline({ delay });
    tl.fromTo(us, { clipPath: 'inset(100% 0% 0% 0% round 30px)' }, { clipPath: 'inset(0% 0% 0% 0% round 30px)', duration: DUR.hero, ease: EASE.move, clearProps: 'clipPath' }, 0)
      .from(lines, { yPercent: 115, duration: DUR.hero, ease: EASE.in, stagger: 0.08 }, 0.1)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: EASE.in, stagger: 0.012 }, 0.1)
      .fromTo(feats, { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.5, ease: EASE.in, stagger: 0.08, clearProps: 'opacity,transform' }, 0.55);
    maskIn(tl, alts, 0.45, { stagger: 0.07, dur: 0.7 });
    maskIn(tl, blocks, 1.0);

    const loops = [];
    tl.add(() => {
      // Spotify: sus tres funciones se encienden por turnos, dos tiempos cada una
      let k = 0;
      const step = () => { feats.forEach((f, i) => f.classList.toggle('on', i === k)); k = (k + 1) % feats.length; };
      step();
      loops.push(gsap.timeline({ repeat: -1 }).add(step, BEAT * 2).to({}, { duration: BEAT * 2 }));
      // YouTube Music: alterna canción ↔ video cada compás
      const opts = toggle.querySelectorAll('span');
      loops.push(gsap.timeline({ repeat: -1 })
        .add(() => { opts[0].classList.remove('on'); opts[1].classList.add('on'); toggle.classList.add('v'); }, BEAT * 4)
        .add(() => { opts[1].classList.remove('on'); opts[0].classList.add('on'); toggle.classList.remove('v'); }, BEAT * 8));
      // Amazon Music: el sello HD da un golpe cada compás
      loops.push(kick(gsap, hd, { amount: 0.12, every: 4 }));
    }, 1.3);
    return () => { tl.kill(); loops.forEach(l => l.kill()); };
  },
};
