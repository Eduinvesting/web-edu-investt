# ESTADO.md — Estado del proyecto

_Última actualización: 3 de diciembre de 2026 (página propia por artículo, en prueba)._

## Resumen en una línea

**Desde el 2/12/2026 la web publicada tiene el diseño «Papel y tinta»** con las 12 ideas (aprobado por Edu), con el formulario real de Beehiiv cargado al pulsar. Cómo se cambia: se edita `preview-ideas.html`, Edu lo aprueba y `node .claude/generar-preview-nueva.js index` regenera `preview-nueva.html` e `index.html`. Desde el 20/11/2026 el proyecto lo lleva el **chat madre** en el ordenador de Edu; el historial y el contexto completos están en **`docs/TRASPASO.md`**.

## Enlaces

- Web publicada: https://eduinvest.es (diseño «Papel y tinta» desde el 2/12/2026; la dirección antigua de GitHub redirige aquí)
- Aviso legal: https://eduinvest.es/aviso-legal.html · Privacidad: https://eduinvest.es/privacidad.html
- Copia de la web publicada, sin indexar: https://eduinvest.es/preview-nueva.html · reglas de estilo en `.claude/skills/estilo-eduinvest`
- **Página de trabajo para cambios nuevos: https://eduinvest.es/preview-ideas.html** (versión de trabajo con el botón amarillo «Prueba · 13 ideas nuevas», la ronda 2; preview-nueva es la misma sin ese botón y se genera con `node .claude/generar-preview-nueva.js`)
- Versión de prueba antigua (Mercury): https://eduinvest.es/preview-mercury.html (superada)
- Repositorio: https://github.com/Eduinvesting/web-edu-investt (rama `claude/wizardly-cannon-nz73cm`)
- Pull request abierta: https://github.com/Eduinvesting/web-edu-investt/pull/1

## Hecho

