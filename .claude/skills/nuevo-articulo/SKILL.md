---
name: nuevo-articulo
description: Escribe y publica un artículo nuevo de la newsletter "La Letra Pequeña" en la web de @eduinvest, cada uno en su propia página (/articulos/<slug>.html) hecha con la plantilla, y enlazado desde la pestaña Artículos. Úsala cuando el usuario pida un artículo, una edición nueva o la página de un número.
---

# Nuevo artículo de La Letra Pequeña

Desde el 3-dic-2026 **cada artículo tiene su propia página**: `https://eduinvest.es/articulos/<slug>.html`, con su título, descripción, canonical y Open Graph, para compartirla en Instagram y WhatsApp y que Google la indexe. El primero es `articulos/oro-activo-refugio.html`.

## 1. Antes de escribir

- `git pull` (el usuario a veces sube cambios desde GitHub). Lee la skill `estilo-eduinvest`.
- Mira la pestaña Artículos de `preview-ideas.html` (`#articulos .indice`) para saber el número y la fecha que tocan; reutiliza el título de su fila salvo que Edu diga otro.

## 2. Contenido (obligatorio)

Estilo: divulgativo pero riguroso, tuteando al lector, frases directas, sin vender nada. En español de España. Nunca contra la banca ni contra entidades concretas: el enemigo es la letra pequeña.

Estructura del cuerpo:
0. Arriba del todo, **la idea en una frase** (`<p class="idea"><strong>…</strong></p>`) y, justo debajo, el recuadro fijo **«Si solo tienes un minuto»** (decidido por Edu el 12-dic; solo en los Conceptos): tres puntos en el orden del texto, cada uno con su arranque en negrita y solo con cifras que ya estén en el artículo. Lo escribe Edu; tú lo pules.
   ```html
   <aside class="resumen" aria-labelledby="resumen-tit">
     <p class="resumen-tit" id="resumen-tit">Si solo tienes un minuto</p>
     <ol>
       <li><strong>…</strong> …</li>
       <li><strong>…</strong> …</li>
       <li><strong>…</strong> …</li>
     </ol>
   </aside>
   ```
   El estilo ya está en `articulos/articulo.css` (la capitular del primer párrafo sigue funcionando con el recuadro delante). En el correo de Beehiiv: «Si solo tienes un minuto» en negrita y una lista numerada.
1. `h2` **Introducción**: desmonta la idea simplista que tiene la mayoría. El primer párrafo lleva capitular solo.
2. `h2` **Desarrollo** (2-3 apartados): argumentos técnicos y mecanismos.
3. Al menos **una analogía cotidiana** en `.article-analogy` (con `.article-analogy-label`).
4. Una **caja de datos** `.article-databox` con 3 cifras (`.databox-value` + `.databox-label`) y sus fuentes en `.article-sources`.
5. 1-2 **citas destacadas** `.article-pullquote`.
6. Notas al margen a boli **siempre** (regla de Edu, 8-dic): `<p class="con-nota"><span class="nota-margen" role="note">…</span>…</p>`. Y **todo concepto que no quede bien definido en el texto lleva su definición al pasar el ratón**: si no está en el glosario, se añade (ver punto 4 de abajo). Los textos nuevos de notas y glosario, con el sí de Edu.
7. `h2` **Conclusión**: la pregunta correcta que debe hacerse el lector.
8. **Posiciones del autor** (`.article-sources.article-position`) y, si hubo errores, `.article-correction`.
9. El **aviso educativo propio del artículo** va en `{{AVISO}}` (obligatorio).

**Ideas de pódcast, libros o vídeos (decidido por Edu, 12-dic):** si la idea de un número sale de algo que Edu escuchó o leyó, se nombra. En el artículo, una frase en el texto («Esto se lo escuché a [persona] en [pódcast], episodio [título]») y una línea en Fuentes: «La idea de partida: [pódcast], episodio [título] ([fecha]), con enlace». En el post de Instagram o LinkedIn, se nombra y se etiqueta a la cuenta del pódcast o de la persona. Las cifras siguen necesitando su fuente original: el pódcast da la idea, no el dato.

**Rigor de los datos (no negociable):** cada cifra con una fuente verificable enlazada; si no se puede verificar, se quita o se marca «ejemplo ilustrativo». Al terminar, enumera a Edu las fuentes. Nunca recomiendes comprar o vender un activo concreto.

## 3. La página: copiar la plantilla

1. Copia `.claude/skills/nuevo-articulo/plantilla-articulo.html` a `articulos/<slug>.html`.
   - **Slug**: corto, en minúsculas, con guiones, sin número ni «ejemplo» (p. ej. `letra-pequena-de-un-fondo`). Una vez compartido **no se cambia**.
