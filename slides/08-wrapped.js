// 08 · Daniela · Fichas de escucha que se convierten en una tarjeta tipo Wrapped
export default {
  title: 'Con Wrapped, tu escucha regresa como historia',
  speaker: 'Daniela',
  time: '0:45',
  theme: 'pink',
  source: 'Manual pp. 7, 10, 14 · [13]',
  html: `
    <p class="concept">Emociones en el servicio · valor creado con datos de uso</p>
    <h2 class="title in" style="--i:0;max-width:1000px">Con Wrapped, tu escucha regresa como historia</h2>
    <div class="abs col" style="left:128px;top:560px;gap:14px">
      ${['Lunes · 2 h', 'Camino a la escuela', 'Playlist para estudiar', 'Fiesta del viernes'].map((t, k) => `<p class="pill paper in" style="--i:${k + 1};align-self:flex-start;font-size:26px">${t}</p>`).join('')}
    </div>
    <div class="abs tilt-r" style="left:1160px;top:150px;width:520px">
      <div class="card c-ink pop" data-step="1" style="width:520px;height:760px;padding:40px;justify-content:space-between;overflow:hidden">
        <p class="small" style="color:var(--lime)">Tu año en audio · ilustrativo</p>
        <div style="background:var(--lime);height:150px;display:flex;align-items:center;padding-left:24px"><p class="mega" style="font-size:150px;color:var(--ink)">72 h</p></div>
        <div style="background:var(--red);height:150px;display:flex;align-items:center;padding-left:24px"><p class="mega" style="font-size:150px;color:var(--ink)">72 h</p></div>
        <div style="background:var(--lilac);height:150px;display:flex;align-items:center;padding-left:24px"><p class="mega" style="font-size:150px;color:var(--ink)">72 h</p></div>
        <p class="say" style="font-size:34px">Tu artista más escuchado te acompañó en exámenes.</p>
      </div>
    </div>
    <div class="abs row" style="left:128px;top:880px;gap:16px" data-step="2"><p class="pill">Sorpresa</p><p class="pill">Nostalgia</p><p class="pill">Ganas de compartir</p></div>`,
  notes: `«Esas escuchas también pueden regresar de otra forma. [clic] Wrapped toma una parte del historial y la convierte en un resumen que puedes reconocer y compartir. [clic] Puede sorprenderte qué artista apareció o darte nostalgia al recordar cuándo escuchabas su música. Spotify diseña el formato y tú aportas la escucha que le da sentido. Ahí se ve la dimensión emocional del servicio. Y tanto para recomendarte algo hoy como para resumir tu año, primero hay que lograr que la música suene.»
Los datos de la tarjeta son ilustrativos. Relevo: el siguiente ponente retoma esta última frase y abre la pantalla del reproductor.`,
};
