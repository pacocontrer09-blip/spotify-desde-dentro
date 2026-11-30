# Referencias de animación para la presentación estilo Wrapped

Búsqueda del 30-nov-2026. 24 referencias en tres grupos (más la sección "Lo más reciente" al inicio, que apunta a ellas).
Todos los enlaces se comprobaron: abren con HTTP 200 o, cuando bloquean a los bots (403), se abrieron en Chrome real. Los que no se pudieron abrir de ninguna forma van marcados "no verificado".
Honestidad sobre el movimiento: no se vio el video de los shots, se leyó su descripción y etiquetas. Las duraciones y curvas de easing que no aparecen en la fuente se dejan como propuesta propia (marcadas "propuesta").
No se descargó nada.

Temas de diapositiva usados: disco→catálogo (DC), ecosistema de actores (EA), dinero (DI), publicar una canción (PC), playlist y Jam (PJ), recomendaciones con IA (IA), Wrapped y emociones (WE), proceso al dar play (PP), calidad (CA), sistemas de información (SI), inclusión y ética (IE), realidad virtual/aumentada (RV), sostenibilidad (SO), cierre (CI).

---

## Lo más reciente

**Estado de Wrapped 2026: todavía NO sale.** El post del newsroom del 5-nov-2026 ([newsroom.spotify.com/2026-11-05/spotify-wrapped-ready](https://newsroom.spotify.com/2026-11-05/spotify-wrapped-ready/)) sólo dice "Wrapped season is almost here" y da consejos de preparación, sin fecha ni diseño. La prensa infiere el miércoles 2-dic-2026 por patrón (no es anuncio oficial). Spotify publica su post de diseño el día del lanzamiento: revisar [newsroom.spotify.com](https://newsroom.spotify.com/) el 2-dic y volver a correr esta búsqueda. El artículo [The Look Behind the Sound](https://newsroom.spotify.com/2026-04-23/spotify-design-history/) (abr-2026) trae una imagen de "Wrapped a lo largo de los años" y habla de los logos-adelanto de cada año, pero nada de movimiento.

Fuentes con más material visual y dónde mirar:

| Fuente | Dónde mirar | Ref. |
|---|---|---|
| 60fps.design, 9 shots de Wrapped 2025 | cada shot es un loop corto; empezar por intro y badge | A1, A2, A3 |
| Mobbin, flujo iOS "Watching Spotify Wrapped" | pantallas 1 a 14 en orden | A7 |
| UXMagic, "2025 Wrapped" iOS | pantallas 1 a 29 (el flujo más largo de Spotify; las imágenes piden iniciar sesión para ampliarse) | A7 |
| Campaign en YouTube, caso de estudio de Wrapped (96 s) | el video completo; no confirmé a qué año corresponde | A12 |
| Codrops, tutoriales 2026 con demo | botón Demo al inicio de cada artículo | C1, C2 |
| Awwwards SOTD 2026 (No Art, Neutomni) | abrir el sitio vivo; la página de Awwwards lista los bloques animados | B2, B3 |

Lo que NO encontré: ningún "walkthrough" de Wrapped 2025 completo en YouTube (sólo guías de cómo verlo y videos de reacción), ni archivo de Wrapped en la comunidad de Rive (sólo [Path Animation](https://rive.app/community/files/1825-3607-path-animation/), sin relación directa), ni posts de motion de Spotify Design en Instagram/TikTok accesibles desde aquí. Behance tiene miles de recreaciones de "spotify wrapped 2025" ([búsqueda](https://www.behance.net/search/projects/spotify%20wrapped%202025)), pero Behance bloquea a los bots, así que quedó **no verificado** abriendo y hay que mirarlo a mano.

---

## 1. Wrapped oficial

### A1. Intro y badge de Wrapped 2025 (60fps.design)
- Enlaces: [intro](https://60fps.design/shots/spotify-2025-wrapped-intro-animation) · [badge](https://60fps.design/shots/spotify-2025-wrapped-badge-reveal-animation)
- Qué se ve: la intro abre con anillos concéntricos blanco y negro girando, el logo girando encima y un "2025" rojo. Todo el conjunto escala y hace zoom hasta que el patrón actúa de máscara y revela una pantalla blanca limpia. El saludo entra con fundido y desplazamiento, y un "2025" rojo sube desde el borde inferior con rebote de resorte. En el badge, una espiral blanca dibujada a mano se traza sola sobre negro, se transforma en una insignia circular de colores que crece con rebote, los círculos concéntricos blanco y negro se expanden desde el centro y una tarjeta azul con título sube desde abajo.
- Técnica para recrearlo: anillos como shader de pantalla completa con `fract(distancia*N - tiempo)` (ver C6); el zoom-máscara con `clip-path: circle()` o escalando el plano de anillos en la cámara ortográfica; espiral con `stroke-dashoffset` (GSAP o anime.js); rebote con `ease: "back.out(1.7)"` o `elastic.out`. Duraciones: propuesta, 0.6 a 0.9 s por paso.
- Diapositivas: portada y apertura, WE (reveal de la insignia de personalidad sonora), PP (zoom a través de los anillos como "entrar" al play).

### A2. Carrera de artistas (60fps.design)
- Enlace: [Artist Race](https://60fps.design/shots/spotify-2025-wrapped-artist-race-animation)
- Qué se ve: avatares de artistas bajan por carriles verticales y se reordenan como en una carrera; cada uno deja una estela de círculos concéntricos de colores; la secuencia avanza sola por meses; al final el avatar del primer lugar se expande y se transforma en una tarjeta de perfil a pantalla completa con estadísticas. En iPhone vibra al arrancar (según Growth Dives, A6).
- Técnica: líneas de tiempo GSAP con `stagger` y `Flip` (o un solo `Timeline` por mes); la estela son copias del círculo con `scale` y `opacity` desfasados; la expansión final = animar `width/height/border-radius` de la miniatura al tamaño de pantalla (GSAP Flip). En three.js, planos con `InstancedMesh` y la cámara siguiendo al líder.
- Diapositivas: EA (actores que "compiten" por el oído: artistas, sellos, plataformas), DI (reparto del dinero por reproducciones, el carril más alto crece), PJ (ranking de la playlist entre amigos).

### A3. Números y transiciones de puntos / tablero diagonal (60fps.design)
- Enlaces: [Listened to Numbers](https://60fps.design/shots/spotify-2025-wrapped-listened-to-numbers-animation) · [Top Songs Transitions](https://60fps.design/shots/spotify-2025-wrapped-top-songs-transitions)
- Qué se ve: de la pantalla de resumen se pasa a la siguiente con un patrón de puntos negros y puntos rojos que caen desde arriba y rebotan al asentarse; la lista de géneros entra con un `stagger` de deslizamiento hacia arriba muy marcado, y el botón aparece al final. En top songs el cambio de historia es un wipe en "tablero de ajedrez diagonal", la lista aparece escalonada, el texto escala con énfasis y el fondo geométrico se mueve en capas a distinta velocidad (parallax), todo sincronizado con la música.
- Técnica: cuadrícula de celdas (div o instancias) que se revelan con `stagger: { grid: [filas, cols], from: "start", axis: "x+y" }` en GSAP para lograr la diagonal; puntos que caen con `bounce.out`; fondos en 2 a 3 capas con velocidades 1x, 0.6x, 0.3x.
- Diapositivas: SI (cambio entre pantallas de datos), CA (cuadrícula que se completa como control de calidad), transición universal entre cualquier par de diapositivas.

### A4. Apple Music Replay 2025, pila de géneros (comparativo)
- Enlace: [genre stack](https://60fps.design/shots/apple-music-replay-2025-genre-stack-animation)
- Qué se ve: una pila de portadas vuela hacia arriba, rota y se dispersa con resorte, vuelve a ordenarse en pila y una portada salta arriba para marcar el género principal; los textos entran escalonados y el color de fondo cambia suave. Arranca solo con el avance de la historia.
- Técnica: `InstancedMesh` de planos con velocidad y rotación aleatorias integradas con un resorte (`stiffness`/`damping` propios o GSAP `elastic`); un "ganador" que se eleva con `y` y `scale`.
- Diapositivas: DC (pila de discos/portadas que se dispersa en un catálogo infinito), IA (la portada que el algoritmo "eligió" salta al frente).

### A5. Entrevista de diseño de Wrapped 2025 (Spotify Select)
- Enlace: [Designing 2025 Wrapped](https://spotifyselects.substack.com/p/designing-2025-wrapped-turning-a)
- Qué se ve (descrito, no hay video): la campaña se trató "como un collage" con elementos que parecen formarse en tiempo real, formas que cruzan el diseño, texturas que se superponen y tipografía que se mueve como ondas de sonido; mayoría blanco y negro con "pops" de color solo en momentos clave; inspirado en portadas de mixtape, insertos de casete garabateados, flyers de club y zines de los 80 y 90. Frase de Jeremy Wirth: el diseño "nunca está estático".
- Técnica: collage = capas de recortes (PNG con borde de papel) en planos z distintos con parallax y ligera rotación; tipografía-onda con shader de vértices `y += sin(x*freq + tiempo)*amp` sobre texto MSDF o con `SplitText` + `sin` por letra; color con regla estricta 90% negro/hueso, 10% neón.
- Diapositivas: es la guía de estilo de toda la presentación; en concreto WE y CI.

### A6. Análisis de formato de Wrapped 2025 (Growth Dives)
- Enlace: [2025 Spotify Wrapped: the best year yet?](https://www.growthdives.com/p/2025-spotify-wrapped-the-best-year)
- Qué se ve (descrito): el formato pasó de historias por toque a un scroll vertical continuo; ritmo que "respira", alternando pantallas rápidas de patrón completo con pantallas calmadas y espaciosas; parallax de capas; el teléfono vibra al arrancar la carrera de artistas; la sección "Files" tiene carpetas que aparecen en ola y un archivo animado que señala con flechas; patrones de rayas, espirales, puntos y efectos ópticos en blanco y negro con acentos rojo, verde y morado; 16 momentos en total.
- Técnica: coreografiar la presentación como pares "intenso / calmado" (propuesta de ritmo: 2 diapositivas intensas, 1 calmada); scroll continuo = `ScrollTrigger` con `scrub` o `Observer` moviendo un único progreso `t`.
- Diapositivas: guía de ritmo global; WE (pantalla "calmada" para la emoción), CI.

### A7. Flujo completo pantalla por pantalla (Mobbin y UXMagic)
- Enlaces: [Mobbin iOS (14 pantallas)](https://mobbin.com/explore/flows/12ddff8c-766e-4762-bceb-6edd93ba57a2) · [Mobbin Android (14 pantallas)](https://mobbin.com/explore/flows/c41750e8-50b7-4eb3-86d9-6ba5c4e30197) · [UXMagic iOS "2025 Wrapped" (29 pantallas)](https://uxmagic.ai/references/Spotify-iOS/2025-Wrapped-from-Wrapped)
- Qué se ve: imágenes fijas, sin movimiento, en orden: inicio, estadísticas personales, top canciones y artistas, resumen con compartir o repetir. Las pantallas no traen texto descriptivo y ampliarlas pide iniciar sesión. Mobbin no indica el año del flujo.
- Técnica: sirve como storyboard: sacar de ahí la secuencia de cuadros y la composición (texto enorme centrado, un solo dato por pantalla).
- Diapositivas: guion de PP y WE; estructura de la narración completa.

### A8. Rive en Wrapped 2025
- Enlace: [Spotify used Rive for Spotify Wrapped 2025](https://rive.app/blog/spotify-used-rive-for-spotify-wrapped-2025)
- Qué se ve: el texto cuenta que Rive movió la capa de animación; "Top Artist Sprint" muestra el cambio mensual de artistas; se prototipó con datos falsos y luego ingeniería lo alimentó con datos reales; el sistema aguanta cambios de longitud del texto, límites del dispositivo y localización sin recompilar. Cifras: más de 300 millones de usuarios, más de 630 millones de compartidos.
- Técnica: separar "animación" de "datos": una escena three.js/GSAP parametrizada por un objeto JSON (nombres, números) que se puede cambiar en vivo.
- Diapositivas: SI (datos entran, animación sale), WE (compartir y alcance).

### A9. Wrapped 2024: bucle y transformación
- Enlaces: [It's Nice That](https://www.itsnicethat.com/features/spotify-wrapped-2024-graphic-design-041224) · [Vucko, sistema de movimiento](https://vucko.co/work/spotify-wrapped-2024)
- Qué se ve (descrito): la tipografía propia Spotify Mix es el gráfico principal, "en bucle y transformada" sobre el lienzo; formas iridiscentes azul y morado cruzan un fondo amarillo y luego el logo se asienta al centro; colores saturados (amarillo, azul, rosa, verde lima) y formas 3D rosa y rojo sobre negro. Vucko describe el sistema como "reflejo vivo de la cultura" sin detallar técnicas.
- Técnica: texto como geometría repetida (cinta de letras con `repeat` y `modifiers` de GSAP para loop infinito); formas 3D con material degradado/iridiscente (`MeshPhysicalMaterial` con `iridescence`).
- Diapositivas: loop hipnótico de fondo en ecosistema de actores (EA) y calidad (CA).

### A10. Wrapped 2022 y 2023: lenguaje de movimiento
- Enlaces: [caso de estudio 2022 de Spotify](https://ourcasestudy.byspotify.com/2022wrapped-design) · [It's Nice That 2022](https://www.itsnicethat.com/features/spotify-wrapped-campaign-identity-2022-graphic-design-301122) · [Spotify Engineering, animación 2023](https://engineering.atspotify.com/2024/01/exploring-the-animation-landscape-of-2023-wrapped) · [The Brand Identity, 2023](https://the-brandidentity.com/interview/raw-playful-and-laced-with-a-chaotic-energy-we-dive-into-the-making-of-spotify-wrapped-2023) · [Garner Dumas](https://www.garnzor.xyz/work/spotify)
- Qué se ve (descrito): 2022, monogramas de formas cuadradas, espinosas y redondas en una retícula de 16x16 que da 48 composiciones, cada forma con su propio lenguaje de movimiento y transformaciones (morphing) de un monograma a otro. 2023, "caos equilibrado": píxeles, formas deformadas y estilo Word Art de los primeros años 2000, con animaciones de baraja tipo solitario y tarjeta que se voltea. Técnica de Spotify: animaciones de marca con Lottie (After Effects) idénticas para todos y animaciones nativas para lo que depende de los datos del usuario; los archivos de historias de datos pesaban menos de 50 kb.
- Técnica: morphing = interpolar entre atlas de formas con un shader (`mix(formaA, formaB, t)`) o `MorphSVG`; regla práctica propia: separar lo "de marca" (precocinado, ligero) de lo "dependiente de datos" (calculado en vivo).
- Diapositivas: DC (evolución de formatos: de la forma al monograma), PC (formas que se transforman al "publicar").

### A11. Wrapped 2018: texto que llena la pantalla (Active Theory)
- Enlace: [Spotify: Wrapped, caso técnico](https://medium.com/active-theory/spotify-wrapped-2018-technical-case-study-5b7cfb7e9d3a) (Medium bloquea a bots; abrió en Chrome real)
- Qué se ve (descrito): texto grande que siempre encaja en la pantalla, con animaciones de título tipo secuencia de película que desembocan en cada historia de datos; palabra por palabra; texto pegado a modelos 3D en algunas transiciones; capas en planos z distintos con parallax.
- Técnica (la más útil del documento): texto como geometría MSDF con datos por letra (posición en palabra, línea y bloque) para animarlo en shader; para que el texto llene la pantalla, calcular un frustum de pantalla completa a la profundidad z de cada capa y escalar el texto para ajustarlo (eso además crea el parallax); las transiciones se renderizan en su propia escena con un render target y se alinean clonando la malla del texto del layout final; color de cada historia sacado de la portada del usuario con CIEDE2000.
- Diapositivas: cualquier "texto que crece hasta llenar la pantalla" (WE, cierre CI); sirve de receta para transiciones con una sola cámara.

### A12. Caso de estudio en video de Wrapped (Campaign)
- Enlace: [SPOTIFY IN-HOUSE, Wrapped On Platform Experience](https://www.youtube.com/watch?v=U0KA-rBWAU4)
- Qué se ve: video de 96 s (abrió y reproduce) sobre cómo el equipo interno creó el sistema de diseño y la dirección de arte de Wrapped. No confirmé el año ni vi minutos concretos; mirar completo.
- Técnica: referencia de ritmo de edición y de cómo se presenta un sistema de movimiento.
- Diapositivas: WE y CI.

---

## 2. Sitios web de referencia

### B1. BMSG FES'25 (festival, Awwwards Mención Honorífica, oct-2025)
- Enlace: [awwwards.com/sites/bmsg-fes25](https://www.awwwards.com/sites/bmsg-fes25) (sitio vivo: bmsgfes.tokyo/2025, no lo pude cargar)
- Qué se ve: el logo de corona se vuelve un túnel por el que la cámara pasa de artistas a recuerdos de canciones y momentos del festival; paneles dinámicos de artistas; selector de "canción-recuerdo" con compartir. Etiquetas: WebGL, Three.js, GLSL, Transitions, Typography; paleta negro #050505 y blanco.
- Técnica: túnel = cilindro invertido con textura animada por `uv.y -= tiempo` y la cámara avanzando en z; cada "sala" como un grupo de planos al final del túnel.
- Diapositivas: PP ("pasar por dentro" del play), DC (túnel del tiempo del disco al catálogo).

### B2. No Art (música y arte, Awwwards SOTD, 6-ago-2026)
- Enlaces: [ficha](https://www.awwwards.com/sites/no-art) · [sitio vivo](https://www.noartmusic.com/)
- Qué se ve: animación de carga, animación de eventos de festival, un globo y animación de sellos musicales, producto en tienda; etiquetas GSAP, 3D, Sound-Audio, Microinteracciones. La paleta que declara Awwwards es un solo color (blanco). La ficha no describe el movimiento, hay que abrir el sitio.
- Técnica: GSAP + 3D; para el globo, `SphereGeometry` con puntos o textura y rotación lenta continua.
- Diapositivas: EA (globo con actores por país), SO (mapa).

### B3. Neutomni (Awwwards SOTD, 13-oct-2026)
- Enlace: [awwwards.com/sites/neutomni](https://www.awwwards.com/sites/neutomni)
- Qué se ve: portafolio editorial "audaz" con UI retro y juguetona, rojo #CF1830 y blanco; secciones animadas de escritorio interactivo, CTA, proceso (dos videos), precios y carga, con scroll. Etiquetas: Retro, Typography, Storytelling, GSAP, Webflow.
- Técnica: GSAP + `SplitText`; la ficha no detalla el movimiento, abrir el sitio.
- Diapositivas: DI (precios y desglose con estilo retro), IE (tono humano y cercano).

### B4. Victor Furuya '26 (Awwwards Mención Honorífica, 3-may-2026; CSS Winner SOTD 9-may; CSS Design Awards 27-may)
- Enlaces: [Awwwards](https://www.awwwards.com/sites/victor-furuya-26) · [sitio vivo](https://victorfuruya.com/)
- Qué se ve: transiciones personalizadas con scroll físico; según portales secundarios, los marcos y ventanas de media se estiran y se deforman según la velocidad de la entrada (la parte de "tipografía cinética" sólo aparece en fuentes secundarias, Awwwards sólo habla de interacciones de scroll y transiciones). Etiquetas: GSAP, Vanilla JS, Vite.
- Técnica: velocidad del scroll (`ScrollTrigger.getVelocity()`) mapeada a `scaleY` y `skewY` con retorno elástico.
- Diapositivas: transición de avance entre cualquier par de diapositivas; PJ (lista que se estira al hacer scroll).

### B5. Oryzo y Primland (cámara de three.js, vía reseña de 2026)
- Enlaces: [Oryzo](https://oryzo.ai/) · [Explore Primland](https://explore.ownprimland.com/) · [reseña con descripciones](https://www.utsubo.com/blog/best-threejs-websites-2026)
- Qué se ve: en Oryzo el scroll mueve la cámara por profundidad en z con movimiento inercial; en Primland la cámara sobrevuela el terreno con niebla al hacer scroll. La reseña también cita Shopify Editions Spring 2026 con texto que se dispersa y se reagrupa, pero esa página no la abrí.
- Técnica: una sola cámara con posición suavizada hacia un objetivo (`lerp`/`quickTo`) y `Fog` para profundidad (ver C1).
- Diapositivas: DC y SO (viaje por una sola escena sin cortes).

### B6. Visualizadores de audio de Airtight (Loop Waveform, Word Problems)
- Enlaces: [índice de demos](https://www.airtightinteractive.com/demos/) · [Loop Waveform Visualizer](https://www.airtightinteractive.com/demos/js/reactive/)
- Qué se ve: onda en vivo con Web Audio + three.js que se alimenta de forma de onda y frecuencia (puedes arrastrar un MP3); "Word Problems" pinta rangos de frecuencia como tiras de color, sincroniza su movimiento con el BPM y usa detección de pulsos para cambiar de ángulo de cámara. Ficha: tres veces SOTD (Loop Waveform).
- Técnica: `AnalyserNode.getByteFrequencyData` cada cuadro, graves como uniform para pulso de escala; cambio de cámara al detectar un golpe fuerte.
- Diapositivas: PP (el sonido sale de la bocina), CA (calidad del audio: onda limpia vs. con ruido).

---

## 3. Técnicas y tutoriales

### C1. Cámara por un camino dibujado en Blender (Codrops, 7-jul-2026)
- Enlace: [Building a Scroll-Driven 3D Gallery Using a Blender Camera Path](https://tympanus.net/codrops/2026/07/07/building-a-scroll-driven-3d-gallery-using-a-blender-camera-path-with-three-js-and-gsap/) (leído completo en Chrome; incluye Demo y Code)
- Qué se ve: 500 imágenes repartidas a lo largo de una curva; cada scroll avanza la cámara por la curva (efecto de dolly continuo) y la imagen que se acerca crece como si entrara en foco; el recorrido es un bucle cerrado (sin fin) y hay modo de auto-scroll.
- Técnica: exportar la curva de Blender a JSON (ojo: X→X, Z→Y, Y→-Z); `CatmullRomCurve3(puntos, true, 'catmullrom', 0.5)`; `getPoint(t)` y `getTangent(t)`; `gsap.quickTo(camProxy, 't', { duration: 1, ease: 'power3.out' })`; escala por cercanía `1 + f^3 * (MAX-1)` con `quickTo` de 0.4 s `power3.out`; `Observer` con `wheel,touch,pointer`; corrección de distancia en el bucle (`if (dt>0.5) dt=1-dt`).
- Diapositivas: DC (viaje por el catálogo), EA (cada plano = un actor), toda la presentación con una sola cámara.

### C2. Escena persistente con cámara que se desliza entre "páginas" (Codrops, 18-mar-2026)
- Enlace: [Building Seamless 3D Transitions with Webflow, GSAP, and Three.js](https://tympanus.net/codrops/2026/03/18/building-seamless-3d-transitions-with-webflow-gsap-and-three-js/) (leído completo en Chrome)
- Qué se ve: un mundo 3D que nunca se recarga; al cambiar de página la cámara se desliza en X de un objeto al siguiente en 2 s, mientras el texto sale hacia arriba y el nuevo entra desde abajo, en paralelo.
- Técnica: `gsap.to(camera.position, { x: destino, duration: 2, ease: 'expo.inOut' })` sincronizado con la salida de texto (`yPercent: -100`, `power4.in`, `stagger 0.2`) y la entrada (`expo.out`); modelos alineados en una fila y la cámara los recorre; `SplitText` por líneas; `ShadowMaterial` + `mix-blend-mode: multiply` sobre papel para sensación de collage; `prefers-reduced-motion`.
- Diapositivas: la mecánica base de toda la presentación (una escena, una cámara, una diapositiva = una posición); PJ y IA.

### C3. Visualizador de audio 3D (Codrops, 18-jun-2025)
- Enlace: [Coding a 3D Audio Visualizer with Three.js, GSAP & Web Audio API](https://tympanus.net/codrops/2025/06/18/coding-a-3d-audio-visualizer-with-three-js-gsap-web-audio-api/) (abrió en Chrome; leí título y resumen de búsqueda, no el cuerpo)
- Qué se ve: una esfera brillante que pulsa y se deforma con la música; paneles arrastrables con inercia.
- Técnica: `AudioContext` + `AnalyserNode`; el nivel de audio entra como uniform; el vértice se desplaza a lo largo de su normal con ruido.
- Diapositivas: PP, WE (el "latido" de la canción), cierre CI.

### C4. Tipografía cinética con three.js (Codrops, 2020 y 2025)
- Enlaces: [Kinetic Typography with Three.js, 2020](https://tympanus.net/codrops/2020/06/02/kinetic-typography-with-three-js/) · [Animating Letters with Shaders, 2025](https://tympanus.net/codrops/2025/03/24/animating-letters-with-shaders-interactive-text-effect-with-three-js-glsl/) (**no verificado abriendo**: devuelven 403 a bots y no los abrí en Chrome; sólo constan por resultados de búsqueda)
- Qué se ve (según los resúmenes): el texto se renderiza a un render target y se usa como textura de una malla que se mueve; en el de 2025 las letras se desplazan con shaders y reaccionan al cursor.
- Técnica: `three-bmfont-text`/MSDF para el texto; en el shader `uv.y += sin(uv.x*frecuencia + tiempo)*amplitud` para la ondulación como onda de sonido; combinarlo con el nivel de `AnalyserNode` (C3) para que el texto ondule con el audio. Esta combinación es propuesta propia: no encontré un tutorial que junte texto, onda y audio.
- Diapositivas: WE (titulares que ondulan), cierre CI.

### C5. Máscara circular que revela la siguiente sección (GSAP)
- Enlace: [Circular transition to reveal next/previous section](https://gsap.com/community/forums/topic/33773-circular-transition-to-reveal-nextprevious-section/)
- Qué se ve: la siguiente sección se revela dentro de un círculo que crece desde un punto; en el hilo, los pasos son apilar secciones y animar `clipPath: "circle(0% at 50% 50%)"` a un valor mayor al 100%, con `stagger`.
- Técnica: para que gire, un círculo centrado es simétrico y no se nota; usar `clip-path: ellipse()` o `polygon()` (rombo, estrella), o un círculo descentrado, y animar `rotation` del contenedor en la misma línea de tiempo (propuesta propia). En three.js: `uniform float radio` y `discard` si `distance(uv, centro) > radio`.
- Diapositivas: cambio de tema (por ejemplo de PC a PJ), IA (el "ojo" que revela la recomendación).

### C6. Anillos concéntricos que irradian (shader)
- Enlaces: [GLSL for Builders](https://blakecrosley.com/blog/glsl-shader-lab) (abrió) · [Psychedelic Shader en CodePen](https://codepen.io/kasunshana/pen/GgpwyaG) y [circle illusion en Shadertoy](https://www.shadertoy.com/view/Xs2XzD) (CodePen y Shadertoy dan 403 a bots, **no verificados abriendo**)
- Qué se ve: anillos blanco y negro que salen del centro sin parar (el mismo patrón hipnótico de la intro y el badge de Wrapped 2025).
- Técnica: `d = length(uv - 0.5); anillo = step(0.5, fract(d*N - tiempo))` para bandas duras tipo op-art; `sin(d*18 - t*2)` con `smoothstep` para bandas suaves; loop perfecto si el periodo es entero (`t = fract(tiempo/periodo)`); en three.js: cámara ortográfica y `PlaneGeometry(2,2)` con `ShaderMaterial`.
- Diapositivas: fondo hipnótico de PP y WE; irradiar desde una diapositiva a la siguiente (cada anillo = un paso del recorrido).

---

## Las 5 mejores para este proyecto

1. **C1** (cámara por una curva): resuelve "una sola cámara, todo integrado" con código completo y funciona en bucle.
2. **A11** (Active Theory 2018): es la única fuente técnica que explica cómo hacer que el texto llene la pantalla y cómo resolver las transiciones entre escenas.
3. **A5** (entrevista 2025): da la dirección de arte exacta (collage, tipografía-onda, blanco y negro con pops de color).
4. **A1 + C6** (anillos y zoom-máscara): es el gesto más reconocible de Wrapped 2025 y se recrea con pocas líneas de shader.
5. **C2** (escena persistente): da la mecánica de avance entre diapositivas (cámara con `expo.inOut` de 2 s sincronizada con la salida y entrada del texto).

## Pendiente
- Cuando salga Wrapped 2026 (probable 2-dic-2026), volver a revisar el newsroom y 60fps.design/apps/spotify.
- Abrir a mano: Behance (búsqueda y proyectos de recreaciones), Creative Review sobre la película 2025 (da 403 a bots), y el sitio de BMSG FES'25 y Spatial Festival (esta ficha de Awwwards expiró por tiempo y no la leí).