2. Borra el comentario de instrucciones del principio y sustituye **todo** lo que va entre `{{ }}` (`SLUG`, `TITULO`, `DESCRIPCION`, `NUM`, `META`, `CUERPO`, `AVISO`, `OG_IMAGEN`). Comprueba que no queda ningún `{{`.
3. **No toques** el pie (disclaimer financiero literal y conflictos de interés), la ventana de contacto ni los enlaces a `/#suscribirme`. No se copia el formulario de Beehiiv: el botón lleva a la pestaña de suscripción.
4. Estilo y funciones son comunes a todas las páginas: `articulos/articulo.css` (estilo) y `articulos/articulo.js` (barra de lectura, «te quedan X min», glosario, citar, compartir, contacto). Si añades un término al glosario, ponlo en `articulo.js` **y** en `preview-ideas.html`.
5. Rutas siempre absolutas (`/fonts/…`, `/logo.png`), porque la página vive en una subcarpeta.
6. Imagen al compartir: por defecto `https://eduinvest.es/og.jpg` (1200×630, 37 KB). Si se hace una propia, JPG de 1200×630 y menos de 100 KB en `articulos/og/`.

## 4. Enlazarla desde la web

En `preview-ideas.html`, en la fila del número dentro de `#articulos .indice`, añade dentro del `<details>`:
`<p><a class="cta" href="articulos/<slug>.html">Leer el artículo</a></p>`
y enlaza igual cualquier otra mención (Empieza aquí, Historial, «Lo que vas a leer»). La web publicada (`index.html`) solo cambia cuando Edu aprueba la ronda y se ejecuta `node .claude/generar-preview-nueva.js index`.

## 5. De «noindex» a indexable (cuando Edu lo apruebe)

Mientras no lo apruebe, la página lleva `<meta name="robots" content="noindex, nofollow" />` (ya viene así en la plantilla). Para que Google la indexe:
1. Cambia esa línea a `<meta name="robots" content="index, follow" />` en `articulos/<slug>.html`.
2. Asegúrate de que `index.html` enlaza a la página (se regenera desde `preview-ideas.html` con el script, con el sí de Edu).
3. **Añádela a `sitemap.xml`** (en la raíz del repo; `robots.txt` ya apunta a él) con un bloque `<url><loc>https://eduinvest.es/articulos/<slug>.html</loc></url>`. Mientras lleve `noindex` **no** se pone en el sitemap.
4. Opcional: pídela en Google Search Console («Inspección de URL»).

## 5 bis. Dejar un número listo para el lunes (con el ordenador apagado)

Cada número se envía **solo por correo** (Beehiiv, «Email only», lunes a las 8:00), y su «Read Online» lleva a `https://eduinvest.es/articulos/<slug>.html`. Esa página tiene que estar en vivo **antes de las 8:00 del lunes**.

**Desde el 5-dic-2026 la página se sube antes, ya en su sitio** (decisión de Edu, plan B de la fase 6). Los horarios de GitHub Actions no son fiables en este repo: el 4-dic «Publicar programados» salió unas 9 h tarde y el 5-dic no salió. Por eso la hora de las 8:00 ya no depende de ninguna tarea programada:

1. Prepara la página como en los apartados 3 y 6, en su ruta final **`articulos/<slug>.html`**, con:
   - `<meta name="robots" content="noindex, nofollow" />` (ya viene en la plantilla);
   - `<meta name="fecha-salida" content="AAAA-MM-DD" />` con el lunes de salida (placeholder `{{FECHA_SALIDA}}` de la plantilla);
   - su número en `<div class="num">Nº 02 · …</div>`.