| Fecha (git) | Qué | Commit |
|---|---|---|
| 23/06/2026 | Landing completa según el documento de especificaciones (navbar, hero, 3 pilares, maqueta + formulario, footer con disclaimer) | `49fe481` |
| 24/06/2026 | Sección de artículos + artículo completo #01 «Por qué el oro no es solo un activo refugio» (modal lector) | `0c79256` |
| 24/06/2026 | Sección «Sobre mí» con foto, cita y biografía (la foto la subió el usuario) | `540ba49`, `07a3309`, `e5b1374` |
| 03/09/2026 | **(usuario)** Formulario conectado a Beehiiv; se eliminó la validación JS propia y la casilla de privacidad | `01eab8c`, `af789a8`, `cd8f657`, `6df4e60` |
| 16/11/2026 | Búsqueda de referentes de diseño (competencia y webs fintech); el usuario elige Mercury | — |
| 16/11/2026 | Análisis de mercury.com y creación de `preview-mercury.html` | `77d2f7c` |
| 18/11/2026 | Archivos de traspaso: `CLAUDE.md`, `ESTADO.md`, `docs/DISENO-MERCURY.md`, skills; ZIP del proyecto enviado al usuario | `b2e5641` |
| 20/11/2026 | `docs/TRASPASO.md` y este ESTADO actualizado para el chat madre | `2d2067c` |
| 20/11/2026 | Repo clonado en el ordenador del usuario; primera publicación desde el chat madre | `f9a0c5d` |
| 20/11/2026 | Fase 1 (parte 1): cifras del oro verificadas y corregidas con fuentes (WGC, RBC, FRED) y nota de corrección; maqueta «#47» sustituida por un ejemplo sin fecha falsa; quitado el enlace duplicado «Filosofía»; «cartera familiar» → «Invierto mi propio dinero»; titular de artículos comprobable; quitada la horquilla 5-15 % de oro en cartera (sonaba a recomendación) | `fb3086a` |
| 01/12/2026 | Fase 1 (parte 2): `privacidad.html` (versión básica, pendiente de revisión jurídica en la Fase 4) enlazada desde el formulario y el pie; «Aviso legal» del pie apunta al descargo de responsabilidad (el aviso legal LSSI completo llega en la Fase 4); posición en oro declarada en el artículo; quitadas las tarjetas «Próximamente» #02 y #03; pie sin «sin conflictos de interés» | `18cbbfd` |
| 01/12/2026 | Línea fija de conflictos de interés en el pie (aprobada por Edu); va también en la plantilla de cada número (paso 5.7) | `b5247cf` |
| 01/12/2026 | Dominio propio: archivo `CNAME` con `eduinvest.es` (comprado en DonDominio; DNS: 4 registros A de GitHub Pages y `www` → `eduinvesting.github.io`) | `aca8780` |
| 01/12/2026 | Fase 4: `aviso-legal.html` nuevo y enlazado desde el pie; `privacidad.html` completada (contacto hola@eduinvest.es, ImprovMX, cláusulas contractuales tipo de Beehiiv, base y plazo de los mensajes, sin decisiones automatizadas, cookies antibots de Beehiiv por su nombre); nota de privacidad del formulario con la información básica; quitadas frases de «compra/vende» y «gestión de cartera»; el formulario simulado de la prueba ya no dice que suscribe. Revisión contra la LSSI (BOE), el RGPD y el acuerdo de datos de Beehiiv en `../legal-revision.md` | `0fe9ad4` |
| 01/12/2026 | Arreglado el menú del móvil: una llave `}` de más en el CSS anulaba la regla de 720 px (no salía el botón ☰ y no se apilaban las columnas); botón «Suscribirme» del menú legible | `ac66ea1` |
| 02/12/2026 | Fase 3: diseño «Papel y tinta» decidido con Edu modelo a modelo (muestras-*.html) y construido en `preview-nueva.html`: portada con cuentas anuales anotadas, pasar página, letra pequeña de fondo, Ruta EduInvest, Historial, Sobre mí, lector del oro, Beehiiv cargado al pulsar, fuente propia en /fonts, foto comprimida (edu.webp/jpg) | `7b15fd0` |
| 02/12/2026 | Prueba por pestañas y «Artículos» (`df535c0`); ruta guiada en «Empieza aquí» (`e3854e7`); bloque «Es para ti si / No es para ti si» en Inicio y arreglo de «Qué recibes», que desaparecía al marcarse como vista (`c8601eb`) | `c8601eb` |
| 02/12/2026 | Muestra `muestras-portada.html` con ideas del Plan FIF: portada con la foto integrada, ficha, «Contacta conmigo», datos, y los artículos como índice; mandos papel/tinta y Source Sans 3/Montserrat. **Edu eligió la portada con foto, papel y Source Sans 3**; pasada a `preview-nueva.html` en lugar del documento sobre la mesa, con «Contacta conmigo» en el menú | `d4c4517` |
| 02/12/2026 | Portada con foto (entera, baja con el scroll), «Artículos» como índice de los ocho lunes, logo de Edu en cabecera y pie, favicon y og.jpg | `c612cc3`+ |
| 02/12/2026 | `banner.jpg` (el banner original de Edu, 1024×341) servido desde la web para usarlo como cabecera de los correos en Beehiiv | `7179323` |
| 02/12/2026 | `banner-correo.jpg`: el banner con el logo centrado (mismo tamaño y fondo #F6F3EE) para la cabecera de los correos en Beehiiv | `0b7804a` |
| 02/12/2026 | `preview-ideas.html`: las 12 ideas montadas sobre preview-nueva para que Edu elija: lupa, papeles que vuelan, rotulador, cabecera de revista y «Lo que vas a leer en enero», ficha a mano, papel rasgado, calculadora del 1 %, glosario, barra de lectura, capitular, línea de correo y grano de papel. preview-nueva e index sin tocar | `aca8780` |
| 02/12/2026 | Edu aprueba las 12 ideas. Además: «Contacta conmigo» abre una ventana con la dirección (copiar, Gmail, Outlook o programa de correo) porque el enlace mailto le abría el buscador de Chrome; la lupa cambia de documento cada lunes (fondo, depósito, bonos) con botón «Otro documento»; Historial rediseñado (marcador, sellos, fe de erratas con antes/después). `preview-nueva.html` se genera ahora desde `preview-ideas.html` sin el panel amarillo: `node .claude/generar-preview-nueva.js` | `bd7e36e` |
| 02/12/2026 | **3.11: la web nueva pasa a `index.html`** (aprobada por Edu: «la nueva con todas las ideas implementadas»). Indexable y con canonical; las direcciones antiguas #hero, #newsletter y #suscripcion llevan a su pestaña. Primera carga ≈ 205 KB, sin recursos externos, carga completa ≈ 0,4 s; sin errores de consola ni scroll lateral en móvil | `4e98291` |
| 02/12/2026 | **Ronda 2 de ideas en la prueba** (sin tocar la web publicada ni preview-nueva): Encuentra la frase que lo cambia todo, lo grande y lo pequeño (deslizador), cinta de letra pequeña, cabecera con la fecha y la cuenta atrás al Nº 01, notas al margen a boli, «te quedan X min», citar al subrayar, colofón con lo que pesa la página, mensaje en letra diminuta, selección amarilla, titulares equilibrados y transición entre pestañas. Arreglado el menú, que se amontonaba entre 900 y 1240 px. **Aviso legal y privacidad** pasan a «Papel y tinta» (sin Google Fonts, índice de apartados, ventana de contacto; el texto legal no cambia). Nueva **404.html**. **Formulario de Beehiiv** retocado desde su panel: sin título ni subtítulo, transparente, Source Sans 3, tinta y papel, campo y botón a lo ancho, textos en español. Edu la aprobó entera y se publicó el mismo día (`7e546cf`) | `97d522a` |
| 02/12/2026 | Arreglo en la web publicada: al pulsar la línea de correo, el hueco quedaba vacío unos segundos mientras llegaba Beehiiv y parecía que el formulario «se quitaba». Ahora sale «Cargando el formulario…» y, si tarda más de 8 s, un enlace para abrirlo en otra pestaña (mismo cambio por script en index, preview-nueva y preview-ideas) | `688a0db` |
| 02/12/2026 | Segundo arreglo del formulario («sigue quitándose»): Beehiiv **no muestra el formulario en un navegador que ya se suscribió** (guarda la cookie `bhv_<publicación>_subscribed` en eduinvest.es y avisa con el evento `beehiiv:form-suppressed`), así que se quedaba en «Cargando…». Ahora dice «Desde este navegador ya te has suscrito: revisa tu correo (también spam y promociones)» con un enlace al formulario aparte para apuntar otro correo. Comprobado en la web real a 390 px con y sin la cookie. Lo más probable: Edu ya está suscrito desde el móvil | `d885f5e` |
| 02/12/2026 | **La ronda 2 entera pasa a la web publicada** (Edu: «quiero que las apliques todas»), con `node .claude/generar-preview-nueva.js index`. **Privacidad §10 al día** con el sí de Edu: tipografía servida desde la web (ya no Google Fonts), el formulario de Beehiiv solo se carga al pulsar, y las dos cookies que su código pone en eduinvest.es después (`bhv_attribution`, 30 días, solo con utm o web de origen; `bhv_…_subscribed`, un año, al suscribirse). Fecha de la política: 2-dic-2026. Comprobado en local (1440 y 375 px) y en vivo: 0 cookies y 0 recursos externos antes de pulsar, sin scroll horizontal, formulario carga. La cookie `bhv_attribution` no es técnica (anota de dónde llega la suscripción: utm o la web de origen, p. ej. Instagram) y se pone en eduinvest.es tras pulsar para abrir el formulario. Con la LSSI (art. 22.2) podría necesitar consentimiento; ahora está informada en la privacidad, pero no hay casilla ni banner. Además el colofón del pie dice «sin rastreadores». Resuelto el 2-dic (Edu: «lo que tú recomiendes»): la web impide esa cookie (`51c202e`) | `7e546cf` |
| 02/12/2026 | **La web impide la cookie `bhv_attribution` de Beehiiv** (Edu: «lo que tú recomiendes»). Al pulsar para abrir el formulario, antes de cargar loader.js, se quitan de la dirección las etiquetas de campaña (utm_*, gclid, fbclid, msclkid, ttclid…) y `document.referrer` pasa a devolver vacío; sin eso, Beehiiv no la crea. Mismo cambio por script en index, preview-nueva y preview-ideas. Privacidad §10 lo cuenta. Comprobado: control en la web antigua con utm → cookie creada; web nueva en local (utm+fbclid y web de origen) y en vivo (utm+fbclid) → sin cookie y formulario cargado. Así el colofón «sin rastreadores» sigue siendo cierto. Contra: Edu no sabrá por Beehiiv si un suscriptor viene de Instagram (se puede preguntar en la bienvenida) | `51c202e` |
| 03/12/2026 | **3.12: una página propia por artículo, en prueba.** El del oro tiene su dirección: https://eduinvest.es/articulos/oro-activo-refugio.html, con su título, descripción, canonical y Open Graph (imagen `og.jpg`, 37 KB), su aviso educativo, el disclaimer literal del pie, «Compartir / Copiar el enlace» y un botón a `/#suscribirme` (sin copiar el formulario de Beehiiv). Estilo y funciones comunes en `articulos/articulo.css` y `articulo.js` (barra de lectura, «te quedan X min», glosario, citar, ventana de contacto); el texto del artículo es idéntico al del lector. En `preview-ideas.html`, la pestaña Artículos y los demás botones del oro (Inicio, Empieza aquí, Historial, panel) enlazan a la página. **Lleva `noindex`** hasta que Edu lo apruebe: para indexarla, su línea `robots` pasa a `index, follow` y se regenera `index.html` (pasos en la skill `nuevo-articulo`). Plantilla para los siguientes números: `.claude/skills/nuevo-articulo/plantilla-articulo.html`. Comprobado en 1440×900 y 390×844: 0 errores de consola, 0 scroll horizontal, 0 recursos externos, zonas táctiles de 48 px, reducir movimiento | `34c8c51` |
| 03/12/2026 | Web lista para pasar a `index.html`: quitado de `preview-ideas.html` el lector antiguo del oro (ya no lo abría ningún botón); nuevos `robots.txt` (permite todo y apunta al sitemap) y `sitemap.xml` (de momento solo https://eduinvest.es/; los artículos entran al quitarles el `noindex`); descripción del oro recortada a 144 caracteres. Comprobado a 1440 y 390 px sin errores ni scroll lateral | ver git |
| 03/12/2026 | **Fase 6: publicación programada.** La página de cada número se deja en `_programados/AAAA-MM-DD/articulos/<slug>.html` (no se publica: Pages ignora las carpetas con `_`). El workflow `Publicar programados` (`.github/workflows/publicar-programados.yml` + `.github/scripts/publicar-programados.sh`) la mueve a su sitio el día indicado a las 04:17 y 05:17 UTC, cambia `noindex` por `index`, la añade a `sitemap.xml`, hace push como `github-actions[bot]` y comprueba con curl que está en vivo. **Probado en vivo** con una página de prueba (publicada en `037fd48`, borrada en `acb4097`): el push con `GITHUB_TOKEN` sí reconstruye Pages. **Falta (Edu):** aceptar la PR de un solo archivo a `main` (rama `claude/publicar-programados-main`), porque GitHub solo ejecuta las horas programadas desde `main`. Cómo usarlo: skill `nuevo-articulo`, apartado 5 bis | `2f6ee9c` |
| 04/12/2026 | **3.13: contador de visitas sin cookies (GoatCounter)** con el sí de Edu al texto. `contador.js` es código propio (2 KB) que llama a `eduinvest.goatcounter.com/count` (cuenta creada por Edu). Solo cuenta en eduinvest.es, no en páginas de prueba ni si el navegador pide no rastrear (DNT/GPC); en la portada cuenta cada pestaña como `/#pestaña`; los artículos lo cargan desde `articulo.js`. Privacidad §2, §5 y §10 y colofón del pie actualizados. Propuesta y fuentes: `analitica-propuesta.md` (carpeta madre) | ver git |

## Pendiente (por prioridad)

1. **Revisión del usuario de `preview-mercury.html`.** Esperando su opinión desde el 16/11: ¿le gusta?, ¿cambia colores, textos u orden de secciones? (Se le volvió a preguntar el 20/11, sin respuesta.)
2. **Pasar el formato Mercury a `index.html`** una vez aprobado:
   - Mantener el **embed de Beehiiv** (no el formulario píldora simulado de la prueba). Opciones: poner el embed en el hero y/o en el CTA final, y ajustar su estilo desde el panel de Beehiiv.
   - Conservar el modal del artículo del oro, la sección Sobre mí, el aviso de privacidad y el disclaimer literal.
   - Quitar `noindex` (la prueba lo tiene) y decidir si se borra `preview-mercury.html` después.
3. ~~**Corregir cifras del artículo del oro**~~ **Resuelto el 20/11 (`fb3086a`).** (`index.html`, caja de datos y texto del `#modal-oro`). Se escribieron sin verificar con fuentes. Probablemente incorrectas:
   - «+68 % subida del oro en 2020» → según datos de entrenamiento, en torno a un **25 %**.
   - «−28 % caída del oro en 2022» → cerró **prácticamente plano**.
   - Verificar también: correlación −0,82 con TIPS 10Y, «más de 1.000 toneladas compradas por bancos centrales en 2023» y «~10 % de demanda industrial».
   - Verificar con una fuente antes de cambiar y avisar al usuario.
4. ~~**Páginas legales.**~~ **Resuelto el 01/12 (`0fe9ad4`).** Queda: formulario de Beehiiv que se cargue solo al pulsar (cookies, Fase 3). Los enlaces `#politica-privacidad` y `#aviso-legal` **no llevan a ningún sitio**. Para una web española que recoge emails hacen falta Política de Privacidad (RGPD) y Aviso Legal (LSSI). Crear `privacidad.html` y `aviso-legal.html` con los datos que dé el usuario (titular, email de contacto…). No inventar datos personales.
5. **Consentimiento en el formulario de Beehiiv.** El documento original pedía una casilla de privacidad obligatoria; desde el 03/09 solo hay un texto. Preguntar al usuario si añadir el consentimiento desde la configuración del formulario en Beehiiv (no seguro de lo que exige la ley exactamente).
6. **Ediciones #02 y #03** (ahora «Próximamente»). Usar la skill `nuevo-articulo`:
   - #02 «La ilusión del depósito bancario: lo que el 3 % no te cuenta» (inflación, ahorro, coste de no hacer nada).
   - #03 «Curva de tipos invertida: el indicador que casi siempre acierta» (renta fija, recesión, Fed).
7. **Pasar a `main`:** fusionar la PR #1 y cambiar GitHub Pages para que publique desde `main` (Settings → Pages). Solo cuando el usuario lo pida.
8. **Mejoras menores:**
   - Comprimir la foto (1,8 MB PNG → WebP de unos 150-250 KB) para que la web cargue más rápido.
   - Renombrar la foto sin espacios (p. ej. `edu-trading.png`) y actualizar las rutas en ambos HTML.
   - Etiquetas Open Graph (vista previa al compartir en WhatsApp/redes) y favicon.
   - El botón ✕ que cierra el artículo (`.modal-close`) mide 36 px; el mínimo táctil del documento es 48 px.

**Pendiente de 3.12 (página por artículo):** 1) que Edu la apruebe; entonces se quita el `noindex` de la página, se añade a `sitemap.xml` y se regenera `index.html`. ~~2) quitar el lector-modal del oro de preview-ideas~~ hecho el 3-dic: ya no está, ni su CSS ni su JS (barra, glosario y contacto siguen en la web). ~~3) copia web de Beehiiv~~ decidido el 3-dic: los números se envían «Email only» y la versión web vive en eduinvest.es. 4) Opcional: imagen og propia por artículo.

