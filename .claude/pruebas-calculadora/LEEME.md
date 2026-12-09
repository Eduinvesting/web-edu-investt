# Pruebas de la calculadora (repaso del 8-dic-2026)

La cuenta y los formatos de la calculadora viven en `preview-ideas.html`, entre las marcas `/* CALC-NUCLEO */` y `/* /CALC-NUCLEO */`.

- `sacar.js` (Node): saca ese trozo de la página, lo ejecuta tal cual con miles de combinaciones y guarda lo que devuelve en un JSON.
- `comprobar.py` (Python): rehace cada cuenta por su lado, con fracciones exactas (sin decimales de coma flotante) y su propio formato de cifras, y compara texto a texto.

Uso, desde la carpeta del repo:

    node .claude/pruebas-calculadora/sacar.js preview-ideas.html /tmp/calc.json
    python3 .claude/pruebas-calculadora/comprobar.py /tmp/calc.json

Hay que pasarlas cada vez que se toque la calculadora.

`en-la-pagina.js` prueba la calculadora dentro de la página real (casillas, avisos, barra de los años, colores). Se pasa desde la consola del navegador, con la página de prueba abierta:

    var AF = Object.getPrototypeOf(async function () {}).constructor;
    await new AF(await (await fetch('/.claude/pruebas-calculadora/en-la-pagina.js')).text())()
