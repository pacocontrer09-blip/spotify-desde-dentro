// NN · Ponente · PLANTILLA DEL SISTEMA WRAPPED (copia este archivo, renómbralo y agrégalo a js/order.js)
// Lee docs/SISTEMA_DE_DISENO.md antes de empezar. Ejemplos completos: slides/02, 03 y 04.
import { splitChars, BEAT, EASE, DUR, maskIn, kick } from '../js/wr.js';
import { logo } from '../js/logos.js';

export default {
  title: 'Título que se ve en el índice',
  speaker: 'Nombre',
  time: '0:45',
  theme: 'ink',                    // ink (carbón) o paper (hueso): alterna con la diapositiva anterior
  source: 'Manual pp. X–Y',
  world: { accent: 'lilac', rings: 1, center: [0.72, 0.5], hole: 0.12, density: 11, speed: 0.12, warp: 0.5,
           fade: [0.2, 0.6], floor: 0, base: 0.2, pulse: BEAT * 4 },
  html: `
    <div class="abs wr" style="left:128px;top:104px;width:760px">
      <h2 class="wr-hero" data-hero style="font-size:110px;--w:100">
        <span class="ln">Primera línea</span>
        <span class="ln">del título</span>
      </h2>
      <p class="lead" data-block style="margin-top:28px">La idea en una frase, con un ejemplo cotidiano.</p>
      <p class="lead" data-block style="margin-top:20px"><b>Concepto.</b> Definición de una frase.</p>
    </div>
    <div class="abs" data-hero-visual style="left:1180px;top:340px;width:520px;height:400px">
      <!-- El visual que explica la idea (diagrama, foto en .wr-circle, logos con logo(...)) -->
    </div>`,
  notes: "Idea en una frase: …\nExplicación sencilla: …\nPalabras técnicas, en simple: …\n\nLO QUE SE DICE:\n«…»\n\nPARA LA RONDA DE PREGUNTAS:\n…",

  enter(el, { gsap, stage, reduced, delay }) {
    const lines = [...el.querySelectorAll('[data-hero] .ln')].map(splitChars);
    const chars = el.querySelectorAll('[data-hero] .ch');
    const blocks = el.querySelectorAll('[data-block]');
    const visual = el.querySelector('[data-hero-visual]');
    if (!gsap || reduced) return;   // sin movimiento: todo queda visible tal cual

    const w = stage.world;
    // Hoja de tiempos: 1) héroe · 2) título · 3) texto en bloque
    const tl = gsap.timeline({ delay });
    tl.fromTo(w.uRadius, { value: 0 }, { value: 2.5, duration: 2.2, ease: EASE.in }, 0)
      .fromTo(visual, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: DUR.hero, ease: EASE.hero }, 0)
      .from(lines, { yPercent: 115, duration: DUR.hero, ease: EASE.in, stagger: 0.08 }, 0.15)
      .fromTo(chars, { '--w': 62 }, { '--w': 100, duration: 1.2, ease: EASE.in, stagger: 0.012 }, 0.15);
    maskIn(tl, blocks, 0.7, { stagger: 0.12 });

    // Bucle que EXPLICA algo, al pulso del sistema
    const loops = [kick(gsap, visual, { amount: 0.03, every: 2 })];
    return () => { tl.kill(); loops.forEach(l => l.kill()); };
  },
};
