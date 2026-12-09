# CLAUDE.md — @eduinvest · La Letra Pequeña

Memoria del proyecto para Claude. Léela entera antes de tocar nada.
Estado actual y próximos pasos: **`ESTADO.md`**. Guía del diseño estilo Mercury: **`docs/DISENO-MERCURY.md`**.
Historial, decisiones, preferencias del usuario y preguntas abiertas (traspaso del chat cloud, 20/11/2026): **`docs/TRASPASO.md`**.

## Qué es

Landing page de **@eduinvest**, un proyecto independiente de educación financiera de Edu (22 años, graduado en ADE).
El producto principal es la newsletter semanal gratuita **"La Letra Pequeña"** (cada lunes).
Tono: transparencia radical, rigor analítico, disciplina, anti-vendehumos. Estética: fintech premium (Stripe, Mercury), nunca genérica ni infantil.

## Cómo trabajar con el usuario

- **Escribe siempre en español** (castellano de España). El usuario no es programador: explica los pasos de forma sencilla, numerados y con enlaces clicables.
- Avanzamos **sección a sección**. Fotos de Edu: `edu.webp` y `edu.jpg` (la original de 1,8 MB y `preview-mercury.html` se borraron el 6-dic con el sí de Edu; están en el historial de git). Antes de un cambio grande de diseño, crea una página de prueba aparte (como `preview-ideas.html`) y no toques `index.html` hasta que el usuario la apruebe.
- Cuando termines un cambio, da siempre la URL donde verlo (ver "Publicación").
- **Rigor en los datos:** es una marca que se vende por el rigor. Toda cifra financiera de un artículo debe estar verificada con una fuente; si no puedes verificarla, márcala como "ejemplo ilustrativo" o no la pongas.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | **La web en producción**, generada desde `preview-ideas.html` (ver abajo). Un único archivo HTML + CSS + JS. |
| `preview-ideas.html` | Página de trabajo: aquí se hacen los cambios antes de que Edu los apruebe. |
| `ESTADO.md` | Estado del proyecto, decisiones y tareas pendientes. Actualízalo al terminar cada tarea. |
| `docs/DISENO-MERCURY.md` | Análisis del diseño de Mercury y cómo se tradujo a la marca. |
| `docs/TRASPASO.md` | Traspaso completo del chat cloud: historial con commits, decisiones (también las descartadas), preferencias de diseño, ideas, Beehiiv, problemas técnicos y preguntas sin contestar. |
| `.claude/skills/` | Skills del proyecto: `nuevo-articulo`, `verificar-web`, `publicar-cambios`. |

## Cómo se cambia la web (desde el 2/12/2026)

- **No se edita `index.html` a mano.** Se trabaja en `preview-ideas.html` (lleva un botón amarillo de prueba), Edu lo aprueba y se ejecuta `node .claude/generar-preview-nueva.js index`, que genera `preview-nueva.html` (copia sin indexar) e `index.html` (indexable, con canonical), quitando el panel de prueba.
- Estilo «Papel y tinta»: reglas en `.claude/skills/estilo-eduinvest`. Fuente Source Sans 3 servida desde `/fonts` (sin Google Fonts). Colores: papel #F5F4EF, hoja #FFF, tinta #1C2230, boli #1C4FA3, rotulador amarillo.
- Pestañas (desde el 9-dic-2026): Inicio (portada, Qué recibes, vídeo, papeles que vuelan, lupa, anuncios con la raya, invitación a suscribirse, puerta a Juegos, Es para ti si…, Lo que vas a leer), Artículos (lista de lunes y lista de jueves), Empieza aquí, Juegos (juego de la semana, «Encuentra la frase» y calculadora), Historial, Sobre mí, Suscribirme. «Qué recibes» ya no está en el menú. Las direcciones antiguas #hero, #newsletter y #suscripcion siguen funcionando; #calculadora y #trampa abren Juegos.
- «Contacta conmigo» y cualquier enlace mailto abren una ventana con la dirección (copiar, Gmail, Outlook, programa de correo).
- La lupa tiene sus documentos de ejemplo en `<template class="doc-lupa">` y cambia sola cada mes (desde el 9-dic-2026); para añadir uno, se copia una plantilla.
- **Números publicados:** ningún enlace a un número existe hasta que está en `articulos/publicados.json` (variable `publicados` y lista `alPublicar` en la página). Lo anota `.github/scripts/publicar-programados.sh` el lunes.
- **Marca «nuevo» del menú:** `marcarNuevo(pestaña)` la pone 3 días desde las 8:00 del día de salida (juego de la semana → «Juegos»; `fecha` de `publicados.json` → «Artículos»). Es la palabra «nuevo» con rotulador, no un punto (regla de estilo). Sin cookies ni memoria: no añadirle almacenamiento sin hablarlo con Edu.
- **«Reta a alguien»:** `retar()` usa el compartir del propio teléfono o copia el texto. No carga nada externo y no se cuenta en el contador.
- **Calculadora:** su núcleo va entre `/* CALC-NUCLEO */` y `/* /CALC-NUCLEO */`. Si se toca, hay que pasar la batería de `.claude/pruebas-calculadora/` (ver `LEEME.md`).
- Los arreglos pequeños de algo que ya está publicado se aplican **con el mismo script** a `index.html`, `preview-nueva.html` y `preview-ideas.html` (así la ronda pendiente no se pierde ni se pisa). El script generador quita el panel de prueba desde `  /* Panel con la lista de las` y cambia cualquier `<title>Prueba…`.
- Páginas aparte con el mismo estilo: `aviso-legal.html` y `privacidad.html` (hoja blanca, índice de apartados, ventana de contacto; **el texto legal no se cambia sin el sí de Edu**) y `404.html` (rutas absolutas, `noindex`).