**Resuelto:** «trabajar en el ordenador del usuario». Desde el 20/11 el proyecto se lleva desde un chat de Claude Code en su ordenador (chat madre con subchats por tarea).

## Decisiones tomadas

- **Un único archivo HTML** con CSS y JS dentro, sin frameworks (requisito del documento original: rendimiento y facilidad de integración).
- **GitHub Pages desde la rama de trabajo** (no desde `main`) porque `main` rechaza el push (403) y el usuario quería ver la web ya. El repo se hizo público para poder usar Pages gratis.
- **Rediseños como página aparte** (`preview-*.html`) hasta que el usuario los apruebe.
- **Formulario = embed de Beehiiv** (decisión del usuario). No construir envíos propios a Beehiiv (exigiría una clave de API expuesta).
- **Inspiración de diseño:** al usuario le parecieron «muy simplistas» las webs de newsletters de la competencia (Substack) y eligió **Mercury** como referente. Se copia el formato y el estilo, nunca textos, imágenes ni código de terceros.
- En la prueba Mercury, la «foto a pantalla completa con cita» sustituye a los testimonios de Mercury: **no inventar testimonios** de clientes.
- **Chat madre** (desde el 20/11/2026): el proyecto se unifica en un chat de Claude Code en el ordenador del usuario, que abre subchats por tarea. El chat cloud deja de usarse.

