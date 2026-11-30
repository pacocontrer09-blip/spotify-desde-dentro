"""Fija en cada diapositiva el tiempo, lo que se dice en voz alta («...») y lo que queda para la ronda de preguntas.
Conserva las líneas de apoyo (Idea en una frase, Explicación sencilla, Palabras técnicas).
Uso, desde la carpeta del proyecto:  python3 tools/guion_hablado.py"""
import re, json

G = {
"00-portada": ("0:15",
 "«Buenas tardes. Somos Daniela, Jesús Nicolas, Francisco y Leonardo. Hoy vamos a responder una pregunta que cualquier inversionista se haría: ¿qué tiene que funcionar para que alguien quiera volver a Spotify mañana?»",
 "La pregunta sale de la introducción del manual (p. 3) y se responde en la diapositiva 15."),
"01-disco-al-catalogo": ("0:50",
 "«Antes, para escuchar una canción cuando quisieras, comprabas un disco: vinilo, casete o CD. Luego llegaron las descargas, como iTunes, donde comprabas cada archivo. Con Spotify ya no compras una copia: entras a un catálogo con licencia y escuchas lo que quieras, cuando quieras. El audio se separó del disco y ahora viaja por internet. Eso es un servicio: actividades e interacciones que resuelven una necesidad. La necesidad de escuchar música no cambió; cambió la forma de cubrirla. Y como no te llevas nada físico, decimos que el servicio es intangible: pagas por el acceso, no por un objeto.»",
 "La definición viene de Fitzsimmons, Fitzsimmons y Bordoloi y de Vargo y Lusch (manual p. 5). Que el audio se separe del disco y se combine con datos es la licuefacción de recursos del marco de Lusch y Nambisan (p. 9)."),
"02-quien-escucha-quien-publica": ("0:30",
 "«Spotify nació en Suecia en 2006 y se lanzó en 2008. Sirve para escuchar música, pódcasts y, en algunos países, audiolibros, gratis con anuncios o pagando Premium. Le sirve a dos personas a la vez. Si escuchas, buscas, armas tus listas, descubres música nueva y sigues escuchando en otro aparato. Si haces música, subes tu canción con ayuda de una distribuidora y ves cómo la están escuchando.»",
 "Spotify da acceso a música, pódcasts y, según el mercado, audiolibros; la ventaja del oyente y la de la artista se conectan por el mismo catálogo (manual pp. 4–5, 8, 11)."),
"02b-diferenciacion": ("0:25",
 "«¿Por qué Spotify y no Apple Music, YouTube Music o Amazon Music? Cada uno destaca en algo: Apple en calidad de audio, YouTube en el video y Amazon en audio HD. Spotify combina tres cosas: te ayuda a descubrir música, te deja pasarla del celular a una bocina con Connect y armarla en grupo con Jam.»",
 "La comparación es por necesidades de uso, no un ranking; las funciones cambian por país, aparato y plan (manual p. 4)."),
"03-ecosistema": ("1:00",
 "«Para que suene una sola canción participan muchos. La artista pone la música. Un sello o una distribuidora la sube al catálogo. Los dueños de los derechos autorizan que se use. Tú, como oyente, pones tu atención, y lo que escuchas le dice a Spotify qué te gusta. Los anunciantes pagan por llegar a ti y los socios tecnológicos hacen que suene en tu celular o tu bocina. Spotify coordina todo, y si uno falla, fallan todos. A esa red de personas y empresas que dan y reciben algo, con reglas compartidas, se le llama ecosistema de servicios. Para analizarlo usamos el marco de Lusch y Nambisan, que tiene tres partes: el ecosistema, la plataforma y la cocreación. Las vamos a ir viendo.»",
 "Distinguir a los titulares de derechos musicales de los accionistas que escuchan la presentación. Dónde se ve cada parte del marco: ecosistema en 03 y 05; plataforma en 01 (el audio se separa del disco), 07 (reunir catálogo, datos y curaduría) y 09 (funciones conectadas); cocreación en 06."),
"04-dinero": ("0:50",
 "«¿Cómo gana dinero? Hay dos entradas. Quien paga Premium compra acceso por mes, y si un mes no lo usa, ese mes se pierde: eso es la caducidad, otra característica de los servicios. Quien usa la versión gratis escucha con anuncios, y los anunciantes pagan por ese espacio. Y hay una salida: Spotify reparte regalías a los dueños de los derechos según su participación en las reproducciones, y los artistas reciben lo que diga su contrato. Nuestra lectura para un inversionista: el catálogo atrae oyentes, los oyentes generan ingresos y los dueños de la música hacen posible tener ese catálogo. Ahora, ¿cómo entra una canción nueva?»",
 "No dar porcentajes de ingresos, márgenes ni rentabilidad: el manual no los calcula. Regalías de grabación: se distribuyen por participación en reproducciones elegibles; no hay una tarifa fija por reproducción (manual pp. 9, 16)."),
"05-publicar": ("0:55",
 "«Cuando una artista saca una canción, tres partes miran lo mismo de forma distinta. La artista piensa en promocionarla. La distribuidora necesita la grabación y los datos completos. Spotify tiene que ponerla en el perfil correcto. Que cada quien sepa y se fije en cosas distintas se llama distancia cognitiva. Para que salga bien, tienen que ponerse de acuerdo en lo básico: el perfil, los créditos y la fecha. A ese acuerdo se le llama visión compartida. Por ejemplo, si la canción aparece en el perfil de otro artista con el mismo nombre, los tres revisan los mismos datos y lo corrigen.»",
 "Otros conceptos del marco (manual p. 9): flexibilidad estructural, sumar pódcasts o audiolibros amplía la red; integridad estructural, la red conserva datos de catálogo, identidad del artista y licencias; arquitectura de participación, cada actor entra con su herramienta; protocolos, metadatos, licencias y reglas para pagar a los titulares."),
"06-armas-la-experiencia": ("1:00",
 "«En una Jam varias personas escuchan juntas. Spotify pone el catálogo y la cola compartida; el anfitrión abre la sesión y cada invitado agrega canciones. La cola cambia con lo que aporta cada quien, y el grupo termina escuchando la selección que armó entre todos. Como tú participas para obtenerlo, el servicio es participativo. Y el valor no viene guardado en el producto: aparece cuando lo usas, y lo decides tú; eso es el valor en uso, la idea central de la lógica dominante del servicio. Todos aportan algo y el resultado se crea entre todos: eso es la cocreación, la tercera parte del marco. Además, la misma canción no se vive igual en una fiesta que estudiando: eso es la heterogeneidad.»",
 "Premisas que se ven aquí (Vargo y Lusch, 2016): FP6, varios actores crean valor juntos, incluido quien lo recibe; FP7, Spotify propone y el oyente decide; FP9, todos integran recursos; FP10, cada quien decide el valor que vive. En una playlist para estudiar pasa lo mismo de forma individual: el valor aparece si te ayuda a concentrarte. Las 11 premisas y los 5 axiomas están en el respaldo."),
"07-sugerencias": ("0:55",
 "«¿Por qué Spotify te sugiere esa canción? Lo que escuchas y guardas son señales. Con esas señales arma tu perfil de gustos, y con ese perfil te sugiere música, por ejemplo en Descubrimiento semanal o con el DJ. Aquí entra la inteligencia artificial: sistemas que aprenden de los datos para recomendarte algo. El DJ, además, combina esa IA con el criterio de editores. [clic] Pero si escuchas una canción muchas veces para una tarea, el sistema puede creer que es tu favorita. Por eso puedes reducir la influencia de esa canción en tu perfil. La IA sirve cuando te ayuda y cuando tú la puedes corregir.»",
 "No atribuir un efecto exacto o inmediato a saltarse una canción. Los modos de reproducción aleatoria no están en el manual."),
"08-wrapped": ("0:55",
 "«Las emociones son lo que sentimos cuando algo nos importa, y cambian lo que recordamos y decidimos. [clic] Un buen ejemplo es Wrapped: Spotify te muestra tus hábitos de escucha del año para que te reconozcas en ellos y, si quieres, los compartas. [clic] Eso puede darte orgullo, nostalgia o sentido de pertenencia. Spotify diseña el formato; tú pones la escucha que le da sentido. [clic] Pero también hay emociones negativas: un anuncio a media sesión molesta, y que te recomienden lo mismo una y otra vez aburre o frustra. Y para recomendarte algo o resumir tu año, primero la música tiene que sonar.»",
 "Los datos de la tarjeta son ilustrativos. El manual (p. 7) pregunta: «¿La música te ayudó a concentrarte?» y «¿Qué fue lo más difícil de encontrar?»: un guardado dice qué hiciste, no cómo te sentiste. Relevo: Francisco retoma la última frase."),
"09-play": ("1:00",
 "«Y para que suene pasan muchas cosas. Tú ves tres momentos: eliges la canción, esperas a que empiece y la escuchas. [clic] Detrás, sin que lo veas, la plataforma revisa que la canción exista y que tengas permiso de oírla, prepara el audio según tu internet y tu aparato, y te lo sigue mandando sin cortes. A eso se le llama proceso: los pasos que convierten tu petición en un resultado. Para verlo usamos un mapa de servicio: arriba lo que ves, abajo lo que no ves. [clic] Fíjense en algo: el audio se produce mientras lo escuchas; eso se llama simultaneidad. Y si algo falla abajo, tú lo sientes arriba. Este mapa lo hicimos nosotros para analizar; no es el sistema real de Spotify.»",
 "Método de Bitner, Ostrom y Morgan (manual p. 11). Capas: evidencia, acción del oyente, respuesta visible, operación interna y soporte (catálogo y licencias, red y dispositivo, infraestructura y monitoreo). Si la canción no está disponible, explicar por qué; si tarda, es otra falla. Proceso de la artista: entrega por distribuidora, revisa perfil, publica y ve estadísticas en Spotify for Artists."),
"10-medir": ("1:00",
 "«Cuando le das play esperas que empiece al instante. Si tarda, hay una brecha entre lo que esperabas y lo que recibiste. [clic] Medir esa brecha es la idea de SERVQUAL, que revisa cinco cosas: que funcione sin errores, que te ayuden si hay un problema, que confíes en él, que se adapte a ti y cómo se ve. [clic] Para apps existe E-S-QUAL: ¿fue fácil?, ¿estaba lo que buscabas?, ¿funcionó?, ¿entendiste qué datos compartías? [clic] Y en el sistema medimos dos cosas simples: de cada cien veces que alguien toca play, cuántas sí suenan, y cuánto esperan los que más tardan. [clic] Las dos miradas importan: la canción puede arrancar perfecto y aun así no gustarte.»",
 "Nombres de las dimensiones. SERVQUAL (Parasuraman, Zeithaml y Berry): fiabilidad, capacidad de respuesta, seguridad, empatía y elementos tangibles. E-S-QUAL: eficiencia, cumplimiento, disponibilidad del sistema y privacidad. Los dos indicadores son inicio exitoso y tiempo de inicio P95; fórmulas y el ejemplo hipotético del 97 % en el respaldo r2."),
"11-cobro-fallido": ("1:00",
 "«Y cuando algo falla con el dinero, ¿qué pasa por dentro? Imaginen que a alguien no le pasa el cobro de Premium: ese ingreso está en riesgo. [clic] Primero, un sistema registra el intento y si falló: es un TPS. Si la persona pide ayuda, otro sistema guarda su historial para atenderla: un CRM. Si pasa lo mismo con muchas personas, un reporte para gerentes lo detecta: un MIS. Para decidir qué cambiar, por ejemplo cuándo mandar el recordatorio de pago, se usa un DSS. Y al cierre del mes, un ERP cuadra cobros y reembolsos con la contabilidad. [clic] Es el mismo problema visto por cinco áreas. Son ejemplos nuestros: no sabemos qué sistemas usa Spotify por dentro.»",
 "Decisión de diseño del manual (p. 13): un mismo identificador del evento en todos los sistemas y que cada área vea sólo lo que necesita."),
"12-acceso-y-control": ("1:00",
 "«Un buen servicio también tiene que ser para todos y cuidar a todos. Incluir es que más personas lo puedan usar solas. Una transcripción deja seguir un pódcast a alguien que no oye bien, y también a quien está en un lugar con ruido. Probaríamos además si se puede usar con lector de pantalla o con internet lento. [clic] Y la ética, con tres riesgos. Privacidad: explicar claro qué datos usa para recomendarte. Exposición desigual: que no te recomiende siempre a los mismos artistas. Y voces falsas: si alguien copia con IA la voz de una artista sin permiso, ella tiene que poder reportarlo. [clic] Spotify anunció medidas contra eso; nosotros mediríamos cuánto tarda en resolverse.»",
 "Spotify documentó mejoras de legibilidad, tamaño de texto y transcripciones en pódcasts disponibles (manual p. 16). El manual no dice que haya transcripción en todo ni da resultados con lector de pantalla."),
"13-ampliar-experiencia": ("0:45",
 "«¿Vale la pena agregar realidad virtual o aumentada? Sólo si agrega algo que escuchar normal no te da y cualquiera la puede usar. [clic] La realidad virtual te mete a un mundo hecho por computadora: en 2022, Spotify abrió Spotify Island en Roblox. [clic] La realidad aumentada pone cosas digitales sobre lo que ve tu cámara: en 2024 lanzó un lente de Snapchat para compartir música. [clic] Nuestra propuesta: apuntar la cámara a la portada de un disco y ver un adelanto, con un enlace para quien no quiera usar la cámara. Mediríamos cuántos llegan al adelanto y si les gustó.»",
 "Spotify Island se presenta como mundo virtual; no decir que usaba visor. La portada es propuesta del equipo, no existe."),
"14-sostener": ("0:40",
 "«Escuchar por internet parece no costar nada, pero la música viaja desde computadoras enormes que gastan energía. [clic] Sólo por servicios de nube, Spotify reportó 55 542 toneladas de CO₂ equivalente en su informe 2025. Es sólo esa parte, no todo. Para mejorar, compararíamos dos formas de mandar el audio sin que la música se oiga peor. [clic] Y sostener también es cuidar a los artistas: que entiendan cómo se les paga y puedan corregir errores rápido.»",
 "La cifra está en la categoría 1 del alcance 3 de su inventario: emisiones de proveedores, aquí los servicios de nube (manual p. 16)."),
"15-decision": ("1:00",
 "«Al principio preguntamos qué tiene que funcionar para que alguien quiera volver mañana. La respuesta: Spotify dejó de vender copias para sostener el acceso, y eso lo obliga a cumplir cada vez que alguien regresa. [clic] El manual propone tres pruebas: que la música no se corte, revisando cuántos plays sí suenan y si la gente queda contenta; que artista y distribuidora revisen los mismos datos antes de publicar; y ver si la gente encuentra y usa sus controles de recomendaciones. Nosotros empezaríamos por la primera, porque es la que todos sentimos. [clic] Así se decide con evidencia si un cambio crea valor, se puede sostener y deja participar a más personas. ¿Preguntas?»",
 "El orden de prioridad es propuesta del equipo; el manual presenta las tres decisiones sin orden (p. 17)."),
}