## Reglas técnicas (del documento de especificaciones original)

- **Sin frameworks ni librerías JS pesadas.** HTML/CSS/JS vanilla, sin paso de compilación. Ningún recurso externo salvo el script de Beehiiv, que solo se carga al pulsar (sin cookies hasta entonces), y la llamada del contador de visitas `contador.js` a GoatCounter (código propio servido desde la web, sin cookies; no cuenta en páginas de prueba ni con «no rastrear»; privacidad §10 lo explica, no cambiarlo sin hablarlo con Edu).
- **Mobile-first.** Elementos táctiles de **mínimo 48 px**. Sin scroll horizontal (compruébalo).
- **HTML5 semántico**: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`. Comentarios por bloque.
- Animaciones sutiles (`transition .3s`), aparición al hacer scroll con `IntersectionObserver` (clase `.reveal` → `.visible`). Respeta `prefers-reduced-motion`.
- **No borrar ni modificar secciones existentes** salvo que el usuario lo pida.

## Contenido obligatorio (no quitar nunca)

- **Disclaimer financiero** (literal, en el footer):
  > El contenido de esta página web, así como el material distribuido a través de la newsletter 'La Letra Pequeña', tiene un carácter exclusivamente educativo, divulgativo e informativo. En ningún caso constituye asesoramiento financiero, legal, fiscal o una recomendación de inversión en activos financieros.
- **Aviso de privacidad** junto a cualquier formulario de suscripción.
- Cada artículo termina con su propio aviso educativo.

## Formulario de suscripción (Beehiiv)

El usuario conectó el formulario real en el commit `6df4e60`. Está en la pestaña `#suscribirme` y se carga al pulsar la línea de correo:
```html
<script async src="https://subscribe-forms.beehiiv.com/v3/loader.js"
        data-beehiiv-form="b6e7bdab-3931-4b77-bd06-ce20ce3ce6f4"></script>
```
No lo sustituyas por un formulario propio: enviar a Beehiiv desde un formulario a medida exige su API con una clave secreta, que no puede ir en una web estática pública. Su estilo se ajusta desde el panel de Beehiiv.

Comportamiento en la web: al pulsar la línea sale «Cargando el formulario…»; a los 8 s sin llegar, un enlace para abrirlo aparte (`https://subscribe-forms.beehiiv.com/v3/forms/b6e7bdab-3931-4b77-bd06-ce20ce3ce6f4`). Si el navegador ya se suscribió, Beehiiv no lo muestra (cookie `bhv_f5ef44a7-4c2b-44bf-b651-c1c62a3537e4_subscribed`, evento `beehiiv:form-suppressed`) y la web dice «Desde este navegador ya te has suscrito…» con ese mismo enlace. Antes de cargar loader.js, la web quita las etiquetas de campaña de la dirección y vacía `document.referrer` para que Beehiiv **no cree la cookie `bhv_attribution`** (decisión del 2-dic; privacidad §10 lo dice). Desde el 9-dic también **borra la cookie `bhv_…_subscribed`** antes de cargar, para que se pueda suscribir otro correo desde el mismo navegador (privacidad §10 lo dice); el aviso de «ya te has suscrito» queda solo como respaldo. No quitarlo sin hablarlo con Edu. Los cambios guardados en el panel de Beehiiv tardan ~10 min en verse (caché).

## Git y publicación

- Repo: `Eduinvesting/web-edu-investt` (público). Rama de trabajo: **`claude/wizardly-cannon-nz73cm`**. PR abierta: **#1** (rama → `main`). `main` solo tiene el commit inicial y **no se puede hacer push directo** (403).
- **GitHub Pages publica desde la rama `claude/wizardly-cannon-nz73cm`, carpeta raíz**, con el dominio **https://eduinvest.es**. Cada push se ve en 1-2 min en:
  - Web: https://eduinvest.es/
  - Página de trabajo: https://eduinvest.es/preview-ideas.html
- El usuario a veces sube archivos desde la web de GitHub: **haz `git pull` antes de empezar**.
- Detalle de los pasos: skill `publicar-cambios`.

## Verificación

Antes de dar algo por terminado: capturas en escritorio (1440×900) y móvil (390×844), cero errores de consola y cero scroll horizontal. Usa la skill `verificar-web` (script Playwright incluido).
