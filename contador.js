/* ============================================================
   @eduinvest · Contador de visitas (GoatCounter, sin cookies)
   Código propio, servido desde esta web: no carga nada de fuera.
   Solo envía a GoatCounter la página, la web de origen, el título
   y el ancho de pantalla. No guarda nada en el navegador.
   No cuenta: fuera de eduinvest.es, en las páginas de prueba,
   si el navegador pide «no rastrear» (Do Not Track o Global
   Privacy Control), en marcos ni en navegadores automáticos.
   Páginas normales: cuenta sola al cargar.
   Portada (data-manual): cuenta cada pestaña con contar('/#pestaña').
   Eventos: contarEvento('pulsa-suscribirme') y contarEvento('abre-formulario').
   Explicado en privacidad.html §10.
============================================================ */
(function () {
  var DESTINO = 'https://eduinvest.goatcounter.com/count';
  var n = navigator, w = window, d = document;
  var noRastrear = n.globalPrivacyControl === true || n.doNotTrack === '1' || w.doNotTrack === '1' || n.msDoNotTrack === '1';
  var permitido = location.hostname === 'eduinvest.es' && !/\/(preview|muestras)/.test(location.pathname) &&
    !noRastrear && !n.webdriver && w.top === w.self;
  var primera = true;
  function enviar(p) {
    var datos = { p: p, t: d.title, s: String(screen.width || ''), rnd: Math.random().toString(36).slice(2, 7) };
    if (primera) { datos.r = d.referrer; primera = false; }
    var q = [];
    for (var k in datos) if (datos[k]) q.push(k + '=' + encodeURIComponent(datos[k]));
    var url = DESTINO + '?' + q.join('&');
    try { if (n.sendBeacon && n.sendBeacon(url)) return; } catch (e) {}
    var img = new Image(1, 1); img.src = url;
  }
  function cuandoVisible(fn) {
    if (d.visibilityState !== 'prerender' && d.visibilityState !== 'hidden') return fn();
    d.addEventListener('visibilitychange', function una() {
      if (d.visibilityState === 'visible') { d.removeEventListener('visibilitychange', una); fn(); }
    });
  }
  w.contar = function (p) { if (permitido) cuandoVisible(function () { enviar(p); }); };
  /* Eventos (B6, 6-dic): cuántas veces se pulsa «Suscribirme» y se abre el formulario. Anónimo, sin cookies. */
  w.contarEvento = function (nombre) {
    if (!permitido) return;
    var url = DESTINO + '?p=' + encodeURIComponent(nombre) + '&t=' + encodeURIComponent(nombre) + '&e=true&rnd=' + Math.random().toString(36).slice(2, 7);
    try { if (n.sendBeacon && n.sendBeacon(url)) return; } catch (e) {}
    var img = new Image(1, 1); img.src = url;
  };
  var cola = w.contarCola || []; w.contarCola = null;
  var yo = d.currentScript;
  if (yo && yo.hasAttribute('data-manual')) cola.forEach(w.contar);
  else w.contar(location.pathname);
})();
