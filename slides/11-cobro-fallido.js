// 11-cobro-fallido · Francisco · CONTENIDO LISTO, FALTA EL DISEÑO
// La pantalla trae las ideas en orden de clic (data-step). Al diseñar, conservar estas frases.
export default {
  title: "Un cobro fallido pasa por varias manos",
  speaker: "Francisco",
  time: '1:00',
  theme: "paper",
  source: "Manual p. 13 · [I] · Aplicación conceptual",
  html: `
    <p class="concept">Sistemas de información: TPS · CRM · MIS · DSS · ERP</p>
    <h2 class="title in" style="--i:0">Un cobro fallido pasa por varias manos</h2>
    <p class="say" data-step="0" style="margin-top:40px;max-width:1500px">Falla el cobro de una suscripción Premium: ese ingreso está en riesgo.</p>
    <p class="body" data-step="1" style="margin-top:20px;max-width:1500px">Registrar lo que pasó (TPS) · atender a la persona (CRM) · ver si se repite (MIS) · decidir qué cambiar (DSS) · cuadrar las cuentas (ERP).</p>
    <p class="body" data-step="2" style="margin-top:20px;max-width:1500px">El mismo problema, visto por cinco áreas. Son ejemplos nuestros, no los sistemas reales de Spotify.</p>`,
  notes: "Idea en una frase: un mismo problema lo usan distintas áreas de la empresa para cosas distintas.\nExplicación sencilla: si en una tienda te cobran mal, la caja lo registra, atención a clientes te ayuda, el gerente revisa si pasa seguido, el dueño decide qué cambiar y contabilidad cuadra el dinero. Cada quien usa su propia herramienta.\n\nLO QUE SE DICE:\n«Y cuando algo falla con el dinero, ¿qué pasa por dentro? Imaginen que a alguien no le pasa el cobro de Premium: ese ingreso está en riesgo. [clic] Primero, un sistema registra el intento y si falló: es un TPS. Si la persona pide ayuda, otro sistema guarda su historial para atenderla: un CRM. Si pasa lo mismo con muchas personas, un reporte para gerentes lo detecta: un MIS. Para decidir qué cambiar, por ejemplo cuándo mandar el recordatorio de pago, se usa un DSS. Y al cierre del mes, un ERP cuadra cobros y reembolsos con la contabilidad. [clic] Es el mismo problema visto por cinco áreas. Son ejemplos nuestros: no sabemos qué sistemas usa Spotify por dentro.»\n\nPARA LA RONDA DE PREGUNTAS:\nDecisión de diseño del manual (p. 13): un mismo identificador del evento en todos los sistemas y que cada área vea sólo lo que necesita.",
};
