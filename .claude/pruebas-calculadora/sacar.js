// Saca el núcleo de la calculadora de la página y lo ejecuta con muchas combinaciones.
// Uso: node sacar.js preview-ideas.html salida.json
const fs = require('fs');
const html = fs.readFileSync(process.argv[2], 'utf8');
const a = html.indexOf('/* CALC-NUCLEO */'), b = html.indexOf('/* /CALC-NUCLEO */');
if (a < 0 || b < 0) throw new Error('No encuentro el núcleo de la calculadora');
const CALC = new Function(html.slice(a, b) + '\nreturn CALC;')();

// 1) Lectura de casillas: [texto, mínimo, máximo, ¿entero?, ¿puntos de millar?]
const D = [1, 100000000, false, true], A = [1, 100, true, false], R = [-10, 20, false, false], C = [0, 5, false, false];
const textos = [];
['', ' ', 'abc', '10000', '10.000', '10.000,50', '1.000.000', '100.000.000', '100.000.001', '100000000', '100000000,01', '1', '0', '0,99', '0.99', '1,00', '1.5', '1,5', '1.50', '1.500', '1.5000',
 '12.34', '12,34', '1e3', '1E3', '1e9', '-5', '−5', '+5', '5 €', ' 2 500 ', '2 500', '10,000', '1,000,000', '1..5', '1,5,5', '.5', ',5', '5.', '5,', '0x10', 'Infinity', 'NaN', '1e400', '--5', '5-', '٣', '１０',
 '999', '999,99', '0,5', '0,999999'].forEach(t => textos.push([t, ...D]));
['', '0', '1', '1,0', '1.0', '1,5', '20', '20.5', '100', '100,0', '101', '-1', '99,9', 'veinte', '1e2', '1e3', '  40 '].forEach(t => textos.push([t, ...A]));
['', '-10', '-10,01', '-10.1', '−10', '-9,99', '0', '-0', '5', '5,5', '5.25', '20', '20,01', '20.001', '21', '30', 'x', '+7', '1e1', '.5', '-.5'].forEach(t => textos.push([t, ...R]));
['', '0', '-0,01', '-1', '0,001', '0.05', '1', '1,25', '5', '5,01', '5.001', '6', '10', 'x', '1e0', '.1'].forEach(t => textos.push([t, ...C]));
const lecturas = textos.map(x => ({ entrada: x, salida: CALC.leer(...x) }));

// 2) La cuenta: rejilla completa y combinaciones al azar (con semilla fija, para que se pueda repetir)
const Ps = ['1', '1.5', '2', '9.99', '10', '99', '100', '500', '999', '999.99', '1000', '1000.5', '1234.56', '3000', '10000', '25000', '100000', '1000000', '12345678.9', '100000000'];
const ns = [1, 2, 3, 5, 10, 20, 25, 30, 40, 50, 75, 99, 100];
const rs = ['-10', '-5', '-2.5', '-1', '-0.1', '0', '0.1', '1', '2.5', '5', '7', '10', '15', '20'];
const cs = ['0', '0.05', '0.1', '0.25', '0.5', '1', '1.5', '2', '3', '5'];
const casos = [];
function caso(P, n, r, c) {
  const q = CALC.cuenta(Number(P), n, Number(r) / 100, Number(c) / 100);
  casos.push({ P, n, r, c, tSin: q.tSin, tCon: q.tCon, tDif: q.tDif, tGanaSin: q.tGanaSin, tGanaCon: q.tGanaCon, parte: q.parte, eco: CALC.euros(Number(P)) });
}
for (const P of Ps) for (const n of ns) for (const r of rs) for (const c of cs) caso(P, n, r, c);
let semilla = 20261208;
function azar() { semilla = (semilla * 1103515245 + 12345) % 2147483648; return semilla / 2147483648; }
for (let i = 0; i < 6000; i++) {
  const tam = Math.floor(azar() * 9); // 1 € … 100 M €
  let P = Math.pow(10, tam) * (1 + azar() * 9); P = Math.min(100000000, Math.max(1, azar() < 0.5 ? Math.round(P) : Math.round(P * 100) / 100));
  const n = 1 + Math.floor(azar() * 100);
  const r = (Math.round((-10 + azar() * 30) * 100) / 100).toString();
  const c = (Math.round(azar() * 5 * 1000) / 1000).toString();
  caso(String(P), n, r, c);
}
fs.writeFileSync(process.argv[3], JSON.stringify({ lecturas, casos }));
console.log('lecturas:', lecturas.length, '· cuentas:', casos.length);
