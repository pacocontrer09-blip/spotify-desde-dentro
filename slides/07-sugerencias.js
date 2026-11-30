// 07 · Daniela · Lo que escuchas → perfil de gustos → sugerencias
export default {
  title: '¿Por qué Spotify te sugiere esa canción?',
  speaker: 'Daniela',
  time: '0:55',
  theme: 'lilac',
  source: 'Manual pp. 9–10, 14 · [5], [15]',
  html: `
    <style>
      .eq rect { transform-origin: bottom; transform-box: fill-box; animation: eq 900ms var(--ease-out) both; }
      @keyframes eq { from { transform: scaleY(0); } to { transform: scaleY(1); } }
    </style>
    <h2 class="title in" style="--i:0">¿Por qué Spotify te sugiere esa canción?</h2>
    <div class="row" style="margin-top:70px;gap:28px;align-items:center">
      <div class="card c-ink in" style="--i:1;width:440px"><p class="say" style="font-size:38px">Lo que escuchas</p>
        <svg class="eq" width="360" height="120" viewBox="0 0 360 120" aria-label="Barras de ecualizador"><g fill="#97CB10">${[70, 110, 50, 95, 30, 80, 60].map((h, k) => `<rect x="${k * 52}" y="${120 - h}" width="36" height="${h}" rx="8" style="animation-delay:${200 + k * 80}ms"/>`).join('')}</g></svg>
      </div>
      <p class="mega in" style="--i:2;font-size:80px">→</p>
      <div class="card c-paper in" style="--i:3;width:440px"><p class="say" style="font-size:38px">Perfil de gustos</p><p class="small">Se alimenta de tus señales de escucha e interacción</p></div>
      <p class="mega in" style="--i:4;font-size:80px">→</p>
      <div class="card c-lime in" style="--i:5;width:440px"><p class="say" style="font-size:38px">Sugerencias</p><p class="small">Descubrimiento semanal y el DJ, que combina IA y criterio editorial</p></div>
    </div>
    <p class="body in" style="--i:6;margin-top:36px">Personalización con inteligencia artificial: sistemas que aprenden de tus señales de escucha para recomendarte algo. Reunir catálogo, tus datos y selección de expertos en el momento justo es densidad de recursos.</p>
    <div class="row" style="margin-top:28px;gap:24px;align-items:center" data-step="1">
      <p class="pill red" style="font-size:32px">¿Una canción para la tarea = tu favorita?</p>
      <p class="pill" style="font-size:32px">Puedes reducir su influencia en tu perfil</p>
    </div>`,
  notes: "Idea en una frase: Spotify aprende de lo que escuchas para sugerirte música, y tú puedes corregirlo si se equivoca.\nExplicación sencilla: Es como un amigo que te recomienda canciones porque sabe qué te gusta; si un día te ve escuchando algo para una tarea, puede confundirse.\nPalabras técnicas, en simple: Perfil de gustos = lo que Spotify cree que te gusta según lo que escuchas. Densidad de recursos = juntar en un solo momento justo lo que te sirve: catálogo, tus datos y la selección de expertos. DJ = función que combina sugerencias hechas con IA con el criterio de editores de Spotify; donde está disponible, le puedes pedir qué escuchar.\n\nLO QUE SE DICE:\n«¿Por qué Spotify te sugiere esa canción? Lo que escuchas y guardas son señales. Con esas señales arma tu perfil de gustos, y con ese perfil te sugiere música, por ejemplo en Descubrimiento semanal o con el DJ. Aquí entra la inteligencia artificial: sistemas que aprenden de los datos para recomendarte algo. El DJ, además, combina esa IA con el criterio de editores. [clic] Pero si escuchas una canción muchas veces para una tarea, el sistema puede creer que es tu favorita. Por eso puedes reducir la influencia de esa canción en tu perfil. La IA sirve cuando te ayuda y cuando tú la puedes corregir.»\n\nPARA LA RONDA DE PREGUNTAS:\nNo atribuir un efecto exacto o inmediato a saltarse una canción. Los modos de reproducción aleatoria no están en el manual.",
};
