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
1. `h2` **Introducción**: desmonta la idea simplista que tiene la mayoría. El primer párrafo lleva capitular solo.
2. `h2` **Desarrollo** (2-3 apartados): argumentos técnicos y mecanismos.
3. Al menos **una analogía cotidiana** en `.article-analogy` (con `.article-analogy-label`).
4. Una **caja de datos** `.article-databox` con 3 cifras (`.databox-value` + `.databox-label`) y sus fuentes en `.article-sources`.
5. 1-2 **citas destacadas** `.article-pullquote`.
6. Notas al margen opcionales: `<p class="con-nota"><span class="nota-margen" role="note">…</span>…</p>`.
7. `h2` **Conclusión**: la pregunta correcta que debe hacerse el lector.
8. **Posiciones del autor** (`.article-sources.article-position`) y, si hubo errores, `.article-correction`.
9. El **aviso educativo propio del artículo** va en `{{AVISO}}` (obligatorio).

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

## 5 bis. Dejar un número programado (se publica solo, con el ordenador apagado)

Cada número se envía **solo por correo** (Beehiiv, «Email only», lunes a las 8:00) y su «Read Online» lleva a `https://eduinvest.es/articulos/<slug>.html`. Esa página tiene que estar en vivo **antes de las 8:00 del lunes**. Para eso existe el workflow `.github/workflows/publicar-programados.yml` (script: `.github/scripts/publicar-programados.sh`).

1. Prepara la página como en los apartados 3 y 6, pero guárdala en **`_programados/AAAA-MM-DD/articulos/<slug>.html`**, donde la fecha es el lunes de salida (hora de Madrid). Si lleva imagen og propia, va en `_programados/AAAA-MM-DD/articulos/og/…`. La ruta bajo la fecha es la ruta final en la web.
2. Déjala con `<meta name="robots" content="noindex, nofollow" />`: el workflow la cambia a `index, follow` al publicarla y añade su dirección a `sitemap.xml` (**no** la pongas tú en el sitemap).
3. Verifica la página antes con un servidor local, como siempre. Las carpetas que empiezan por `_` **no se publican** en GitHub Pages: antes de su fecha la dirección da 404, y en `_programados/` tampoco se ve.
4. Commit y push a la rama de la web (skill `publicar-cambios`). El push de `_programados/` lanza ya una pasada: si la fecha es futura, no hace nada.
5. Ese día, a las 04:17, 05:17 y 06:17 UTC (5:17, 6:17 y 7:17 en Madrid en invierno; una hora más tarde en verano), la primera pasada que llegue el workflow mueve la página a su sitio, hace commit como `github-actions[bot]`, lo sube a la rama y espera hasta comprobar con `curl` que responde 200 sin `noindex`. Ese push con `GITHUB_TOKEN` **sí** lanza la reconstrucción de GitHub Pages (comprobado el 3-dic-2026: commit `037fd48` → «pages build and deployment»).
6. En Beehiiv, «Custom Read Online URL» = `https://eduinvest.es/articulos/<slug>.html` (guía `guia-programar-envio.md` en la carpeta de trabajo).
7. Haz `git pull` antes de seguir trabajando: el bot habrá subido un commit.

**Plan B (antes de cada lunes):** comprueba en https://github.com/Eduinvesting/web-edu-investt/actions/workflows/publicar-programados.yml que el workflow no está desactivado (GitHub desactiva las tareas programadas de un repo público tras 60 días sin actividad; si sale el aviso, se reactiva con un botón). Si un lunes a las 7:30 la página no está en vivo, Edu abre ese enlace desde el móvil y pulsa «Run workflow» (rama `main`): una pasada saltada no manda correo de error.

**Reglas del script:** solo publica carpetas con nombre `AAAA-MM-DD` y fecha de hoy o anterior; nunca sobrescribe un archivo que ya exista (si pasa, falla y GitHub avisa por correo); se puede lanzar a mano en GitHub → Actions → «Publicar programados» → «Run workflow».

**Ojo:** GitHub solo ejecuta las horas programadas y el botón «Run workflow» con la copia del workflow que está en `main`. Hay una copia idéntica en `main` y en la rama de la web: si cambias el workflow, cámbialo en las dos (en `main`, con un PR que acepta Edu). El script vive solo en la rama de la web.

**Enlace en la pestaña Artículos (desde el 4-dic-2026, fila 5 de automatizaciones):** al publicar `articulos/<slug>.html`, el script lee su número de `<div class="num">Nº 02 · …</div>` y lo anota en `articulos/publicados.json` (`n`, `url`, `fecha`, `titulo`). La web lee esa lista al cargar y convierte en enlace el título de ese número en Artículos (`#articulos .indice`, con el botón «Leer el Nº 02») y en «Lo que vas a leer» (`#revista`, cambia «Sale el lunes…» por «Leer el Nº 02 →»). Así no hace falta regenerar `index.html` cada lunes. Requisitos: la fila del número tiene que existir ya en la pestaña Artículos y en la revista (con el mismo número), y la página debe llevar su `Nº` en `div.num` (la plantilla ya lo hace). Si falta el número, la página se publica igual, pero no se anota. **Ojo:** este código está en `preview-ideas.html` desde el 4-dic y llega a `index.html` con la próxima ronda que Edu apruebe. Hasta entonces, la web publicada no lo usa. Las casillas de «Empieza aquí» y el Historial siguen a mano.

## 6. Cerrar

1. Verifica con la skill `verificar-web` en 1440×900 y 390×844: cero errores de consola, cero scroll horizontal, zonas táctiles de 48 px, y que con «reducir movimiento» se ve todo. La página está en una subcarpeta con rutas absolutas: sírvela con un servidor local (no `file://`).
2. Comprueba la vista previa: `title`, `description`, `canonical` y las etiquetas `og:` de la página, y que la imagen og existe y pesa poco.
3. Publica con la skill `publicar-cambios` y comprueba en vivo con `curl` (código 200, `noindex` hasta la aprobación).
4. Actualiza `ESTADO.md`.
