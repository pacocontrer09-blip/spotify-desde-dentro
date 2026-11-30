// r2-indicadores · Respaldo · CONTENIDO LISTO, FALTA EL DISEÑO
// La pantalla trae las ideas en orden de clic (data-step). Al diseñar, conservar estas frases.
export default {
  title: "Respaldo · Cómo lo mediríamos: indicadores",
  speaker: "Respaldo",
  time: "",
  theme: "ink",
  source: "Manual p. 12 · [G], [H]",
  html: `
    <p class="concept">Calidad del servicio</p>
    <h2 class="title in" style="--i:0">Respaldo · Indicadores y modelos de calidad</h2>
    <p class="say" data-step="0" style="margin-top:40px;max-width:1500px">Inicio exitoso = inicios con audio ÷ intentos de reproducción × 100</p>
    <p class="body" data-step="1" style="margin-top:20px;max-width:1500px">Tiempo de inicio P95 = segundos desde el toque hasta el audio que no supera el 95 % de los inicios exitosos</p>
    <p class="body" data-step="2" style="margin-top:20px;max-width:1500px">Interrupciones = sesiones con al menos una pausa involuntaria por carga ÷ sesiones con audio × 100</p>
    <p class="body" data-step="3" style="margin-top:20px;max-width:1500px">Satisfacción = respuestas de 4 o 5 ÷ respuestas válidas × 100, en escala de 1 a 5</p>
    <p class="body" data-step="5" style="margin-top:20px;max-width:1500px">Ejemplo hipotético: si de 10 000 veces que tocaron play, 9 700 sonaron, el inicio exitoso es 97 %. Si antes era 94 %, subió 3 puntos. Si la satisfacción no cambia, el problema está en otra parte del recorrido.</p>
    <p class="body" data-step="4" style="margin-top:20px;max-width:1500px">SERVQUAL: fiabilidad, capacidad de respuesta, seguridad, empatía y elementos tangibles. E-S-QUAL: eficiencia, cumplimiento, disponibilidad del sistema y privacidad.</p>`,
  notes: "Propuesta de medición semanal del equipo. Comparar el mismo segmento y periodo y reportar el tamaño de muestra. El 97 % de la diapositiva 10 es un ejemplo hipotético.\nEjemplo hipotético del manual (p. 12), sólo para preguntas: 9 700 de 10 000 intentos = 97 %. Si la semana anterior fue 94 % para el mismo grupo, subió 3 puntos porcentuales, que equivalen a +3.19 % relativo (3 ÷ 94). No es un dato de Spotify. P95 = el tiempo que tarda en empezar la música para 95 de cada 100 inicios exitosos; se usa en lugar del promedio porque el promedio esconde a quienes esperaron mucho.",
};