Las decisiones descartadas, las preferencias de diseño, las ideas pendientes y las preguntas abiertas están en `docs/TRASPASO.md`.

## Referentes estudiados

- Competencia directa (newsletters de finanzas en español): FGA Macro / Mestral Invest, Finanza Honesta, DSInvesting, Newsletter de Dinero y Bolsa, Inversor Inteligente. Casi todas en Substack, con un diseño básico.
- Referentes de interfaz: **Mercury (elegido)**, Stripe, Linear, Ramp, Robinhood, Revolut, Koyfin, Milk Road, Morning Brew, Finimize.
- Galerías de inspiración: Lapa Ninja (fintech), Awwwards, Godly.

## Entorno

- **Ahora:** chat madre en el ordenador del usuario (Windows). Clon en `D:\Nueva carpeta\Escritorio\eduinvest\web-edu-investt`. El plan general del proyecto vive fuera del repo, en `D:\Nueva carpeta\Escritorio\eduinvest\secuencia.md`. Node.js 24 y Playwright 1.64.1 instalados; Playwright está en `..\.herramientas` (fuera del repo, para no meter `node_modules` aquí). Ver la skill `verificar-web`.
- **Antes (chat cloud, en desuso):** entorno «email» con red limitada (gestores de paquetes, webs financieras/oficiales y `mercury.com`); Chromium y Playwright venían preinstalados. Detalle en `docs/TRASPASO.md`, sección 10.