def set_notes(s, notes):
    m = re.search(r"notes:\s*`.*?`,\n", s, re.S)
    if m:
        return s[:m.start()] + "notes: " + json.dumps(notes, ensure_ascii=False) + ",\n" + s[m.end():]
    m = re.search(r'notes:\s*"(?:[^"\\]|\\.)*",?\n', s)
    return s[:m.start()] + "notes: " + json.dumps(notes, ensure_ascii=False) + ",\n" + s[m.end():]

def old_notes(s):
    m = re.search(r"notes:\s*`(.*?)`,\n", s, re.S)
    if m:
        return m.group(1)
    return json.loads(re.search(r'notes:\s*("(?:[^"\\]|\\.)*")', s).group(1))

for name, (time, spoken, extra) in G.items():
    p = f"slides/{name}.js"
    s = open(p).read()
    apoyo = [l for l in old_notes(s).split("\n") if l.startswith(("Idea en una frase", "Explicación sencilla", "Palabras técnicas"))]
    notes = "\n".join(apoyo) + ("\n\n" if apoyo else "") + "LO QUE SE DICE:\n" + spoken + "\n\nPARA LA RONDA DE PREGUNTAS:\n" + extra
    s = re.sub(r"time:\s*(['\"])[^'\"]*\1", f"time: '{time}'", s, count=1)
    s = set_notes(s, notes)
    open(p, "w").write(s)

total = sum(int(t.split(":")[0]) * 60 + int(t.split(":")[1]) for t, _, _ in G.values())
print(f"Guion aplicado a {len(G)} diapositivas · tiempo total {total // 60}:{total % 60:02d}")
for name, (time, spoken, _) in G.items():
    w = len(re.sub(r"\[clic\]", "", spoken).split())
    secs = int(time.split(':')[0]) * 60 + int(time.split(':')[1])
    print(f"{name:32s} {time}  {w:4d} palabras  →  {w / 130 * 60:4.0f} s a 130 ppm  ({'OK' if w / 130 * 60 <= secs + 5 else 'SE PASA'})")
