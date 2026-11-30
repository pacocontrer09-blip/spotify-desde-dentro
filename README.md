# Spotify por dentro

Presentación final de Ciencia de los Servicios (ITESO, Otoño 2026). Es una página web con three.js que se publica sola en GitHub Pages cada vez que se sube un cambio a `main`.

Equipo: Daniela Olvera Campos · Jesús Nicolas Ureña Bonilla · Francisco Contreras Martínez · Leonardo Figueroa Álvarez.

## Antes de diseñar una diapositiva

Lee [docs/SISTEMA_DE_DISENO.md](docs/SISTEMA_DE_DISENO.md) y copia `slides/_plantilla.js`. Así tu diapositiva hereda el fondo de anillos, las transiciones, la tipografía y el ritmo de 112 bpm. Ejemplos ya terminados: 00 a 04.

## Cómo se usa al presentar

- Flechas, espacio o clic para avanzar. Clic en el tercio izquierdo para regresar.
- `F` pantalla completa · `P` abre la vista del ponente (notas, siguiente diapositiva y reloj) en otra ventana · `I` índice · `M` movimiento reducido.
- Cada diapositiva tiene su dirección: `.../#5` abre la diapositiva 5.

## Cómo está armado

```
index.html        la página
presenter.html    vista del ponente (se sincroniza sola)
css/style.css     paleta y estilos compartidos
js/order.js       el ORDEN de las diapositivas
js/deck.js        navegación, pasos e índice (no hace falta tocarlo)
js/stage.js       el escenario 3D compartido (three.js)
slides/*.js       UNA diapositiva por archivo
assets/           fotos del manual
```

Cada archivo de `slides/` exporta:

```js
export default {
  title: 'Título',            // aparece en el índice y en la vista del ponente
  speaker: 'Leonardo',
  time: '0:35',
  theme: 'ink',              // ink · paper · lime · red · lilac · pink
  source: 'Manual p. 4',     // pie de página
  html: `...`,               // contenido; data-step="1" aparece en el primer clic, "2" en el segundo...
  notes: `...`,              // notas del ponente
  scene(THREE, stage) { ... } // opcional: escena 3D con { root, update(t, dt), step(n) }
};
```

Clases útiles: `title`, `mega`, `say`, `body`, `small`, `pill` (+ `lime red lilac pink paper line`), `card` (+ `c-ink c-paper c-lime c-red c-lilac c-pink c-glass`), `in` y `in-pop` para animar al llegar (con `style="--i:2"` para escalonar), `pop`, `from-l`, `from-r` y `dim` junto con `data-step`.

## Reglas para trabajar los dos sin pisarnos

1. **Cada quien edita sólo sus archivos de `slides/`.** Reparto: Leonardo 00–04 · Daniela 05–08 · Francisco 09–11 · Jesús Nicolas 12–15.
2. `css/style.css`, `js/` y `order.js` los cambia una sola persona, avisando antes.
3. Antes de empezar, traer lo último (`git pull`). Hacer cambios pequeños y subirlos seguido.
4. Probar en local antes de subir: en la carpeta, `python3 -m http.server 8000` y abrir `http://localhost:8000`.
5. Las cifras salen del manual: el 97 % es un ejemplo hipotético y las 55 542 t CO₂e son de servicios de nube (alcance 3, categoría 1, informe 2025).

## Para conectar ChatGPT (Codex)

1. Aceptar la invitación al repositorio que llega por correo.
2. En ChatGPT, abrir Codex y conectar la cuenta de GitHub. Dar acceso a este repositorio.
3. Pedirle cambios concretos, por ejemplo: «En `slides/05-publicar.js`, cambia X. Sigue las reglas del README.» Codex abre un pull request que se revisa y se junta a `main`.
