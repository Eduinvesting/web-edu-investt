// preview-nueva.html = preview-ideas.html sin el panel amarillo de la prueba.
// Uso (desde la carpeta del repo):
//   node .claude/generar-preview-nueva.js          → solo preview-nueva.html
//   node .claude/generar-preview-nueva.js index    → además index.html (la web publicada), indexable en Google
// Regla: index.html solo se regenera cuando Edu aprueba los cambios de preview-ideas.
const fs = require('fs');
let s = fs.readFileSync('preview-ideas.html', 'utf8');
function quitar(a, b, incluirB) {
  const i = s.indexOf(a), j = s.indexOf(b, i);
  if (i < 0 || j < 0) throw new Error('No encuentro: ' + a.slice(0, 50));
  s = s.slice(0, i) + s.slice(incluirB ? j + b.length : j);
}
quitar('<aside class="panel-ideas"', '</aside>\n', true);
quitar('    /* Panel de la prueba */', '    @media (max-width: 1180px)', false);
quitar('  /* Panel con la lista de las 12 ideas */', '  })();\n', true);
s = s.replace('<title>Prueba · 12 ideas — La Letra Pequeña</title>', '<title>La Letra Pequeña — @eduinvest</title>')
     .replace('PRUEBA · 12 ideas (2-dic-2026). Solo en preview-ideas.html', 'Ideas de Pinterest/Dribbble aprobadas por Edu (2-dic-2026)')
     .replace(/PRUEBA · /g, '');
if (/panel-ideas|ideas-btn|PRUEBA/.test(s)) throw new Error('Queda algo de la prueba');
fs.writeFileSync('preview-nueva.html', s, 'utf8');
console.log('preview-nueva.html generada:', s.split('\n').length, 'líneas');
if (process.argv[2] === 'index') {
  const robots = '  <meta name="robots" content="noindex, nofollow" />\n';
  if (!s.includes(robots)) throw new Error('No encuentro el noindex');
  const idx = s.replace(robots, '  <meta name="robots" content="index, follow" />\n  <link rel="canonical" href="https://eduinvest.es/" />\n');
  fs.writeFileSync('index.html', idx, 'utf8');
  console.log('index.html generada (indexable)');
}
