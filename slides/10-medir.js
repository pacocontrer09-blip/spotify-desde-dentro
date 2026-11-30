// 10-medir · Francisco · CONTENIDO LISTO, FALTA EL DISEÑO
// La pantalla trae las ideas en orden de clic (data-step). Al diseñar, conservar estas frases.
export default {
  title: "¿Cómo sabemos si el servicio es bueno?",
  speaker: "Francisco",
  time: '1:00',
  theme: "ink",
  source: "Manual p. 12 · [G], [H]",
  html: `
    <p class="concept">Modelos de calidad: SERVQUAL y E-S-QUAL</p>
    <h2 class="title in" style="--i:0">¿Cómo sabemos si el servicio es bueno?</h2>
    <p class="say" data-step="0" style="margin-top:40px;max-width:1500px">Esperas que la canción empiece al instante. Si tarda, hay una brecha entre lo que esperabas y lo que recibiste.</p>
    <p class="body" data-step="1" style="margin-top:20px;max-width:1500px">SERVQUAL mide esa brecha en cinco cosas: que reproduzca sin errores · que te ayuden si hay un problema · que confíes en sus controles · que considere distintas necesidades · cómo se ve la app.</p>
    <p class="body" data-step="2" style="margin-top:20px;max-width:1500px">E-S-QUAL hace lo mismo para apps: ¿fue fácil reproducir? ¿estaba la canción? ¿funcionó? ¿entendiste qué datos compartías?</p>
    <p class="body" data-step="3" style="margin-top:20px;max-width:1500px">En el sistema medimos dos cosas: de cada cien veces que alguien toca play, cuántas sí suenan, y cuánto esperan los que más tardan.</p>
    <p class="say" data-step="4" style="margin-top:20px;max-width:1500px">La canción puede arrancar perfecto y aun así no gustarte. Por eso se mide lo que hace el sistema y lo que siente la persona.</p>`,
  notes: "Idea en una frase: un servicio es bueno cuando lo que recibes es igual o mejor que lo que esperabas, y eso se mide.\nExplicación sencilla: es como pedir comida a domicilio. Si te dijeron 20 minutos y llega en 40, aunque la comida esté rica te queda un mal sabor. Esa diferencia entre lo que esperabas y lo que pasó es lo que miden los modelos de calidad.\nPalabras técnicas, en simple: Brecha = la diferencia entre lo que esperabas y lo que recibiste. SERVQUAL = modelo de Parasuraman, Zeithaml y Berry para medir esa brecha. E-S-QUAL = la versión para servicios digitales, como apps y páginas.\n\nLO QUE SE DICE:\n«Cuando le das play esperas que empiece al instante. Si tarda, hay una brecha entre lo que esperabas y lo que recibiste. [clic] Medir esa brecha es la idea de SERVQUAL, que revisa cinco cosas: que funcione sin errores, que te ayuden si hay un problema, que confíes en él, que se adapte a ti y cómo se ve. [clic] Para apps existe E-S-QUAL: ¿fue fácil?, ¿estaba lo que buscabas?, ¿funcionó?, ¿entendiste qué datos compartías? [clic] Y en el sistema medimos dos cosas simples: de cada cien veces que alguien toca play, cuántas sí suenan, y cuánto esperan los que más tardan. [clic] Las dos miradas importan: la canción puede arrancar perfecto y aun así no gustarte.»\n\nPARA LA RONDA DE PREGUNTAS:\nNombres de las dimensiones. SERVQUAL (Parasuraman, Zeithaml y Berry): fiabilidad, capacidad de respuesta, seguridad, empatía y elementos tangibles. E-S-QUAL: eficiencia, cumplimiento, disponibilidad del sistema y privacidad. Los dos indicadores son inicio exitoso y tiempo de inicio P95; fórmulas y el ejemplo hipotético del 97 % en el respaldo r2.",
};
