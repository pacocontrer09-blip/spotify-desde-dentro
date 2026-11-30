// 11-cobro-fallido · Francisco · CONTENIDO LISTO, FALTA EL DISEÑO
// La pantalla trae las ideas en orden de clic (data-step). Al diseñar, conservar estas frases.
export default {
  title: "Un cobro fallido pasa por varias manos",
  speaker: "Francisco",
  time: "1:00",
  theme: "paper",
  source: "Manual p. 13 · [I] · Aplicación conceptual",
  html: `
    <p class="concept">Sistemas de información: TPS · CRM · MIS · DSS · ERP</p>
    <h2 class="title in" style="--i:0">Un cobro fallido pasa por varias manos</h2>
    <p class="say" data-step="0" style="margin-top:40px;max-width:1500px">Falla el cobro de una suscripción Premium.</p>
    <p class="body" data-step="1" style="margin-top:20px;max-width:1500px">Registrar lo que pasó (TPS) · atender a la persona (CRM) · ver si se repite (MIS) · decidir qué cambiar (DSS) · cuadrar las cuentas (ERP).</p>
    <p class="body" data-step="2" style="margin-top:20px;max-width:1500px">El mismo evento, cinco preguntas distintas. Es nuestra aplicación de lo visto en clase.</p>`,
  notes: "Idea en una frase: un mismo problema lo usan distintas áreas de la empresa para cosas distintas.\nExplicación sencilla: si en una tienda te cobran mal, la caja lo registra, atención a clientes te ayuda, el gerente revisa si pasa seguido, el dueño decide qué cambiar y contabilidad cuadra el dinero. Cada quien usa su propia herramienta.\n«Si falla una renovación, alguien necesita ver qué pasó con el cobro. [clic] Registrar el intento es trabajo de un TPS, un sistema que anota operaciones. Si la persona pide ayuda, un CRM guarda su historial para darle seguimiento. Si varias renovaciones fallan por el mismo medio de pago, un MIS lo resume en un reporte para los gerentes. Un DSS ayuda a comparar opciones, por ejemplo si conviene mandar el recordatorio de pago en otro momento. Y un ERP cuadra cobros y reembolsos con la contabilidad al cierre del mes. [clic] Cada área usa el mismo acontecimiento para resolver una pregunta distinta.»\nDecisión de diseño del manual: que el evento tenga el mismo número de identificación en todos los sistemas, y que cada área vea sólo lo que necesita para su trabajo.\nAclarar: no sabemos qué sistemas usa Spotify por dentro; aplicamos los cinco tipos vistos en clase a una situación real (los cobros de Premium sí existen).",
};
