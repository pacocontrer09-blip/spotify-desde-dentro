// 04 · Leonardo · Flujo de dinero con flechas que se dibujan
export default {
  title: '¿Quién paga, quién cobra y qué recibe?',
  speaker: 'Leonardo',
  time: '0:50',
  theme: 'paper',
  source: 'Manual pp. 4–5, 8–9',
  html: `
    <style>
      .flow line, .flow path { stroke-dasharray: 600; stroke-dashoffset: 600; transition: stroke-dashoffset 900ms var(--ease-out); }
      .flow.on line, .flow.on path { stroke-dashoffset: 0; }
    </style>
    <p class="concept">Modelo de ingresos · acceso · caducidad</p>
    <h2 class="title in" style="--i:0">¿Quién paga, quién cobra y qué recibe?</h2>
    <div class="abs col" style="left:128px;top:360px;gap:28px" data-step="1">
      <div class="card c-lime" style="width:440px"><p class="say" style="font-size:36px">Premium</p><p class="small">Paga acceso por un periodo. El mes que no usas se vence.</p></div>
      <div class="card c-ink" style="width:440px"><p class="say" style="font-size:36px">Opción gratuita</p><p class="small">Escucha con anuncios.</p></div>
      <div class="card c-pink" style="width:440px"><p class="say" style="font-size:36px">Anunciantes</p><p class="small">Pagan por llegar a esa audiencia.</p></div>
    </div>
    <svg class="abs flow" data-step="1" style="left:580px;top:380px" width="300" height="440" viewBox="0 0 300 440" aria-label="Flechas de dinero que entran a Spotify"><g fill="none" stroke="#232323" stroke-width="8" stroke-linecap="round"><path d="M10 60 C 150 60, 150 220, 280 220"/><path d="M10 220 L 280 220"/><path d="M10 380 C 150 380, 150 220, 280 220"/></g></svg>
    <div class="abs sticker c-ink" style="left:880px;top:430px;width:300px;height:300px" data-step="1"><p class="mega" style="font-size:72px;color:var(--lime)">Spotify</p></div>
    <svg class="abs flow" data-step="2" style="left:1190px;top:560px" width="190" height="40" viewBox="0 0 190 40" aria-label="Flecha de regalías"><path d="M5 20 H 170 M150 5 L 175 20 L 150 35" fill="none" stroke="#FF4834" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="abs col" style="left:1390px;top:420px;gap:24px;width:400px" data-step="2">
      <div class="card c-red"><p class="say" style="font-size:36px">Regalías</p><p class="small">Van a titulares de derechos, según su participación en reproducciones elegibles.</p></div>
      <div class="card c-lilac"><p class="say" style="font-size:32px">Artistas</p><p class="small">Reciben lo que les toque según sus acuerdos.</p></div>
    </div>
    <p class="abs say" data-step="3" style="left:128px;top:880px;width:1664px;font-size:38px">Nuestra lectura: el catálogo atrae oyentes, la audiencia sostiene los ingresos y los titulares hacen posible el contenido.</p>`,
  notes: "Idea en una frase: El dinero entra por suscripciones y anuncios, y sale en regalías para los dueños de la música.\nExplicación sencilla: Es como una renta: pagas cada mes por usar algo que no es tuyo; si no lo usas ese mes, igual se te va.\nPalabras técnicas, en simple: Caducidad = lo que no usaste a tiempo no se guarda para después. Regalías = el pago a quien tiene los derechos de una canción.\n\nLO QUE SE DICE:\n«¿Cómo gana dinero? Hay dos entradas. Quien paga Premium compra acceso por mes, y si un mes no lo usa, ese mes se pierde: eso es la caducidad, otra característica de los servicios. Quien usa la versión gratis escucha con anuncios, y los anunciantes pagan por ese espacio. [clic] Y hay una salida: Spotify reparte regalías a los dueños de los derechos según su participación en las reproducciones, y los artistas reciben lo que diga su contrato. [clic] Nuestra lectura para un inversionista: el catálogo atrae oyentes, los oyentes generan ingresos y los dueños de la música hacen posible tener ese catálogo. Ahora, ¿cómo entra una canción nueva?»\n\nPARA LA RONDA DE PREGUNTAS:\nNo dar porcentajes de ingresos, márgenes ni rentabilidad: el manual no los calcula. Regalías de grabación: se distribuyen por participación en reproducciones elegibles; no hay una tarifa fija por reproducción (manual pp. 9, 16).",
};
