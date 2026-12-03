#!/usr/bin/env bash
# Publica las páginas programadas cuya fecha de salida ya ha llegado (hora de Madrid).
#
# Cómo se programa una página (detalle en la skill nuevo-articulo):
#   _programados/AAAA-MM-DD/<ruta final>
#   p. ej. _programados/2027-01-11/articulos/mi-articulo.html  ->  articulos/mi-articulo.html
#
# Para cada archivo de una carpeta con fecha de hoy o anterior:
#   1. lo mueve a su ruta final (si ya existe, se para: nunca sobrescribe);
#   2. si es HTML, cambia «noindex, nofollow» por «index, follow»;
#   3. si es HTML y existe sitemap.xml, añade su dirección (si no estaba).
# No hace commit ni push: de eso se encarga el workflow.
# Lo ejecuta .github/workflows/publicar-programados.yml desde la raíz del repo.
set -euo pipefail

HOY="${HOY:-$(TZ=Europe/Madrid date +%F)}"
DOMINIO="https://eduinvest.es"
SALIDA="${GITHUB_OUTPUT:-/dev/null}"
publicadas=()

shopt -s nullglob
for dir in _programados/*/; do
  fecha="$(basename "$dir")"
  if [[ ! "$fecha" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]; then
    echo "Aviso: carpeta ignorada, su nombre no es una fecha AAAA-MM-DD: $dir"
    continue
  fi
  if [[ "$fecha" > "$HOY" ]]; then
    echo "Todavía no toca: $fecha (hoy es $HOY en Madrid)"
    continue
  fi

  while IFS= read -r -d '' origen; do
    destino="${origen#"$dir"}"
    if [[ -e "$destino" ]]; then
      echo "ERROR: ya existe «$destino». No se sobrescribe; revisa la carpeta $dir." >&2
      exit 1
    fi
    mkdir -p "$(dirname "$destino")"
    git mv "$origen" "$destino"

    if [[ "$destino" == *.html ]]; then
      sed -E -i 's#(<meta name="robots" content=")noindex, ?nofollow(")#\1index, follow\2#' "$destino"
      if grep -qE '<meta name="robots" content="[^"]*noindex' "$destino"; then
        echo "Aviso: «$destino» todavía contiene «noindex». Revísalo." >&2
      fi
      url="$DOMINIO/$destino"
      if [[ -f sitemap.xml ]] && ! grep -qF "<loc>$url</loc>" sitemap.xml; then
        sed -i "s#</urlset>#  <url>\n    <loc>$url</loc>\n    <lastmod>$HOY</lastmod>\n  </url>\n</urlset>#" sitemap.xml
        git add sitemap.xml
      fi
      git add "$destino"
    fi
    publicadas+=("$destino")
    echo "Publicada: $destino (programada para $fecha)"
  done < <(find "$dir" -type f -print0 | sort -z)

  find "$dir" -depth -type d -empty -delete
done

if (( ${#publicadas[@]} == 0 )); then
  echo "Hoy ($HOY) no hay nada que publicar."
  echo "hay=no" >> "$SALIDA"
else
  echo "hay=si" >> "$SALIDA"
  echo "rutas=${publicadas[*]}" >> "$SALIDA"
fi
