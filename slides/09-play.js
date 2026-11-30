// 09-play · Francisco · CONTENIDO LISTO, FALTA EL DISEÑO
// La pantalla trae las ideas en orden de clic (data-step). Al diseñar, conservar estas frases.
export default {
  title: "Qué tiene que funcionar cuando le das play",
  speaker: "Francisco",
  time: "1:00",
  theme: "lilac",
  source: "Manual p. 11 · Mapa conceptual del equipo · [F]",
  html: `
    <p class="concept">Procesos · mapa del servicio · simultaneidad · modularidad</p>
    <h2 class="title in" style="--i:0">Qué tiene que funcionar cuando le das play</h2>
    <p class="say" data-step="0" style="margin-top:40px;max-width:1500px">Tú ves tres momentos: eliges, empieza a sonar y sigues escuchando.</p>
    <p class="body" data-step="1" style="margin-top:20px;max-width:1500px">Detrás, sin que lo veas: revisar que la canción exista y que la puedas oír, preparar el audio y mandarlo sin cortes.</p>
    <p class="body" data-step="2" style="margin-top:20px;max-width:1500px">Si algo falla detrás, tú lo sientes adelante. Es un mapa nuestro para entender el servicio, no el sistema real de Spotify.</p>`,
  notes: "Idea en una frase: lo que ves en la app es sólo la mitad del servicio.\nExplicación sencilla: es como un restaurante. Tú ves al mesero y tu plato; no ves la cocina, pero si la cocina falla, tu comida llega tarde.\n«Le das play, ves cargar la canción y esperas oírla. [clic] Mientras tanto, hay que identificar la pista, comprobar que puedes escucharla y mandarte el audio sin cortes. [clic] Eso es un proceso: pasos que convierten una petición (\"quiero oír esta canción\") en un resultado (oírla sin que se corte).»\nPara verlo usamos un mapa de servicio (método de Bitner, Ostrom y Morgan): arriba lo que ve el oyente (evidencia, sus acciones y lo que responde la app) y abajo lo que no ve (operación interna y soporte: catálogo y licencias, red y dispositivo, infraestructura y monitoreo).\nSimultaneidad, una de las 5 características: cuando escuchas en línea, el servicio se produce y se usa al mismo tiempo; el audio llega mientras lo oyes.\nModularidad: búsqueda, reproducción y cuenta se pueden ver como piezas separadas que se conectan. Sirve para ubicar dónde está el problema.\nSi una canción no está disponible, conviene explicar por qué para que la persona no crea que falla su teléfono. Si tarda en cargar, es otra falla y se mide distinto.\nEl otro proceso, el de la artista: entrega su canción y sus datos por una distribuidora, revisa su perfil, publica y ve sus estadísticas en Spotify for Artists.\nAclarar siempre: es un mapa que hicimos nosotros para analizar, no cómo opera Spotify por dentro.",
};
