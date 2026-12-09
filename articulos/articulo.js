/* ============================================================
   @eduinvest · Página propia de cada artículo
   Común a todas las páginas de /articulos/: barra de lectura,
   «te quedan X min», glosario, citar al subrayar, copiar o
   compartir el enlace y la ventana de contacto. Sin recursos externos.
============================================================ */
(function () {
  var body = document.body, doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cuerpo = document.querySelector('.article-body');
  var urlCanonica = (document.querySelector('link[rel="canonical"]') || {}).href || location.href;
  var anio = document.getElementById('year'); if (anio) anio.textContent = new Date().getFullYear();
  function copiarTexto(texto, ok, mal) {
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(texto).then(ok, function () { aMano(texto, ok, mal); }); return; }
    aMano(texto, ok, mal);
  }
  function aMano(texto, ok, mal) {
    var t = document.createElement('textarea'); t.value = texto; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; body.appendChild(t); t.select();
    try { if (document.execCommand('copy')) ok(); else throw 0; } catch (x) { mal(); }
    t.remove();
  }

  /* Barra de lectura y «te quedan X min» */
  var barra = document.getElementById('progreso'), q = document.getElementById('quedan');
  var mm = (document.querySelector('.articulo .num') || {}).textContent || '', dicho = mm.match(/(\d+)\s*min/);
  var total = dicho ? +dicho[1] : (cuerpo ? Math.max(1, Math.round(cuerpo.textContent.trim().split(/\s+/).length / 220)) : 1);
  function alScroll() {
    var fin = cuerpo ? cuerpo.getBoundingClientRect().bottom + window.scrollY - window.innerHeight : doc.scrollHeight - window.innerHeight;
    var p = fin > 0 ? Math.min(1, Math.max(0, window.scrollY / fin)) : 1;
    if (barra) barra.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (q) {
      var m = Math.ceil(total * (1 - p));
      q.textContent = p > .97 ? 'Has llegado al final. Gracias por leer.' : (m <= 1 ? 'Te queda menos de 1 min' : 'Te quedan ' + m + ' min');
      q.classList.toggle('ver', window.scrollY > 120 && p < 1);
    }
  }
  window.addEventListener('scroll', alScroll, { passive: true }); window.addEventListener('resize', alScroll); alScroll();

  /* Glosario: palabras subrayadas con su definición (las mismas de la web) */
  (function () {
    if (!cuerpo) return;
    var G = {
      'activo': 'Cualquier cosa en la que se puede invertir y que tiene un valor: acciones, bonos, oro o una vivienda.',
      'bono': 'Un préstamo que haces a un Estado o a una empresa: te paga intereses y te devuelve el dinero en una fecha fijada.',
      'letras del tesoro': 'Deuda del Estado español a corto plazo: de 3 a 12 meses. Pagas algo menos de 1.000 € por cada letra y recibes 1.000 € al vencimiento.',
      'poder adquisitivo': 'Lo que puedes comprar con tu dinero. Si los precios suben más que tus ahorros, tienes el mismo dinero pero compras menos.',
      'subasta': 'La forma en que el Tesoro vende su deuda: los inversores pujan, y de las pujas aceptadas sale el tipo de interés medio.',
      'dato adelantado': 'La primera estimación de la inflación del mes, que el INE publica a final de mes. El dato definitivo sale unas dos semanas después y puede cambiar algo.',
      'bancos centrales': 'Las instituciones públicas que gestionan la moneda de un país o de una zona, fijan los tipos de interés oficiales y guardan las reservas, entre ellas oro. En la zona euro es el BCE.',
      'en neto': 'Compras menos ventas. Si un banco central compra 10 toneladas y vende 3, su compra neta es de 7.',
      'onza': 'La onza troy, la medida habitual de los metales preciosos: 31,1 gramos.',
      'reserva de valor': 'Algo que conserva su capacidad de compra con el paso del tiempo y permite guardar riqueza para más adelante.',
      'tipos de interés reales': 'El tipo de interés menos la inflación esperada. Si un bono paga un 4 % y se espera un 3 % de inflación, el tipo real ronda el 1 %.',
      'coste de oportunidad': 'Lo que dejas de ganar por elegir una opción en vez de la siguiente mejor. Tener dinero parado cuesta lo que habría rendido en otra parte.',
      'inflación': 'La subida general de los precios. Con un 3 % de inflación, 100 € de hoy compran dentro de un año lo que hoy cuesta unos 97 €.',
      'renta variable': 'Inversión en acciones: su valor sube y baja con lo que les pasa a las empresas, y no hay un rendimiento pactado de antemano.',
      'bono del tesoro': 'Deuda que emite el Estado: le prestas dinero y te lo devuelve en una fecha fijada, con intereses.',
      'correlación': 'Mide si dos cosas suelen moverse juntas. Va de −1 (siempre al revés) a +1 (siempre a la vez); cerca de 0, no hay una relación clara.',
      'divisas fiduciarias': 'Dinero que vale porque un Estado lo declara de curso legal, no porque lo respalde el oro u otro bien. El euro y el dólar lo son.',
      'deuda pública': 'Lo que debe el Estado. Se financia emitiendo bonos y letras que compran inversores, bancos y otros países.',
      'índice': 'Una lista de empresas o de bonos que sirve de referencia, como el IBEX 35 o el S&P 500. Su valor resume cómo se mueven todos juntos.',
      'depósito': 'Dinero que dejas en un banco durante un plazo a cambio de un interés pactado. En España, el Fondo de Garantía de Depósitos cubre hasta 100.000 € por titular y entidad.',
      'fondo': 'Un fondo de inversión junta el dinero de muchas personas y una gestora lo invierte según las reglas de su folleto. Tú tienes participaciones.',
      'comisión de gestión': 'Lo que cobra la gestora cada año por gestionar el fondo, en % del dinero invertido. No llega una factura: se descuenta del valor del fondo.',
      'interés compuesto': 'Ganar intereses sobre los intereses que ya has ganado. Con los años la diferencia se hace grande, y también funciona para las comisiones.',
      'comisión de reembolso': 'Lo que se cobra al sacar dinero de un fondo. Suele aplicarse solo si sales antes de un plazo, y figura en el folleto y en el documento de datos fundamentales.',
      'tae': 'Tasa anual equivalente: lo que de verdad rinde o cuesta algo en un año, contando intereses, comisiones y cada cuánto se pagan. Sirve para comparar productos.',
      'a la par': 'Al 100 % de su valor nominal: por un bono de 1.000 €, te devuelven 1.000 €, ni más ni menos.',
      'fondo de garantía de depósitos': 'El fondo que devuelve hasta 100.000 € por titular y entidad si un banco no puede devolver los depósitos. No cubre lo que pierdan de valor los fondos de inversión ni los bonos.',
      'valor liquidativo': 'El precio de cada participación de un fondo. Se calcula cada día dividiendo el patrimonio del fondo entre el número de participaciones.'
    };
    var terminos = Object.keys(G).sort(function (a, b) { return b.length - a.length; });
    var letra = /[a-záéíóúñü]/i;
    /* Palabras que también se usan con otro sentido («explicado a fondo», «en el fondo», «comisión de depósito»): ahí no se subrayan.
       Si la primera aparición no vale, se sigue buscando la siguiente (arreglo del repaso del 8-dic; igual que en la portada). */
    var otroSentido = {
      'fondo': /(?:^|[^a-záéíóúñü])(?:a|al|en el|sin|doble|toca|tocar|tocó|tocado|tocando|mar de|música de|ruido de|telón de|cuestión de|problema de|razón de)\s$/i,
      'depósito': /comisi(?:ón|ones) de\s$/i
    };
    function envolver(zona, t) {
      var w = document.createTreeWalker(zona, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentElement.closest('a, button, h1, h2, h3, .termino, .nota-margen, .databox-value, .article-databox-label, .article-analogy-label') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
      var n;
      while ((n = w.nextNode())) {
        var bajo = n.data.toLowerCase(), i = -1;
        while ((i = bajo.indexOf(t, i + 1)) >= 0) {
          if (letra.test(bajo.charAt(i - 1)) || letra.test(bajo.charAt(i + t.length))) continue;
          if (otroSentido[t] && otroSentido[t].test(bajo.slice(Math.max(0, i - 24), i))) continue;
          var r = n.splitText(i); r.splitText(t.length);
          var b = document.createElement('button'); b.type = 'button'; b.className = 'termino'; b.dataset.t = t; b.setAttribute('aria-expanded', 'false'); b.textContent = r.data;
          r.parentNode.replaceChild(b, r); return;
        }
      }
    }
    terminos.forEach(function (t) { envolver(cuerpo, t); });

    var glosa = document.getElementById('glosa'), activo = null, fijo = false; if (!glosa) return;
    function colocarG() {
      var r = activo.getBoundingClientRect(), w = glosa.offsetWidth, h = glosa.offsetHeight;
      var x = Math.min(Math.max(12, r.left), window.innerWidth - w - 12), y = r.bottom + 8;
      if (y + h > window.innerHeight - 12) y = Math.max(12, r.top - h - 8);
      glosa.style.left = x + 'px'; glosa.style.top = y + 'px';
    }
    function abrirG(b) {
      if (activo && activo !== b) { activo.setAttribute('aria-expanded', 'false'); activo.removeAttribute('aria-describedby'); }
      activo = b; var t = b.dataset.t;
      glosa.querySelector('b').textContent = t === 'tae' ? 'TAE' : t === 'letras del tesoro' ? 'Letras del Tesoro' : t.charAt(0).toUpperCase() + t.slice(1);
      glosa.querySelector('span').textContent = G[t];
      glosa.hidden = false; b.setAttribute('aria-expanded', 'true'); b.setAttribute('aria-describedby', 'glosa'); colocarG();
    }
    function cerrarG() { if (!activo) return; activo.setAttribute('aria-expanded', 'false'); activo.removeAttribute('aria-describedby'); activo = null; fijo = false; glosa.hidden = true; }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.termino');
      if (b) { if (activo === b && fijo) cerrarG(); else { abrirG(b); fijo = true; } return; }
      if (!e.target.closest('#glosa')) cerrarG();
    });
    if (window.matchMedia('(hover: hover)').matches) {
      document.addEventListener('mouseover', function (e) { var b = e.target.closest && e.target.closest('.termino'); if (b && !fijo) abrirG(b); });
      document.addEventListener('mouseout', function (e) { var b = e.target.closest && e.target.closest('.termino'); if (b && b === activo && !fijo) cerrarG(); });
    }
    document.addEventListener('focusin', function (e) { if (e.target.classList && e.target.classList.contains('termino')) abrirG(e.target); });
    document.addEventListener('focusout', function (e) { if (e.target === activo && !fijo) cerrarG(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && activo) { cerrarG(); e.stopPropagation(); } }, true);
    window.addEventListener('scroll', cerrarG, { passive: true });
  })();

  /* Subraya una frase del artículo y cópiala como cita, con el enlace */
  (function () {
    var bot = document.getElementById('citar'); if (!bot || !cuerpo) return;
    var texto = '';
    function mirar() {
      var sel = window.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) { bot.hidden = true; return; }
      var r = sel.getRangeAt(0); if (!cuerpo.contains(r.commonAncestorContainer)) { bot.hidden = true; return; }
      texto = sel.toString().replace(/\s+/g, ' ').trim(); if (texto.length < 15 || texto.length > 600) { bot.hidden = true; return; }
      var c = r.getBoundingClientRect();
      bot.style.left = Math.min(window.innerWidth - 90, Math.max(90, c.left + c.width / 2)) + 'px';
      var dedo = window.matchMedia('(pointer: coarse)').matches; bot.classList.toggle('abajo', dedo);
      bot.style.top = (dedo ? Math.min(window.innerHeight - 70, c.bottom + 14) : Math.max(64, c.top - 10)) + 'px';
      bot.textContent = 'Copiar la cita'; bot.hidden = false;
    }
    document.addEventListener('selectionchange', function () { clearTimeout(mirar.t); mirar.t = setTimeout(mirar, 180); });
    window.addEventListener('scroll', function () { bot.hidden = true; }, { passive: true });
    bot.addEventListener('mousedown', function (e) { e.preventDefault(); });
    bot.addEventListener('click', function () {
      var cita = '«' + texto + '» — Edu González, La Letra Pequeña. ' + urlCanonica;
      copiarTexto(cita, function () { bot.textContent = 'Cita copiada'; setTimeout(function () { bot.hidden = true; }, 1400); }, function () { bot.textContent = 'Copia con Ctrl+C'; });
    });
  })();

  /* Compartir: el menú del móvil si existe; si no, copiar el enlace */
  (function () {
    var comp = document.getElementById('compartir'), copiar = document.getElementById('copiar-enlace'), aviso = document.getElementById('enlace-copiado');
    if (comp && navigator.share) {
      comp.hidden = false;
      comp.addEventListener('click', function () { navigator.share({ title: document.title, url: urlCanonica }).catch(function () {}); });
    }
    if (copiar) copiar.addEventListener('click', function () {
      copiarTexto(urlCanonica, function () { aviso.textContent = 'Enlace copiado. Pégalo donde quieras.'; }, function () { aviso.textContent = 'Mantén pulsada la barra de direcciones para copiar el enlace.'; });
    });
  })();

  /* «Contacta conmigo» y cualquier mailto: abren la ventana con la dirección */
  (function () {
    var caja = document.getElementById('contacto'); if (!caja) return;
    var copiar = document.getElementById('copiar-correo'), aviso = document.getElementById('copiado'), dir = 'consultas@eduinvest.es', origen = null;
    function abrirC(a) { origen = a; caja.hidden = false; body.classList.add('sin-scroll'); aviso.textContent = ''; copiar.focus(); }
    function cerrarC() { if (caja.hidden) return; caja.hidden = true; body.classList.remove('sin-scroll'); if (origen) origen.focus(); }
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="mailto:"]'); if (!a) return;
      if (caja.contains(a)) { setTimeout(cerrarC, 0); return; }
      e.preventDefault(); abrirC(a);
    });
    caja.addEventListener('click', function (e) { if (e.target === caja) cerrarC(); else if (e.target.closest('.opciones-contacto a')) setTimeout(cerrarC, 0); });
    document.getElementById('cerrar-contacto').addEventListener('click', cerrarC);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarC(); });
    copiar.addEventListener('click', function () {
      copiarTexto(dir, function () { aviso.textContent = 'Copiado. Pégalo en el «Para» de tu correo.'; }, function () { aviso.textContent = 'Mantén pulsada la dirección para copiarla.'; });
    });
  })();

  if (reduce) doc.style.scrollBehavior = 'auto';
})();

/* Contador de visitas sin cookies (GoatCounter): ver /contador.js y privacidad §10 */
(function () { var c = document.createElement('script'); c.src = '/contador.js'; c.defer = true; document.body.appendChild(c); })();
