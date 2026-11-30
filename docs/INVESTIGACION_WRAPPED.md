# Investigación: cómo hace Spotify «Wrapped» y su sistema visual

Fecha de la investigación: 30 de noviembre de 2026. Objetivo: base para una presentación web horizontal (1920×1080, HTML + GSAP, en español) que se sienta hecha por Spotify. Sin 3D fuerte (Wrapped es plano o 2.5D) y sin «AI slop».

## Cómo leer este informe

Cada afirmación lleva su fuente. Uso tres etiquetas:

- **[Confirmado]**: lo dice Spotify, un estudio o una persona del equipo en una fuente que abrí y leí.
- **[Tercero]**: lo dice un análisis externo (blog, medio). Útil, pero es interpretación.
- **[Inferencia]**: deducción mía; no la dice ninguna fuente.

Enlaces que **no pude abrir** (403 o sin contenido útil) están marcados con «NO ABIERTO». Los cito solo como pista, no como evidencia:

- Fast Company 2025 (fastcompany.com/91451332), Fast Company 2015 (fastcompany.com/3043547): 403. Lo que sé de ellos viene de resúmenes de búsqueda.
- AIGA Eye on Design «Inside the World of a Spotify Brand Designer»: 403. Idem.
- LBB «The Human Machine Behind Spotify Wrapped» (lbbonline.com/news/spotify-wrapped-2026-campaign-angela-gonzalez): 403. No sé qué dice más allá del título.
- Medium de Active Theory sobre Wrapped 2018: 403.
- PRWeek «No one wants to unwrap the same thing every year»: 403.
- Medium «Reimagining Design Systems at Spotify» (spotify-design): 403. Usé la copia de designsystems.com.
- Página oficial ourcasestudy.byspotify.com/2025wrapped: abre pero solo trae el título (contenido cargado por script).
- emanuelecolombo.it/wrapped2025: abre pero solo trae navegación; el dato que cito sale de un resumen de búsqueda, no de la página.

**Wrapped 2026:** a hoy (30-nov-2026) Spotify no ha publicado fecha ni diseño oficial. Los medios proyectan el 2 de diciembre por patrón (todas las ediciones desde 2021 salieron en miércoles); eso es predicción, no anuncio. Lo único confirmado en 2026 es una publicación del 5 de noviembre («Get Ready for Your Spotify Wrapped») y un filtro de música infantil, según los resultados de búsqueda; no abrí esas páginas. **No hay base de diseño 2026; todo lo de abajo es 2025 hacia atrás.**

---

# Parte A. Wrapped

## 1. Dirección artística

### 1.1 Concepto por año

