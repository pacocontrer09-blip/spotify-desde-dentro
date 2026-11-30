// 08 · Daniela · Fichas de escucha que se convierten en una tarjeta tipo Wrapped
export default {
  title: 'Con Wrapped, tu escucha regresa como historia',
  speaker: 'Daniela',
  time: '0:55',
  theme: 'pink',
  source: 'Manual pp. 7, 10, 14 · [13]',
  html: `
    <p class="concept">Emociones en el servicio · valor creado con datos de uso</p>
    <h2 class="title in" style="--i:0;max-width:980px;font-size:88px">Con Wrapped, tu escucha regresa como historia</h2>
    <p class="body in" style="--i:1;margin-top:12px;max-width:980px">Emoción: lo que sientes cuando algo te importa.</p>
    <div class="abs col" style="left:128px;top:370px;gap:10px">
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
    <div class="abs row" style="left:128px;top:872px;gap:12px;width:1000px" data-step="3"><p class="pill red" style="font-size:22px;white-space:nowrap">Publicidad en la sesión → molestia</p><p class="pill paper" style="font-size:22px;white-space:nowrap">Recomendaciones repetidas → frustración</p></div>
    <div class="abs row" style="left:128px;top:790px;gap:16px" data-step="2"><p class="pill">Orgullo</p><p class="pill">Nostalgia</p><p class="pill">Pertenencia</p></div>`,
  notes: "Idea en una frase: Un servicio también se siente: puede hacerte sentir orgullo y nostalgia, o molestia y frustración.\nExplicación sencilla: Es como ver fotos de tus vacaciones: te recuerdan cómo te sentiste, y eso hace que quieras volver.\nPalabras técnicas, en simple: Emociones en el servicio = lo que sientes al usarlo; influye en si regresas o no.\n\nLO QUE SE DICE:\n«Las emociones son lo que sentimos cuando algo nos importa, y cambian lo que recordamos y decidimos. [clic] Un buen ejemplo es Wrapped: Spotify te muestra tus hábitos de escucha del año para que te reconozcas en ellos y, si quieres, los compartas. [clic] Eso puede darte orgullo, nostalgia o sentido de pertenencia. Spotify diseña el formato; tú pones la escucha que le da sentido. [clic] Pero también hay emociones negativas: un anuncio a media sesión molesta, y que te recomienden lo mismo una y otra vez aburre o frustra. Y para recomendarte algo o resumir tu año, primero la música tiene que sonar.»\n\nPARA LA RONDA DE PREGUNTAS:\nLos datos de la tarjeta son ilustrativos. El manual (p. 7) pregunta: «¿La música te ayudó a concentrarte?» y «¿Qué fue lo más difícil de encontrar?»: un guardado dice qué hiciste, no cómo te sentiste. Relevo: Francisco retoma la última frase.",
};
