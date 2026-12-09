
var ft = 0; window.requestAnimationFrame = function (f) { return setTimeout(function () { ft += 500; f(ft); }, 0); };
function el(id) { return document.getElementById(id); }
function pon(id, v) { var c = el(id); c.value = v; c.dispatchEvent(new Event('input', { bubbles: true })); }
function espera(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function lim(t) { return t.replace(/\u00a0/g, ' '); }
var fallos = [], hechos = 0;
function igual(que, a, b) { hechos++; if (a !== b) fallos.push(que + ': «' + a + '» ≠ «' + b + '»'); }
var casos = [{"e":["10000","20","5","1"],"sin":"26.533 €","con":"21.702 €","dif":"4.831 €","gs":"+16.533 €","gc":"+11.702 €","eco":"10.000 €"},{"e":["1","1","5","1"],"sin":"1,05 €","con":"1,04 €","dif":"0,01 €","gs":"+0,05 €","gc":"+0,04 €","eco":"1 €"},{"e":["10.000","20","-5","1"],"sin":"3.585 €","con":"2.932 €","dif":"653 €","gs":"−6.415 €","gc":"−7.068 €","eco":"10.000 €"},{"e":["100000000","100","20","5"],"sin":"8.281,8 billones de €","con":"49,03 billones de €","dif":"8.232,77 billones de €","gs":"+8.281,8 billones de €","gc":"+49,03 billones de €","eco":"100.000.000 €"},{"e":["1000","10","0","0"],"sin":"1.000 €","con":"1.000 €","dif":"0 €","gs":"0 €","gc":"0 €","eco":"1.000 €"},{"e":["10000","20","5","0"],"sin":"26.533 €","con":"26.533 €","dif":"0 €","gs":"+16.533 €","gc":"+16.533 €","eco":"10.000 €"},{"e":["10000","30","1","3"],"sin":"13.478 €","con":"5.405 €","dif":"8.073 €","gs":"+3.478 €","gc":"−4.595 €","eco":"10.000 €"},{"e":["500","20","5","1"],"sin":"1.327 €","con":"1.085 €","dif":"242 €","gs":"+827 €","gc":"+585 €","eco":"500 €"},{"e":["1","100","-10","5"],"sin":"0,00 €","con":"0,00 €","dif":"0,00 €","gs":"−1,00 €","gc":"−1,00 €","eco":"1 €"},{"e":["1.234,56","7","3.3","0.75"],"sin":"1.550 €","con":"1.470 €","dif":"80 €","gs":"+315 €","gc":"+235 €","eco":"1.234,56 €"},{"e":["25000","99","20","0.05"],"sin":"1,73 billones de €","con":"1,64 billones de €","dif":"0,09 billones de €","gs":"+1,73 billones de €","gc":"+1,64 billones de €","eco":"25.000 €"},{"e":["10000","20","-5","0"],"sin":"3.585 €","con":"3.585 €","dif":"0 €","gs":"−6.415 €","gc":"−6.415 €","eco":"10.000 €"}];
for (var i = 0; i < casos.length; i++) {
  var k = casos[i];
  pon('c-dinero', k.e[0]); pon('c-anos', k.e[1]); pon('c-rent', k.e[2]); pon('c-comi', k.e[3]);
  await espera(60);
  var id = k.e.join(' | ');
  igual(id + ' sin', lim(el('c-sin').textContent), lim(k.sin)); igual(id + ' con', lim(el('c-con').textContent), lim(k.con)); igual(id + ' dif', lim(el('c-dif').textContent), lim(k.dif));
  igual(id + ' ganaSin', lim(el('c-sin-saldo').textContent), lim(k.gs)); igual(id + ' ganaCon', lim(el('c-con-saldo').textContent), lim(k.gc));
  igual(id + ' grande', lim(el('c-grande').textContent), 'La comisión se lleva ' + lim(k.dif) + '.');
  igual(id + ' clase sin', el('c-sin-saldo').className, k.gs.charAt(0) === '−' ? 'pierde' : k.gs.charAt(0) === '+' ? 'gana' : '');
  igual(id + ' clase con', el('c-con-saldo').className, k.gc.charAt(0) === '−' ? 'pierde' : k.gc.charAt(0) === '+' ? 'gana' : '');
  igual(id + ' eco', lim(el('c-texto').textContent).indexOf('Pones ' + lim(k.eco) + ' durante ' + k.e[1] + (k.e[1] === '1' ? ' año. ' : ' años. ')) === 0, true);
  igual(id + ' barra', el('c-anos-barra').value, k.e[1]);
  igual(id + ' eje', el('c-anos-eje').textContent, k.e[1] + (k.e[1] === '1' ? ' año' : ' años'));
  igual(id + ' sin pausa', document.querySelector('.calc .salida').classList.contains('en-pausa'), false);
  igual(id + ' dibujo', /^M0\.0 /.test(el('c-linea-sin').getAttribute('d')) && !/NaN|Infinity/.test(el('c-linea-sin').getAttribute('d') + el('c-linea-con').getAttribute('d') + el('c-hueco').getAttribute('d')), true);
}
var textos = {};
pon('c-dinero', '10000'); pon('c-anos', '20'); pon('c-rent', '5'); pon('c-comi', '1'); await espera(40); textos.normal = el('c-texto').textContent;
pon('c-comi', '0'); await espera(40); textos.sinComision = el('c-texto').textContent;
pon('c-rent', '-5'); await espera(40); textos.negativaSinComision = el('c-texto').textContent;
pon('c-comi', '1'); await espera(40); textos.negativa = el('c-texto').textContent;
pon('c-rent', '1'); pon('c-comi', '3'); pon('c-anos', '30'); await espera(40); textos.menosDeLoPuesto = el('c-texto').textContent;
pon('c-rent', '5'); pon('c-comi', '0.001'); pon('c-anos', '1'); await espera(40); textos.comisionMinima = el('c-texto').textContent;
pon('c-comi', '1.25'); pon('c-anos', '20'); await espera(40); textos.comision125 = el('c-texto').textContent;
// avisos
var avisos = [['c-dinero', '', 'Escribe una cifra, por ejemplo 10.000.'], ['c-dinero', 'abc', 'Escribe una cifra, por ejemplo 10.000.'], ['c-dinero', '0', 'El mínimo es 1 €.'], ['c-dinero', '0,99', 'El mínimo es 1 €.'], ['c-dinero', '100.000.001', 'El máximo es 100.000.000 €.'], ['c-dinero', '-5', 'El mínimo es 1 €.'],
  ['c-anos', '', 'Escribe un número de años.'], ['c-anos', '0', 'El mínimo es 1 año.'], ['c-anos', '101', 'El máximo es 100 años.'], ['c-anos', '1.5', 'Escribe un número entero de años.'],
  ['c-rent', '', 'Escribe una cifra.'], ['c-rent', '-10.01', 'El mínimo es −10 %.'], ['c-rent', '20.5', 'El máximo es 20 %.'],
  ['c-comi', '', 'Escribe una cifra.'], ['c-comi', '-1', 'El mínimo es 0 %.'], ['c-comi', '5.01', 'El máximo es 5 %.']];
var buenos = { 'c-dinero': '10000', 'c-anos': '20', 'c-rent': '5', 'c-comi': '1' };
for (var j = 0; j < avisos.length; j++) {
  var a = avisos[j]; Object.keys(buenos).forEach(function (c) { pon(c, buenos[c]); }); await espera(30);
  var antes = el('c-sin').textContent;
  pon(a[0], a[1]); await espera(30);
  var av = el(a[0] + '-aviso');
  igual('aviso ' + a[0] + ' «' + a[1] + '»', av.hidden ? '(oculto)' : av.textContent, a[2]);
  igual('pausa ' + a[0] + ' «' + a[1] + '»', document.querySelector('.calc .salida').classList.contains('en-pausa'), true);
  igual('invalid ' + a[0] + ' «' + a[1] + '»', el(a[0]).getAttribute('aria-invalid'), 'true');
  igual('texto pausa ' + a[0] + ' «' + a[1] + '»', el('c-texto').textContent, 'Corrige el dato marcado en rojo para ver la cuenta.');
  igual('cifra quieta ' + a[0] + ' «' + a[1] + '»', el('c-sin').textContent, antes);
}
// se recupera al corregir, y la barra y la casilla de los años van juntas
Object.keys(buenos).forEach(function (c) { pon(c, buenos[c]); }); await espera(40);
igual('se recupera', document.querySelector('.calc .salida').classList.contains('en-pausa'), false);
igual('sin avisos', [].filter.call(document.querySelectorAll('.calc .c-aviso'), function (p) { return !p.hidden; }).length, 0);
pon('c-anos-barra', '73'); await espera(40); igual('barra → casilla', el('c-anos').value, '73'); igual('barra → eje', el('c-anos-eje').textContent, '73 años');
pon('c-anos', '37'); await espera(40); igual('casilla → barra', el('c-anos-barra').value, '37');
pon('c-anos', '150'); await espera(40); pon('c-anos-barra', '100'); await espera(40); igual('la barra arregla un año malo', el('c-anos').value + '/' + el('c-anos-aviso').hidden, '100/true');
Object.keys(buenos).forEach(function (c) { pon(c, buenos[c]); }); await espera(40);
return JSON.stringify({ comprobaciones: hechos, fallos: fallos, textos: textos });