| Año | Concepto | Fuente |
|---|---|---|
| 2018 | Experiencia web con WebGL y texto MSDF (Active Theory) | NO ABIERTO; solo resumen de búsqueda: [Active Theory](https://medium.com/active-theory/spotify-wrapped-2018-technical-case-study-5b7cfb7e9d3a) |
| 2022 | Monograma de formas y paleta de campaña; tres principios de movimiento: Maximalista, Continuo, Equilibrado | [Ade Omole](https://www.adeomole.com/spotifywrapped-motion) / [Design Compass](https://designcompass.org/en/2023/02/23/2022-wrapped-behind-story/) |
| 2023 | Identidad de movimiento y plantillas hechas con Vucko, Hornet y el equipo interno | [Valerie Bourdon](https://www.valeriebourdon.com/wrapped23.html) |
| 2024 | «Reinvención y evolución», décimo aniversario. Bucle y transformación; tipografía propia como elemento gráfico principal | [It's Nice That, dic-2024](https://www.itsnicethat.com/features/spotify-wrapped-2024-graphic-design-041224), [Newsroom 4-dic-2024](https://newsroom.spotify.com/2024-12-04/10-years-spotify-wrapped/) |
| 2025 | «Mixtape visual»: collage, cultura de audio de los 80, 90 y principios de los 2000, casetes garabateados, flyers de club, zines. «Unmistakably Yours» | [Spotify Selects](https://spotifyselects.substack.com/p/designing-2025-wrapped-turning-a), [Because of Marketing, 6-dic-2025](https://becauseofmarketing.com/spotifys-2025-wrapped-is-here/), [Hypebeast](https://hypebeast.com/2025/12/spotify-wrapped-2025-marc-hazan-interview) |

**Wrapped 2025 [Confirmado].** Jeremy Wirth (Global Executive Creative Director / Head of Creative) y Rasmus Wängelin (Head of Brand Design) lo describen como un collage donde todo parece formarse en tiempo real: formas que se mueven, texturas que se superponen, tipografía que «baila como ondas de sonido». La paleta parte del blanco y negro de la cultura mixtape, con toques de color solo en momentos clave ([Spotify Selects](https://spotifyselects.substack.com/p/designing-2025-wrapped-turning-a)). El newsroom añade «equilibrio entre caos y claridad», paleta reducida e imágenes audaces de artistas ([Newsroom 3-dic-2025](https://newsroom.spotify.com/2025-12-03/wrapped-marketing-campaign/)).

Wirth dice que Wrapped no debe sentirse como un tablero de estadísticas y que «todo está hecho por humanos» ([Because of Marketing](https://becauseofmarketing.com/spotifys-2025-wrapped-is-here/), [Yahoo](https://www.yahoo.com/entertainment/music/articles/ai-backlash-spotify-wrapped-returns-130000168.html)). La razón declarada: el año anterior hubo críticas por IA y Spotify «fue en sentido contrario».

**Wrapped 2024 [Confirmado].** Las personas que aparecen en It's Nice That son Rasmus Wängelin y Rebecca Lim (global design director). El artículo no nombra estudio externo. Elementos: colores vibrantes (rosa, rojo, azul, morado, amarillo, lima, fondo negro), degradados mezclados con planos, bordes escalonados azul y morado, formas rosas geométricas enmarcando fotos, letras en bucle y transformación. El «hiperloop» está hecho con los numerales 2 y 4 ([Newsroom](https://newsroom.spotify.com/2024-12-04/10-years-spotify-wrapped/)). Primer Wrapped con Spotify Mix.

**Contraste entre años [Tercero].** Envato describe 2024 como digital, brillante y de patrones pulidos, y 2025 como giro hacia lo análogo: negro, blanco, verde y rojo, ruido, rayones, polvo, letras condensadas en cursiva con contorno retro, óvalos o «gotas» suaves que contienen datos de artista, transiciones con aire de Nouvelle Vague ([Envato](https://elements.envato.com/learn/spotify-wrapped-design-aesthetic)). Es análisis externo con tono promocional: tómalo como lectura, no como especificación. Sobre los colores, ojo: el relato oficial dice «blanco y negro con toques de color»; Envato dice «negro, blanco, verde y rojo». No coinciden del todo.

### 1.2 Quién lo hace

- **Equipo interno [Confirmado].** Spotify Brand & Creative / In-House Creative Team. Personas: Jeremy Wirth, Rasmus Wängelin, Rebecca Lim (2024).
- **Estudio de movimiento externo [Confirmado].** **VUCKO** (Toronto, Andrew Vucko) desarrolló la identidad, el sistema y el toolkit de movimiento de Wrapped 2025 junto al equipo interno; ya había trabajado 2023 y 2024; Andrew Vucko dice que llevan siete años en la campaña ([Vucko](https://vucko.co/work/spotify-wrapped-2025), [Shots](https://www.shots.net/news/view/made-to-move-andrew-vucko)). La página de Vucko no detalla principios ni herramientas.
- **Animadores [Confirmado parcialmente].** Chris Lloyd (yllw.co.uk) menciona al equipo de motion con Alberto Pozo, Emanuele Colombo y Myles Robinette; hizo historias como Listening Age, Wrapped Archive y Top Artist Sprint ([yllw](https://www.yllw.co.uk/work/wrapped25)). El dato de que Emanuele Colombo es animador de Rive en Spotify Design y que todo se animó en Rive siguiendo las guías de Vucko viene de un resumen de búsqueda de su página (que al abrirla no mostró contenido): trátalo como **[Tercero]**.
- **Agencias de campaña/OOH:** no pude confirmar nombres. Spotify no los publica en las fuentes abiertas.

### 1.3 Principios de diseño declarados [Confirmado]

- Que se sienta humano, atemporal y escalable en todos los puntos de contacto, sin perseguir tendencias (Wängelin).
- Wrapped debe ser personal y compartible, nunca un panel de datos (Wirth).
- Mirar hacia atrás (cultura previa al streaming) mientras otras marcas miran adelante (Wirth).
- El brief al estudio de movimiento: «explorar, empujar y ser inesperado»; evitar volverse fórmula ([Shots](https://www.shots.net/news/view/made-to-move-andrew-vucko)).
- La base de diseño se fija temprano porque muchos equipos contribuyen; la planeación del siguiente año empieza apenas sale el actual ([Because of Marketing](https://becauseofmarketing.com/spotifys-2025-wrapped-is-here/)).

### 1.4 Tipografía

**Spotify Mix [Confirmado].** Anunciada el 22-may-2024, diseñada por el equipo Brand & Creative con Dinamo Typefaces (Berlín). Reemplazó a Circular en la app y en escritorio ([Newsroom](https://newsroom.spotify.com/2024-05-22/introducing-spotify-mix-our-new-and-exclusive-font/), [Dinamo](https://abcdinamo.com/news/spotify)). Es una fuente variable con gran rango de ancho y peso, caracteres alternos y tres juegos de numerales alternos (Dinamo). Concepto: «remix» de geométrica, grotesca y humanista; contraformas en forma de almendra que sugieren ondas de audio (Dinamo). Es propietaria y exclusiva de Spotify. La fecha de la página de Dinamo aparece como 05-08-2024, ambigua.

**Lo que NO está confirmado:** los ejes exactos (algunos blogs hablan de peso, ancho, inclinación y altura, sin fuente oficial) y cualquier detalle de «cómo la usa Wrapped» más allá de «elemento gráfico principal, en bucle y transformada» en 2024. En 2025, según [Tercero] (Envato), la campaña usa una versión comprimida/condensada y cursivas condensadas con contorno.

**Para nuestra presentación [Inferencia]:** no existe Spotify Mix para licenciar. Hay que sustituir con una grotesca condensada/extendida de peso alto de fuente libre y usar el ancho como recurso expresivo (ver reglas).

### 1.5 Ilustración, foto, collage

- 2025 [Confirmado]: recortes, garabatos y texturas; logos especiales de Wrapped (flor, látex, neón, tartán, slime, pandero, cebra) ([Newsroom](https://newsroom.spotify.com/2025-12-03/wrapped-marketing-campaign/)). La página de Chris Lloyd confirma lenguaje de garabatos, stickers e imperfecciones deliberadas.
- 2024 [Confirmado]: formas 3D torcidas, tubos que se intersectan, formas iridiscentes antes del logo ([It's Nice That](https://www.itsnicethat.com/features/spotify-wrapped-2024-graphic-design-041224)). Es el único caso de 3D, y 2025 lo abandona hacia lo plano y manual.

### 1.6 Pantalla vertical y su traducción a horizontal

Las historias (stories) son 9:16 y las tarjetas para compartir se piensan para Instagram Stories ([Tercero] varias; un clon abierto exporta 1080×1920). Spotify no publica reglas de composición.

**[Inferencia] para horizontal:** el patrón es un dato dominante (número, nombre o frase) a escala enorme, un fondo plano de un solo color, una foto/recorte, y un texto auxiliar pequeño. En 16:9 hay que partir el cuadro en dos zonas (dato gigante a un lado, recorte o forma al otro), o dejar el dato centrado ocupando 60-80 % del alto, con márgenes grandes y mucho aire.

## 2. Movimiento

### 2.1 Herramientas (evolución) [Confirmado]

| Año | Herramienta | Fuente |
|---|---|---|
| 2022 | After Effects → Lottie. Primera vez que Lottie es la base de Wrapped | [Design Compass](https://designcompass.org/en/2023/02/23/2022-wrapped-behind-story/) |
| 2023 | Nativo para lo que depende de datos del usuario (Sound Town, tarjeta que voltea); Lottie para lo igual para todos (intros, visuales de marca); principio «Lottie primero». Lottie sube al backend y se reproduce en todas las plataformas | [Spotify Engineering, 24-ene-2024](https://engineering.atspotify.com/2024/01/exploring-the-animation-landscape-of-2023-wrapped) |
| 2025 | Rive como capa de movimiento: diseño entrega la interacción en Rive y el código la maneja con datos | [Rive](https://rive.app/blog/spotify-used-rive-for-spotify-wrapped-2025) |

Detalle de Rive 2025 [Confirmado en el post de Rive]: se empezó con un concepto simple, se prototipó el movimiento con datos de prueba, se construyó la animación final en Rive y la ingeniería la conectó con datos reales. Rive afirma que el sistema aguantó textos de longitud variable, restricciones de dispositivo, localización y cambios de último minuto sin reconstruir. No dice qué runtime ni cómo hace el data binding (un blog tercero habla de data binding sin pre-renderizar video: **[Tercero]**).

Por qué importó el cambio [Confirmado en el post de 2023]: con nativo, cada plataforma exigía ingenieros distintos y era difícil lograr paridad; Lottie permitió diseñar una vez. Costos: el diseñador asumió viabilidad, pruebas y peso del archivo; los archivos remotos añaden descarga y riesgo de fallo.

### 2.2 Estilo, ritmo, tiempos

- Principios 2022 [Confirmado]: **Maximalista, Continuo, Equilibrado**; y la frase «el movimiento es funcional, no decorativo; identifica qué problema resuelve» (Ade Omole).
- Filosofía de Vucko [Confirmado]: el movimiento es lenguaje corporal; define comportamiento de marca más que piezas sueltas; distintivo por cómo se mueve, no por ser raro.
- 2025 [Tercero]: movimiento más sutil que antes pero lúdico; geometría tipo Bauhaus con textura de stop-motion; transiciones ruidosas tipo Nouvelle Vague ([Envato](https://elements.envato.com/learn/spotify-wrapped-design-aesthetic)). Descripción del equipo [Confirmado]: tipografía que parece formarse en tiempo real y texturas que se superponen.
- Controles de reproducción 2025 [Confirmado]: ahora puedes cambiar velocidad y volver a un momento sin reiniciar ([Newsroom](https://newsroom.spotify.com/2025-12-03/2025-wrapped-user-experience/)).
- **Duraciones por historia, curvas de easing, sincronía exacta con música: NO encontré fuente.** Spotify no las publica. Lo que doy abajo son valores recomendados míos, marcados [Inferencia].

## 3. Tecnología

### 3.1 En la app

| Tema | Qué se sabe | Certeza |
|---|---|---|
| Stories | Nativo + Lottie (2022-2023) y Rive (2025); web de Wrapped nativa desde 2023 | Confirmado ([Engineering](https://engineering.atspotify.com/2024/01/exploring-the-animation-landscape-of-2023-wrapped), [Rive](https://rive.app/blog/spotify-used-rive-for-spotify-wrapped-2025)) |
| Tarjetas para compartir | Botón «compartir» por historia; se puede enviar por Mensajes de Spotify o a redes | Confirmado ([Newsroom](https://newsroom.spotify.com/2025-12-03/2025-wrapped-user-experience/)) |
| Cómo se renderizan las tarjetas (servidor o cliente, video o imagen) | No documentado | Sin fuente. Un PR de GitHub dice que comparten video de 15 s sin sonido; es de un desarrollador que imita, no de Spotify |
| Sistema de diseño de producto | Encore | Ver Parte B |

### 3.2 Datos

- **Escala histórica [Confirmado].** Wrapped 2020: ~1 PB unido sin shuffle clásico ni Bigtable, vía Sort Merge Bucket sobre Scio (API Scala de Apache Beam) en Google Cloud Dataflow; costo estimado ~50 % menor y almacenamiento ~50 % menor ([Spotify Engineering, 11-feb-2021](https://engineering.atspotify.com/2021/02/how-spotify-optimized-the-largest-dataflow-job-ever-for-wrapped-2020)).
- **2019 [Tercero].** Trabajo cinco veces mayor que 2018 a tres cuartos del costo, Bigtable entre jobs ([TechCrunch](https://techcrunch.com/2020/02/18/how-spotify-ran-the-largest-google-dataflow-job-ever-for-wrapped-2019/); resumen de búsqueda, no abrí la nota).
- **2025, Wrapped Archive [Confirmado].** «Inside the Archive» (12-mar-2026): ~350 millones de usuarios elegibles, hasta cinco informes cada uno, ~1,400 millones de informes pre-generados con un modelo afinado; miles de solicitudes por segundo durante cuatro días; ~165,000 informes muestreados para evaluación con LLM como juez; escalado previo de pods y bases porque el autoescalado reacciona tarde; pruebas de carga sintéticas en cada región; diseño y marca participaron en afinar los prompts con una herramienta de comparación lado a lado ([Spotify Engineering](https://engineering.atspotify.com/2026/3/inside-the-archive-2025-wrapped)). **El post no nombra Scio, Dataflow, BigQuery ni Bigtable**; los describe en genérico (canalización distribuida, cola de mensajes, base columnar). Que 2025 siga usando Scio/Dataflow es **[Inferencia]**.
- Un sitio («ehedrick.autos») afirma entrevistas «exclusivas»; contradice el post de Spotify y lo descarto.

## 4. Sonido y narrativa

### 4.1 Estructura

Spotify dice que no todos ven todas las historias y que dependen de tu escucha ([Newsroom](https://newsroom.spotify.com/2025-12-03/2025-wrapped-user-experience/)). **El orden exacto de pantallas no está publicado.** Lo siguiente es lo que se sabe de los elementos:

- Clásicos: Minutos escuchados, Top Canciones (5), Top Artistas (5), Top Géneros, Clip del artista, Top Podcasts.
- Nuevos 2025: Listening Age, Top Song Quiz, Top Albums (primera vez), Top Artist Sprint (cómo cambian tus 5 artistas mes a mes), Fan Leaderboard, Clubs (seis estilos de escucha), Listening Archive (IA), Wrapped Party.
- 2024 [Confirmado]: abría con retrospectiva de la década y después listas, más Music Evolution.

**Patrón narrativo [Inferencia basada en ejemplos conocidos]:** pregunta de apertura corta → métrica enorme → lista ranqueada → revelación de identidad (Clubs, Listening Age) → clip del artista (pico emocional) → resumen compartible. Los «momentos de compartir» son las tarjetas de resumen y de Top; eso es confirmado en lo general, pero cuáles son los picos emocionales es interpretación.

### 4.2 Copy y tono

Segunda persona, directa, un poco juguetona, con frases cortas y números concretos; el equipo habla de tono «cálido, ligeramente juguetón» en exteriores con datos reales de escucha ([Because of Marketing](https://becauseofmarketing.com/spotifys-2025-wrapped-is-here/)). Los términos «meme-ready» vienen de un resumen de búsqueda [Tercero]. En 2024 hubo críticas fuertes por géneros inventados por IA («Pink Pilates Princess Strut Pop») y por el podcast con NotebookLM, descrito como observaciones vacías ([Tom's Guide](https://www.tomsguide.com/audio/spotify-wrapped-2024-controversy-explained-what-you-need-to-know), resumen de búsqueda). Lección práctica: copy específico y humano, no genérico.

### 4.3 Sonido

Reproducción con audio: no encontré documentación oficial del diseño sonoro por historia. **Sin fuente.** (No inventar sincronía exacta.)

---

# Parte B. Sistema visual de la marca Spotify

## (a) Identidad y evolución

- **2015, Collins [Confirmado vía resumen; Fast Company NO ABIERTO].** Spotify contrató a Collins en abril de 2014; se mostró en SXSW en marzo de 2015. Paleta ampliada, imágenes duotono (inspiradas en portadas y carteles de los años 60), formas inspiradas en la reacción a una buena canción. Collins construyó «The Colorizer» para automatizar el duotono porque había diseñadores en 58 mercados ([Fast Company](https://www.fastcompany.com/3043547/spotifys-new-look-signals-its-identity-shift), [Collins](https://wearecollins.com/case-studies/spotify/)). El caso de Collins que sí abrí habla de pares de color de alto contraste, la técnica «Lens» (duotono de serigrafía para fotografía de terceros), y los elementos «Augments, Memory Marker, Flex Deck»; no da fecha ni tipografías.
- **Cambio de rol del duotono [Tercero; AIGA NO ABIERTO].** Un diseñador de marca dice que hoy la marca funciona más como contenedor de lo que se quiera mostrar que como algo que se promociona con duotono ([AIGA Eye on Design](https://www.aiga.org/eye-on-design/inside-the-world-of-a-spotify-brand-designer)).
- **Logo/verde [Tercero].** Círculo de 2013; verde #1ED760 en 2015; logotipo con Spotify Mix en 2024 (Brand Archive, resumen de búsqueda). Valores de color en la web de «DESIGN.md» son reverse-engineering, no oficiales.
- **Tipografía [Confirmado].** Circular (LL Circular, Laurenz Brunner/Lineto, según Brand Archive, tercero) → Spotify Mix (mayo 2024).

## (b) Cómo producen la imagen

- **Foto [Confirmado, parcial].** Duotono con Lens/Colorizer como origen (arriba). Hoy no es obligatorio.
- **Portadas de playlist [Confirmado].** En oct-2024 Spotify lanzó una herramienta para que el usuario suba foto y edite texto, color y efectos con Spotify Mix ([Newsroom 22-oct-2024](https://newsroom.spotify.com/2024-10-22/create-cover-art-playlists-custom-beta/)). El sistema editorial interno de portadas no lo encontré documentado.
- **Collage, 3D/2.5D.** 2024 sí tuvo 3D explícito y 2025 lo dejó por collage manual (arriba). Wrapped nunca es 3D realista; el movimiento es de formas 2D.
- **Campañas/OOH [Confirmado].** Logos especiales de Wrapped, vallas y 50 instalaciones en 2025 (pata gigante en Copacabana; cascada de pelo rojo de 244 m / 800 pies en Union Square) ([Newsroom](https://newsroom.spotify.com/2025-12-03/wrapped-marketing-campaign/)).

## (c) Diseño de producto: Encore

- Encore es una «familia de sistemas»: Foundation (color, tipografía, movimiento, espaciado, guías de escritura y accesibilidad) más subsistemas Mobile y Web. Antes había 22 sistemas desconectados (**[Tercero]**: [designsystemcookbooks](https://www.designsystemcookbooks.com/blog/spotify-encore) vía resumen de búsqueda, no abierto). El artículo de Juli Sombat (design manager del equipo Encore) lo describe: dos subsistemas, base compartida, tokens y variables con API REST, ~sept 2023 ([designsystems.com](https://www.designsystems.com/how-spotifys-design-system-goes-beyond-platforms/)). El artículo no habla de motion ni de reglas de escritura (esos puntos vienen del resumen de búsqueda).
- **Colores y reglas [Tercero, no oficial].** Los análisis tipo DESIGN.md (reverse-engineering) dan #1ED760 (verde), #121212 (fondo), #181818 (tarjetas), #B3B3B3 (texto secundario), radios 8 px y píldora 9999 px, verde solo para funciones (play, estado activo, CTA principal). Sus fuentes discrepan sobre sombras. No afirmo que sea documentación de Spotify. Ejemplo: [VoltAgent DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/spotify/DESIGN.md) (aparece en la búsqueda; no lo abrí).
- Importante: **la interfaz de la app (oscura, píldoras, sombras) NO es el lenguaje de Wrapped.** Wrapped es campaña: planos, tipografía enorme, collage. Mezclarlos sería un error (y es justo lo que el usuario no quiere).

## (d) Herramientas y proceso

- After Effects + Lottie hasta 2023; Rive en 2025 (arriba). After Effects como herramienta de microinteracciones: [Bringing the Spotify Heart to Life](https://medium.com/spotify-design/bringing-the-spotify-heart-to-life-e31440625d7) (solo resumen de búsqueda, no abierto).
- Figma: no tengo fuente específica abierta; no lo afirmo.
- Organización: la parte de marca tenía un equipo de ~10-12 personas con editorial y producto (AIGA, **NO ABIERTO**, resumen de búsqueda). Wrapped combina Brand & Creative interno con estudio externo de movimiento y muchos equipos de producto.
- **IA generativa en visuales.** Wirth: «todo está hecho por humanos» (arriba) y Spotify reaccionó al rechazo de 2024. Lo que sí es IA en Wrapped: Listening Archive (texto) y, en 2024, el podcast con NotebookLM ([Newsroom 2024](https://newsroom.spotify.com/?p=32175), resumen de búsqueda). Fast Company dijo que Spotify no renunció del todo a la IA (resumen, NO ABIERTO).

## (e) Qué hace que algo «se sienta Spotify»

Rasgos recurrentes, con base en lo anterior:

1. **Contraste fuerte**: fondo negro o plano saturado, dato claro (campaña); UI oscura (producto).
2. **Un acento a la vez** y color como señal (verde en producto; en Wrapped, color solo en momentos clave).
3. **Tipo enorme y protagonista**, no decorativa de apoyo; ancho variable como expresión.
4. **Movimiento con comportamiento propio**, no genérico: bucles, transformación, formas que se ensamblan.
5. **Tono cálido y directo**, personal, cercano a «tú».
6. **Imagen real de artista** recortada o tratada, no ilustración genérica.
7. **Imperfección intencional en campaña** (2025): garabato, textura, recorte.

---

# Parte C. Traducción práctica

## Reglas para una diapositiva horizontal «Wrapped» (20)

Todos los valores numéricos son **[Inferencia]** míos: Spotify no publica medidas. Están calibrados para 1920×1080.

**Color**
1. Un fondo plano por diapositiva (negro #0B0B0B o crema, o un solo color saturado) con un acento a la vez. Nada de degradados decorativos.
2. Paleta total corta: negro, blanco/crema, verde Spotify y un solo color de apoyo por diapositiva. Los pops de color se reservan para el momento clave de la presentación.
3. El color nunca va en borde ni en sombra; va como superficie plana grande o como el propio color de la letra.

**Tipografía**
4. El dato manda: el número o la palabra clave ocupa 45-70 % del alto de la diapositiva (aprox. 500-750 px de cuerpo para un número de 2-3 dígitos).
5. Una sola familia grotesca condensada/extendida de peso muy alto (Spotify Mix no se puede usar; elegir una libre con ejes de ancho). Cambia el ancho entre diapositivas o dentro de la animación como gesto de marca.
6. Jerarquía de solo tres tamaños: dato gigante, una línea de apoyo (aprox. 64-96 px) y una nota pequeña (28-36 px). Nada intermedio.
7. Títulos sin punto final y en voz de «tú» o de dato (ya es regla de la casa de paco).
8. Un solo color de texto sobre cada fondo; máximo contraste, sin sombras de texto.

**Composición**
9. Una idea por diapositiva. Si hay lista, máximo 5 elementos (Wrapped usa listas de 5).
10. Colocar el dato grande en un lado y un recorte o forma en el otro (traducción de la tarjeta vertical a 16:9), o dato centrado con márgenes de ≥120 px.
11. Collage: recortes de imagen real superpuestos, con rotación pequeña (±3-6°) y bordes sin sombra; garabato o subrayado a mano como único detalle decorativo, a lo sumo uno por diapositiva.
12. Formas planas (círculo, gota, óvalo) como contenedores de dato, sin borde y sin brillo.

**Movimiento**
13. Entrada de texto: aparición por línea o por palabra con desplazamiento corto (40-80 px) y fundido, 0.5-0.8 s; el dato principal puede crecer o cambiar de ancho de forma continua.
14. Transiciones entre diapositivas: corte seco o barrido de forma de color plano, 0.4-0.7 s. Sin rebote, sin elástico, sin giro 3D.
15. Easing: salida rápida y frenada suave (power3/expo out). El rebote y el «overshoot» están prohibidos.
16. Ritmo: alterna una diapositiva densa y una de un solo dato; cada una se sostiene 4-8 s mínimo en pase automático (en clase, el ponente controla).
17. Un solo elemento se mueve con intención fuerte por diapositiva; el resto aparece y se queda quieto (movimiento «funcional», no decorativo).

**Qué NO hacer (el anti-«AI slop»)**
18. Nada de tarjetas con sombra, píldoras con borde, brillos, degradados de malla, vidrio, rebote ni partículas. Tampoco 3D con perspectiva.
19. Nada de texto genérico y sin dato («transformando la experiencia»). Cada frase lleva un número, un nombre o una acción concreta, como en las historias de Wrapped.
20. No mezclar el lenguaje de la app (UI oscura con píldoras) con el de campaña. Elegir uno por pieza; para una presentación, el de campaña.

## 10 reglas para el «sistema visual de marca» en general

1. Negro profundo + blanco + verde como base; el verde solo cuando algo es acción o énfasis único.
2. Tipografía grande y protagonista; el ancho/peso variable comunica énfasis.
3. Fotografía real de personas o artistas, recortada; si se usa duotono, que sea de dos colores planos y sin degradado.
4. Superficies planas y bordes sin sombra; la profundidad se logra con escalones de color, no con sombras.
5. Un acento por pantalla.
6. Radios solo en dos escalas: pequeño para contenedores, total para botones circulares.
7. Texto secundario en gris medio; texto principal en blanco o negro puro.
8. Movimiento con bucle y transformación, no con efectos de entrada genéricos.
9. Copy en «tú», corto, con datos concretos.
10. Nada generado por IA en las imágenes de producto o de campaña; si se usa IA, que sea invisible y corregida a mano.

(Las reglas 4, 6 y 7 se basan en análisis no oficiales de la UI, marcados [Tercero] arriba: úsalas como estética de referencia, no como cita de Spotify.)

---

# Qué quedó sin confirmar

- Orden exacto de las historias de Wrapped y sus «picos emocionales»: Spotify no lo publica.
- Duraciones por historia, easing y sincronía con música; diseño sonoro.
- Ejes exactos de Spotify Mix y su uso en Wrapped 2025.
- Runtime de Rive y cómo se renderizan las tarjetas para compartir.
- Agencias de OOH y de campaña.
- Figma y otras herramientas internas.
- Wrapped 2026: no hay diseño oficial a 30-nov-2026.
- Valores de color de Encore: solo hay análisis no oficiales.
- Fuentes que no pude abrir (403): Fast Company (2015 y 2025), AIGA, LBB, PRWeek, Medium de Active Theory, Medium de Spotify Design sobre Encore.

# Lista de fuentes abiertas y verificadas

- [Newsroom, 3-dic-2025, campaña](https://newsroom.spotify.com/2025-12-03/wrapped-marketing-campaign/)
- [Newsroom, 3-dic-2025, experiencia](https://newsroom.spotify.com/2025-12-03/2025-wrapped-user-experience/)
- [Newsroom, 4-dic-2024](https://newsroom.spotify.com/2024-12-04/10-years-spotify-wrapped/)
- [Newsroom, 22-may-2024, Spotify Mix](https://newsroom.spotify.com/2024-05-22/introducing-spotify-mix-our-new-and-exclusive-font/)
- [Dinamo, Spotify Mix](https://abcdinamo.com/news/spotify)
- [Spotify Selects, Designing 2025 Wrapped](https://spotifyselects.substack.com/p/designing-2025-wrapped-turning-a) (redirige desde spotifynews.substack.com)
- [Because of Marketing, 6-dic-2025](https://becauseofmarketing.com/spotifys-2025-wrapped-is-here/)
- [Hypebeast](https://hypebeast.com/2025/12/spotify-wrapped-2025-marc-hazan-interview)
- [Yahoo, giro de IA](https://www.yahoo.com/entertainment/music/articles/ai-backlash-spotify-wrapped-returns-130000168.html)
- [It's Nice That, 2024](https://www.itsnicethat.com/features/spotify-wrapped-2024-graphic-design-041224)
- [Rive, caso Wrapped 2025](https://rive.app/blog/spotify-used-rive-for-spotify-wrapped-2025)
- [Vucko, Wrapped 2025](https://vucko.co/work/spotify-wrapped-2025) y [Shots, Andrew Vucko](https://www.shots.net/news/view/made-to-move-andrew-vucko)
- [Chris Lloyd (yllw)](https://www.yllw.co.uk/work/wrapped25) · [Ade Omole](https://www.adeomole.com/spotifywrapped-motion) · [Design Compass 2022](https://designcompass.org/en/2023/02/23/2022-wrapped-behind-story/) · [Valerie Bourdon 2023](https://www.valeriebourdon.com/wrapped23.html)
- [Spotify Engineering, animación Wrapped 2023](https://engineering.atspotify.com/2024/01/exploring-the-animation-landscape-of-2023-wrapped) · [Dataflow Wrapped 2020](https://engineering.atspotify.com/2021/02/how-spotify-optimized-the-largest-dataflow-job-ever-for-wrapped-2020) · [Inside the Archive, 12-mar-2026](https://engineering.atspotify.com/2026/3/inside-the-archive-2025-wrapped)
- [Collins, caso Spotify](https://wearecollins.com/case-studies/spotify/) · [designsystems.com, Encore](https://www.designsystems.com/how-spotifys-design-system-goes-beyond-platforms/) · [Envato (tercero)](https://elements.envato.com/learn/spotify-wrapped-design-aesthetic)