2. Verifica la página con un servidor local, como siempre.
3. **El viernes o el domingo antes**: commit y push a la rama de la web (skill `publicar-cambios`). En 1-2 min está en vivo, pero sin anunciar: no está en el sitemap ni enlazada en la web, y lleva `noindex`. Comprueba con `curl` que da 200.
4. En Beehiiv, «Custom Read Online URL» = `https://eduinvest.es/articulos/<slug>.html` (guía `guia-programar-envio.md` en la carpeta de trabajo).
5. **El lunes, sin prisa**, `.github/scripts/publicar-programados.sh` (modo A, «ya publicada, solo indexar») cambia `noindex` por `index, follow`, la añade a `sitemap.xml` y la anota en `articulos/publicados.json`. Lo lanzan:
   - la tarea de GitHub «Publicar programados» (04:17, 05:17 y 06:17 UTC; puede llegar horas tarde, no pasa nada);
   - **el respaldo: tarea de Claude en la nube «EduInvest · respaldo de los lunes»**, `trig_01F3ePenTiQvtrTVrqknUQHe` (https://claude.ai/code/routines/trig_01F3ePenTiQvtrTVrqknUQHe). Cada lunes a las 05:30 UTC (6:30 en Madrid en invierno, 7:30 en verano) comprueba que la página de ese día da 200. Si queda algo pendiente, ejecuta el script y hace push a la rama de la web. Avisa a Edu en el móvil: ✅ si todo está bien, ⚠️ si falla algo. Desde el 11-ene-2027 también avisa si un lunes no encuentra ninguna página con la fecha de ese día.
6. Haz `git pull` antes de seguir trabajando: el bot o el respaldo habrán subido un commit.

**Ensayo sin esperar al lunes:** `HOY=2027-01-11 bash .github/scripts/publicar-programados.sh` en una copia del repo (en macOS hace falta sed de GNU) muestra qué indexaría ese día. Para probar el respaldo de verdad: sube una página de prueba con `fecha-salida` de hoy y lanza la tarea con «Run now» en su página de claude.ai (o `RemoteTrigger run`). Después retira la página de prueba y sus líneas de `sitemap.xml` y `publicados.json` (ensayo hecho el 5-dic-2026; ver ESTADO.md).

**Nº 1 (el oro, 11-ene-2027):** `articulos/oro-activo-refugio.html` ya existe (versión de ejemplo, `noindex`), y la web y otros enlaces ya apuntan a esa dirección. Se mantiene la dirección y se actualiza **en su sitio**, no por `_programados`, que nunca sobrescribe:
1. Cuando el texto de Edu esté revisado (hacia el 27-dic), Claude prepara la nueva versión en ese mismo archivo y se la enseña a Edu en una copia local, con la diferencia frente a la de ejemplo.
2. Con su sí, se sube el viernes 11-dic o el domingo 13-dic (Nº 1, que sale el lunes 14-dic-2026; cambio de Edu del 7-dic), con `noindex` y `<meta name="fecha-salida" content="2026-12-14" />`. La versión de ejemplo queda en el historial de git (anota su commit en ESTADO.md antes de cambiarla).
3. Mientras tanto, los botones «de ejemplo» de la web llevan ya al texto final; el lunes, `publicados.json` los cambia a «Leer el Nº 01».
4. **No pongas `fecha-salida` a la versión de ejemplo**: el 11-ene se indexaría el ejemplo si el texto de Edu no hubiera llegado.

**Modo B (antiguo), carpeta de programados:** `_programados/AAAA-MM-DD/<ruta final>`. El script lo mueve a su sitio ese día y nunca sobrescribe. Sigue funcionando, pero depende de que la tarea corra antes de las 8:00, así que **ya no se usa para los números**.

**Plan B de Edu:** si un lunes a las 7:30 algo falla, abre https://github.com/Eduinvesting/web-edu-investt/actions/workflows/publicar-programados.yml desde el móvil y pulsa «Run workflow» (rama `main`). Antes de cada lunes, comprueba ahí que el workflow no esté desactivado; GitHub desactiva las tareas programadas tras 60 días sin actividad.

**Ojo:** GitHub solo ejecuta las horas programadas y el botón «Run workflow» con la copia del workflow que está en `main`. Hay una copia idéntica en `main` y en la rama de la web: si cambias el workflow, cámbialo en las dos (en `main`, con una PR que acepta Edu). El script vive solo en la rama de la web, así que cambiarlo no necesita PR.

**Enlace en la pestaña Artículos (desde el 4-dic-2026, fila 5 de automatizaciones):** al indexar o publicar `articulos/<slug>.html`, el script lee su número de `<div class="num">Nº 02 · …</div>` y lo anota en `articulos/publicados.json` (`n`, `url`, `fecha`, `titulo`). La web lee esa lista al cargar y convierte en enlace el título de ese número en Artículos (`#articulos .indice`, con el botón «Leer el Nº 02») y en «Lo que vas a leer» (`#revista`, cambia «Sale el lunes…» por «Leer el Nº 02 →»). Así no hace falta regenerar `index.html` cada lunes. Requisitos: la fila del número tiene que existir ya en la pestaña Artículos y en la revista (con el mismo número), y la página debe llevar su `Nº` en `div.num` (la plantilla ya lo hace). Si falta el número, la página se publica igual, pero no se anota. **Ojo:** este código está en `preview-ideas.html` desde el 4-dic y llega a `index.html` con la próxima ronda que Edu apruebe. Hasta entonces, la web publicada no lo usa. Las casillas de «Empieza aquí» y el Historial siguen a mano.

## 6. Cerrar

1. Verifica con la skill `verificar-web` en 1440×900 y 390×844: cero errores de consola, cero scroll horizontal, zonas táctiles de 48 px, y que con «reducir movimiento» se ve todo. La página está en una subcarpeta con rutas absolutas: sírvela con un servidor local (no `file://`).
2. Comprueba la vista previa: `title`, `description`, `canonical` y las etiquetas `og:` de la página, y que la imagen og existe y pesa poco.
3. Publica con la skill `publicar-cambios` y comprueba en vivo con `curl` (código 200, `noindex` hasta la aprobación).
4. Actualiza `ESTADO.md`.
