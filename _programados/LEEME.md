# Páginas programadas

Aquí se dejan las páginas que deben publicarse solas en una fecha, con el ordenador apagado.

- Cada fecha es una carpeta `AAAA-MM-DD` y dentro va la ruta final, por ejemplo:
  `_programados/2027-01-11/articulos/mi-articulo.html` → se publica como `https://eduinvest.es/articulos/mi-articulo.html`.
- Cada día, hacia las 5:17, 6:17 y 7:17 de Madrid (una hora más tarde en verano), el workflow `Publicar programados` mueve lo que toca, cambia `noindex` por `index`, añade la página a `sitemap.xml` y lo sube a la rama de la web.
- Esta carpeta empieza por `_`, así que GitHub Pages **no la publica**: antes de su fecha, la página da 404.
- Instrucciones completas: skill `.claude/skills/nuevo-articulo`, apartado «Dejar un número programado».
