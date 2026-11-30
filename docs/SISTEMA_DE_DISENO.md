# Sistema de diseño · Spotify por dentro

Todo lo que necesitas para montar una diapositiva nueva con el mismo estilo. Si copias `slides/_plantilla.js` y sigues estas reglas, tu diapositiva hereda el fondo, las transiciones, la tipografía y el ritmo de las demás. Ya están hechas con este sistema la 00, 01, 02, 03 y 04; úsalas como ejemplo.

## Las reglas del equipo (no se negocian)

1. **Toda la información aparece de una vez.** Nada de `data-step` ni de `[clic]` en el guion. La animación de entrada sí se vale.
2. **La pantalla es el acordeón del ponente.** Cada idea del guion hablado («LO QUE SE DICE») tiene su texto en pantalla, en el mismo orden.
3. **Se entiende sin el ponente** y se lee desde el fondo del salón: ningún texto de pantalla por debajo de 22 px; el cuerpo, de 26 a 30 px.
4. **El texto va sobre fondo limpio.** Los anillos, motivos y fotos nunca pasan por debajo de un párrafo.
5. **Un acento de color por diapositiva** y se alterna el fondo (carbón ↔ hueso), como en Wrapped.
6. **Ningún fondo liso.** Fondo carbón: anillos (con pulso o dos campos). Fondo hueso: tablero ondulado (`mode: 'checker'`, `accent: 'bone2'`). Siempre con movimiento lento y dejando limpia la zona del texto.
7. **La transición es parte del diseño.** Si cambia el color de fondo, la nueva entra por un iris que se abre desde el punto focal de la anterior (`focus: [x, y]` en la anterior, o `enterFrom` en la nueva); si es el mismo color, empuje vertical. Mejor aún: que un elemento de la anterior se transforme en el de la nueva (anillos → vinil en 00 → 01).
8. **Cuando se muestre algo de Spotify, que se vea como la app:** interfaz ilustrativa (fondo #121212, cabecera con degradado del color de la portada, play verde #1ED760, filas de lista con texto gris #B3B3B3), con profundidad (inclinación 3D, sombra, se mece lento) y la nota «Interfaz ilustrativa». Ejemplo: la ficha de la 06 (`slides/05-publicar.js`, clases `.sp-ui`).
9. **Nada de relleno de IA:** sin etiquetas encima de los títulos, sin cadenas con « · », sin flechas pegadas al texto, sin títulos con una sola palabra de otro color.


## Cómo se ve Wrapped (y qué es «slop» aquí) · 30-nov, revisado contra las capturas de Wrapped 2025

| Sí (Wrapped) | No (se ve hecho por IA o plantilla) |
|---|---|
| Una idea dominante por pantalla, tipografía o número **gigante** que puede salirse del borde | Cuadrícula de tarjetas del mismo tamaño compitiendo |
| Op-art **blanco y negro a todo contraste** + **un** color saturado | Motivos tenues entintados de varios colores a la vez |
| Círculos de línea fina, fotos recortadas en círculo, garabatos a mano | Tarjetas con esquina redonda y **sombra**, insignias con sombra, píldoras con borde, líneas punteadas, brillos |
| Íconos de **línea** fina | Íconos rellenos dentro de bolitas de color |
| Texto suelto sobre el fondo, sin cajas; énfasis con peso o color del acento | Recuadros con borde para cada concepto |
| Movimiento con convicción: todo el bloque sube junto, columnas que crecen («sprint»), compuertas, un elemento que se transforma en otro | Cada pieza aparece con su retraso, rebotes (`back.out`), pulsos en todo, varios bucles a la vez |
| Un solo bucle que explica algo, con pausas | Todo moviéndose todo el tiempo |

Ejemplo de referencia ya hecho así: la diapositiva del ecosistema (`slides/03-ecosistema.js`, clases `.sp3-*`).

## Cómo está armado

| Pieza | Archivo | Qué hace |
|---|---|---|
| Navegación y transición | `js/deck.js` | Carga las diapositivas en el orden de `js/order.js`. Iris desde el punto focal cuando cambia el fondo; empuje vertical cuando es el mismo color. Sube la versión en `index.html` (`?v=`) al publicar para que nadie vea archivos viejos. |
| Mundo continuo | `js/stage.js` | Un solo fondo three.js (shader de anillos) debajo de todas las diapositivas. Cada una sólo le cambia parámetros con `world`. |
| Ayudantes | `js/wr.js` | `splitChars` (título que se estira), `maskIn` (texto en bloque), `kick` (golpe de bombo), `BEAT`, `EASE`, `DUR`. |
| Logos | `js/logos.js` | `logo('spotify' | 'applemusic' | 'youtubemusic' | 'amazonmusic', color, tamaño)`. |
| Estilos | `css/style.css` | Clases del sistema (abajo) y un bloque por diapositiva, marcado con su número. |

## El campo `world` (el fondo)

```js
world: {
  mode: 'rings',           // 'rings' (default) o 'checker' (tablero ondulado, para fondos hueso)
  accent: 'pink',          // lime · red · lilac · pink · paper
  rings: 1,                // 0 = fondo liso, 1 = anillos
  center: [0.7, 0.5],      // centro en coordenadas 0..1 (x, y desde abajo)
  hole: 0.12,              // hueco central (para una foto o un nodo)
  density: 11,             // cuántos anillos
  speed: 0.12,             // qué tan rápido viajan hacia afuera
  warp: 0.5,               // cuánto se deforman (0 = círculos perfectos)
  fade: [0.2, 0.62],       // de dónde a dónde se apagan (para dejar limpio el texto)
  base: 0.2, pulse: BEAT*4,// anillos tenues y una onda brillante cada 4 tiempos
  // Opcionales: center2 + accent2 (dos campos que se cruzan, ver 02), band (franja vertical), sheen (brillo de vinil, ver 01)
}
```

El color de fondo sale de `theme` (`ink` = carbón, `paper` = hueso). El mundo se interpola al cambiar de diapositiva: si tu fondo «se transforma» desde el de la anterior, mejor.

## Movimiento (para que no se sienta hecho en automático)

- **Todo late a 112 bpm** (`BEAT`). Los bucles marcan ese pulso; usa `kick(gsap, el)` para nodos centrales, no vaivenes `sine` genéricos.
- **Hoja de tiempos por jerarquía:** 1) el elemento héroe (el que explica la idea), 2) el título, 3) el diagrama, 4) el texto de apoyo en bloque con `maskIn`. No cada pieza con su propio retraso.
- **Nada aparece desde la nada:** escala inicial 0.6–0.9 con opacidad, nunca `scale: 0`.
- **Curvas:** entrar `EASE.in` (expo.out), moverse en pantalla `EASE.move` (expo.inOut), sólo el héroe puede rebotar (`EASE.hero`).
- **El bucle explica algo.** Ejemplos: el disco que se derrite en catálogo (licuefacción), los días que caducan (caducidad), el actor que falla y apaga todo (ecosistema). Si el bucle no explica nada, quítalo.
- **Usa `fromTo`, no `from`**, cuando animes opacidad de elementos que se mueven por código (con `from` pueden quedarse invisibles).
- **Devuelve una función de limpieza** en `enter` que mate tus timelines y quite tus `gsap.ticker`.

## Clases listas para usar

| Clase | Uso |
|---|---|
| `.wr-hero` con `<span class="ln">` | Título grande; cada línea sube por su máscara y se estira (con `splitChars`). |
| `.lead` | Frase de apoyo bajo el título (28–30 px). |
| `.wr-circle` | Foto recortada en círculo. |
| `.motif.motif-dots` · `.motif-check` · `.motif-bars` + `.fade-tr` · `.fade-bl` · `.fade-r` | Motivos de Wrapped (semitono, tablero, rayas) que llenan las orillas sin cargar. Ponles `color:` con poca opacidad. |

## Cuidado con estos choques

- **No uses la clase `in`** en tus elementos: es de la animación vieja y le pisa la posición (le pasó a las monedas de la 04).
- **Al editar `css/style.css` agrega tu bloque, no reemplaces rangos:** cada diapositiva tiene su bloque con comentario `/* NN · ... */`.
- Los espacios de un título partido en letras se vuelven espacio duro (ya lo hace `splitChars`).
- Prueba con `python3 -m http.server` desde la carpeta y abre `http://localhost:8000/#N`.
