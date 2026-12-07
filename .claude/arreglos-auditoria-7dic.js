// Aplica los arreglos de la auditoría (7-dic-2026) a un HTML de la portada.
// Uso: node .claude/arreglos-auditoria-7dic.js archivo.html   (idempotente: si ya está, lo dice)
const fs = require('fs');
const f = process.argv[2];
let h = fs.readFileSync(f, 'utf8');
const cambios = [];
function cambia(nombre, de, a) {
  if (h.includes(a)) { cambios.push(nombre + ': ya estaba'); return; }
  const n = h.split(de).length - 1;
  if (n !== 1) throw new Error(nombre + ': encontrado ' + n + ' veces en ' + f);
  h = h.replace(de, a); cambios.push(nombre + ': OK');
}

/* DEV-006 · contraste: gris2 pasa de 4,39 a 5,25 sobre el papel */
cambia('contraste', '--gris2: #6B7280;', '--gris2: #5F6673;');

/* DEV-007 · región principal <main> */
cambia('main-abre', '</header>\n\n<!-- ============ Portada ============ -->', '</header>\n\n<main id="contenido">\n<!-- ============ Portada ============ -->');
cambia('main-cierra', '</section>\n\n<footer id="pie">', '</section>\n</main>\n\n<footer id="pie">');

/* DEV-002 · calculadora: avisos junto a cada campo */
cambia('calc-css', '    .calc .nota { font-size: .95rem; color: var(--gris2); margin-top: 18px; }',
  '    .calc .nota { font-size: .95rem; color: var(--gris2); margin-top: 18px; }\n' +
  '    /* Auditoría DEV-002 (7-dic): si un dato está fuera de rango, se avisa y la cuenta se pausa (no se calcula en silencio con otro número) */\n' +
  '    .calc .c-aviso { margin: 6px 0 0; font-size: .95rem; font-weight: 600; color: #B42318; }\n' +
  '    .calc input[aria-invalid="true"] { border-color: #B42318; box-shadow: 0 0 0 1px #B42318; }\n' +
  '    .calc .salida .grande, .calc .salida .claves, .calc .salida .dibujo { transition: opacity .3s; }\n' +
  '    .calc .salida.en-pausa .grande, .calc .salida.en-pausa .claves, .calc .salida.en-pausa .dibujo { opacity: .25; }');
for (const [id, extra] of [['c-dinero', 'min="0" step="1000" value="10000" />'], ['c-rent', 'min="-10" max="20" step="0.5" value="5" />'], ['c-comi', 'min="0" max="5" step="0.1" value="1" />']]) {
  cambia('calc-aviso-' + id, `<input id="${id}" type="number" inputmode="decimal" ${extra}</div>`,
    `<input id="${id}" type="number" inputmode="decimal" ${extra}<p class="c-aviso" id="${id}-aviso" aria-live="polite" hidden></p></div>`);
}
cambia('calc-js-revisar',
  "    function el(id) { return document.getElementById(id); }\n",
  "    function el(id) { return document.getElementById(id); }\n" +
  "    /* Auditoría DEV-002 (7-dic): antes, un 30 % se calculaba al 20 % sin decirlo. Ahora cada campo avisa y la cuenta espera al dato bueno. */\n" +
  "    var miles = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 1, useGrouping: 'always' });\n" +
  "    var rangos = [['c-dinero', 0, 100000000, ' €'], ['c-rent', -10, 20, ' %'], ['c-comi', 0, 5, ' %']];\n" +
  "    function revisar() {\n" +
  "      var bien = true;\n" +
  "      rangos.forEach(function (r) {\n" +
  "        var campo = el(r[0]), aviso = el(r[0] + '-aviso'), txt = String(campo.value).trim().replace(',', '.'), v = parseFloat(txt), m = '';\n" +
  "        if (txt === '' || isNaN(v)) m = 'Escribe una cifra.';\n" +
  "        else if (v < r[1]) m = 'El mínimo es ' + miles.format(r[1]) + r[3] + '.';\n" +
  "        else if (v > r[2]) m = 'El máximo es ' + miles.format(r[2]) + r[3] + '.';\n" +
  "        aviso.textContent = m; aviso.hidden = !m;\n" +
  "        if (m) { campo.setAttribute('aria-invalid', 'true'); campo.setAttribute('aria-describedby', aviso.id); bien = false; }\n" +
  "        else { campo.removeAttribute('aria-invalid'); campo.removeAttribute('aria-describedby'); }\n" +
  "      });\n" +
  "      document.querySelector('.calc .salida').classList.toggle('en-pausa', !bien);\n" +
  "      if (!bien) el('c-texto').textContent = 'Corrige el dato marcado en rojo para ver la cuenta.';\n" +
  "      return bien;\n" +
  "    }\n");
