"""Genera docs/MAPA_DIAPOSITIVAS.md a partir de los archivos de slides/.
Uso, desde la carpeta del proyecto:  python3 tools/mapa.py"""
import re, json, html as H

order = re.findall(r"'([^']+)'", open("js/order.js").read())

def field(s, k):
    m = re.search(k + r":\s*(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*')", s)
    if not m:
        return ""
    v = m.group(1)
    return json.loads(v) if v[0] == '"' else v[1:-1]

def notes(s):
    m = re.search(r"notes:\s*`(.*?)`,\n", s, re.S)
    if m:
        return m.group(1)
    m = re.search(r'notes:\s*("(?:[^"\\]|\\.)*")', s)
    return json.loads(m.group(1)) if m else ""

def screen(s):
    m = re.search(r"html:\s*`(.*?)`,\n\s*notes", s, re.S)
    h = m.group(1) if m else ""
    h = re.sub(r"<style>.*?</style>", "", h, flags=re.S)
    h = re.sub(r"\$\{.*?\}", "", h, flags=re.S)
    parts = [re.sub(r"\s+", " ", H.unescape(re.sub(r"<[^>]+>", " ", x))).strip() for x in re.findall(r"<p[^>]*>(.*?)</p>", h, re.S)]
    return [p for p in parts if p]

COBERTURA = """| Tema obligatorio | Diapositiva |
|---|---|
| La empresa y su servicio / experiencia | 02 (Suecia 2006, lanzada en 2008), 04 |
| ¿Qué son los servicios? | 01 (definición), r0 |
| Características de los servicios | 01 intangibilidad · 04 caducidad · 06 participación y heterogeneidad · 09 simultaneidad · r0 las cinco juntas |
| Historia de evolución | 01 (disco → descargas → catálogo) |
| Lógica dominante del servicio y premisas | 06 (definición, FP6, FP9, FP10) · r1 las 11 premisas |
| Emociones en los servicios | 08 (positivas y negativas) |
| Ecosistemas: framework visto en clase | 03 (marco de Lusch y Nambisan) · 05 (distancia cognitiva, visión compartida, flexibilidad, integridad, arquitectura de participación, protocolos) · 01 licuefacción · 07 densidad · 09 modularidad |
| Co-creación | 06 (playlist y Jam) |
| Procesos en los servicios | 09 (mapa de servicio) |
| Modelos de calidad | 10 (SERVQUAL y E-S-QUAL con ejemplos de Spotify) · r2 indicadores para preguntas |
| Sistemas de información | 11 (TPS, CRM, MIS, DSS, ERP) |
| Inteligencia artificial | 07 (perfil de gustos, DJ) |
| Ética en la tecnología | 12 (privacidad, exposición desigual, voces sintéticas) |
| Realidad virtual y aumentada | 13 |
| Inclusión y sostenibilidad | 12 (inclusión) · 14 (sostenibilidad) |
| Conclusiones | 15 |"""

REGLAS = """- El público no sabe nada de Ciencia de los Servicios: primero la idea con un ejemplo cotidiano, después el nombre del concepto.
- Todo sale del manual entregado (20 páginas). El 97 % es un ejemplo hipotético y sólo va en el respaldo r2. Las 55 542 t CO₂e son sólo servicios de nube, alcance 3, categoría 1, informe 2025.
- Se distingue lo que documenta Spotify, lo que interpreta el equipo y lo que propone el equipo.
- Las fotos son ilustrativas generadas para el manual. No hay personas ni cifras inventadas fuera de lo marcado como ilustrativo.
- Las notas son base: cada ponente las reescribe con sus palabras (la IA se permite como herramienta, no al 100 %)."""

tot, rows, body = 0, [], []
for k, n in enumerate(order):
    s = open(f"slides/{n}.js").read()
    t, sp, tm, src = field(s, "title"), field(s, "speaker"), field(s, "time"), field(s, "source")
    sc = screen(s)
    concept, rest = (sc[0], sc[1:]) if sc else ("", [])
    if tm:
        mm, ss = tm.split(":")
        tot += int(mm) * 60 + int(ss)
    estado = "Contenido listo, falta diseño" if "FALTA EL DISEÑO" in s else "Diseñada"
    rows.append(f"| {k} | {t} | {sp} | {tm or '—'} | {estado} |")
    nt = "\n".join("> " + l if l.strip() else ">" for l in notes(s).split("\n"))
    body.append(f"## {k} · {t}\n\n- **Ponente:** {sp}  ·  **Tiempo:** {tm or 'respaldo'}  ·  **Estado:** {estado}\n"
                f"- **Archivo:** `slides/{n}.js`\n- **Conceptos de clase:** {concept}\n- **Fuente:** {src}\n\n"
                f"**En pantalla:**\n" + "\n".join(f"- {x}" for x in rest) + f"\n\n**Notas del ponente:**\n\n{nt}\n")

md = (f"# Mapa de diapositivas · Spotify por dentro\n\nGenerado con `python3 tools/mapa.py` a partir de `slides/`.\n\n"
      f"**Tiempo total de exposición:** {tot // 60}:{tot % 60:02d} (el guion dice que el profesor indicó 12:00; confirmarlo con él).\n"
      f"**Reparto:** Leonardo 00–04 · Daniela 05–08 · Francisco 09–11 · Jesús Nicolas 12–15 · todos en preguntas.\n\n"
      "| # | Diapositiva | Ponente | Tiempo | Estado |\n|---|---|---|---|---|\n" + "\n".join(rows) +
      "\n\n## Temas obligatorios de los lineamientos y dónde se cubren\n\n" + COBERTURA +
      "\n\n## Reglas de contenido\n\n" + REGLAS + "\n\n---\n\n" + "\n".join(body))
open("docs/MAPA_DIAPOSITIVAS.md", "w").write(md)
print(f"Mapa generado: {len(order)} diapositivas, {tot // 60}:{tot % 60:02d}")
