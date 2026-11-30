// r2-indicadores · Respaldo · CONTENIDO LISTO, FALTA EL DISEÑO
// La pantalla trae las ideas en orden de clic (data-step). Al diseñar, conservar estas frases.
export default {
  title: "Respaldo · Indicadores y modelos de calidad",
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
    <p class="body" data-step="4" style="margin-top:20px;max-width:1500px">SERVQUAL: fiabilidad, capacidad de respuesta, seguridad, empatía y elementos tangibles. E-S-QUAL: eficiencia, cumplimiento, disponibilidad del sistema y privacidad.</p>`,
  notes: "Propuesta de medición semanal del equipo. Comparar el mismo segmento y periodo y reportar el tamaño de muestra. El 97 % de la diapositiva 10 es un ejemplo hipotético.",
};