cambia('calc-js-usar', "    function calcular() {\n      var obj =", "    function calcular() {\n      if (!revisar()) return;\n      var obj =");

/* DEV-005 · formulario: sin hueco de 2000 px ni bucle de medidas; enlace aparte siempre visible */
cambia('form-css', "    .form-espera.ya-suscrito {",
  "    /* Auditoría DEV-005 (7-dic): la caja del formulario solo toma alturas reales (ver el script) */\n" +
  "    .beehiiv-embed-wrapper { overflow: hidden; transition: height .2s ease; }\n" +
  "    .form-aparte { margin: 10px 0 0; font-size: .95rem; color: var(--gris); }\n" +
  "    .form-aparte a { font-weight: 600; }\n" +
  "    .form-espera.ya-suscrito {");
cambia('form-js',
  "    cargar.replaceWith(espera); espera.after(hueco); caja.querySelector('p').textContent = 'Escribe tu correo y pulsa Suscribirme. Recibirás un mensaje para confirmar la suscripción.';\n" +
  "    var t0 = Date.now(), avisado = false, yaSuscrito = false;\n",
  "    /* Auditoría DEV-005 (7-dic): cada vez que Beehiiv mide su formulario, estira el recuadro a 2000 px y luego lo encoge.\n" +
  "       Eso dejaba un hueco enorme y, en ordenador, el cambio de tamaño de la página le hacía volver a medir (parpadeo).\n" +
  "       La caja se queda con la última altura real (menos de 1200 px, que cubre el CAPTCHA) mientras Beehiiv mide. */\n" +
  "    var listo = false;\n" +
  "    function fijar() {\n" +
  "      var fr = hueco.querySelector('iframe'); if (!fr || !fr.parentElement || fr.parentElement.style.height === '0px') return;\n" +
  "      var alto = parseFloat(fr.style.height) || fr.offsetHeight;\n" +
  "      if (alto > 20 && alto < 1200 && hueco.style.height !== alto + 'px') hueco.style.height = alto + 'px';\n" +
  "      if (alto > 20 && alto < 1200 && !listo) { listo = true; espera.remove(); }\n" +
  "    }\n" +
  "    hueco.style.height = '0px';\n" +
  "    new MutationObserver(fijar).observe(hueco, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] });\n" +
  "    var aparte = document.createElement('p'); aparte.className = 'form-aparte';\n" +
  "    aparte.innerHTML = '¿No te deja suscribirte? <a href=\"https://subscribe-forms.beehiiv.com/v3/forms/b6e7bdab-3931-4b77-bd06-ce20ce3ce6f4\" target=\"_blank\" rel=\"noopener\">Ábrelo en una página aparte</a>.';\n" +
  "    cargar.replaceWith(espera); espera.after(hueco); hueco.after(aparte); caja.querySelector('p').textContent = 'Escribe tu correo y pulsa Suscribirme. Recibirás un mensaje para confirmar la suscripción.';\n" +
  "    aparte.querySelector('a').addEventListener('click', function () { if (window.contarEvento) window.contarEvento('abre-formulario-aparte'); });\n" +
  "    var t0 = Date.now(), avisado = false, yaSuscrito = false;\n");
cambia('form-mirar', "      if (hueco.getBoundingClientRect().height > 20) { espera.remove(); return; }", "      if (listo) return;");
cambia('form-suprimido', "      yaSuscrito = true; espera.classList.add('ya-suscrito');", "      yaSuscrito = true; aparte.remove(); espera.classList.add('ya-suscrito');");

fs.writeFileSync(f, h);
console.log(f + '\n  ' + cambios.join('\n  '));
