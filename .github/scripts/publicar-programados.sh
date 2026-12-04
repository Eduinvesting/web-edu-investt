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
#   3. si es HTML y existe sitemap.xml, añade su dirección (si no estaba);
#   4. si es la página de un número (articulos/<slug>.html con «Nº 02 · …» en su
#      <div class="num">), lo anota en articulos/publicados.json. La web lee esa lista y
#      convierte en enlace el título del número en Artículos y en «Lo que vas a leer».
# No hace commit ni push: de eso se encarga el workflow.
# Lo ejecuta .github/workflows/publicar-programados.yml desde la raíz del repo.
set -euo pipefail

HOY="${HOY:-$(TZ=Europe/Madrid date +%F)}"
DOMINIO="https://eduinvest.es"
SALIDA="${GITHUB_OUTPUT:-/dev/null}"
publicadas=()
LISTA="articulos/publicados.json"

# Anota un número publicado en $LISTA: {"n": "02", "url": "articulos/<slug>.html", "fecha": "AAAA-MM-DD", "titulo": "…"}.
# Si la página no dice su número, avisa y no la anota (la página se publica igual).
anotar_publicado() {
  python3 - "$1" "$2" "$LISTA" <<'PY'
import json, re, sys, os, html
ruta, fecha, lista = sys.argv[1:4]
texto = open(ruta, encoding="utf-8").read()
m = re.search(r'<div class="num">\s*N[º°o]\s*0*(\d+)', texto)
if not m:
    print(f"Aviso: «{ruta}» no tiene «Nº …» en su <div class=\"num\">; no se anota en {lista}.", file=sys.stderr)
    sys.exit(0)
t = re.search(r"<title>(.*?)</title>", texto, re.S)
titulo = html.unescape(re.sub(r"\s*—\s*La Letra Pequeña\s*$", "", t.group(1).strip())) if t else ""
datos = json.load(open(lista, encoding="utf-8")) if os.path.exists(lista) else []
n = m.group(1).zfill(2)
datos = [d for d in datos if d.get("n") != n and d.get("url") != ruta]
datos.append({"n": n, "url": ruta, "fecha": fecha, "titulo": titulo})
datos.sort(key=lambda d: d["n"])
with open(lista, "w", encoding="utf-8") as f:
    json.dump(datos, f, ensure_ascii=False, indent=2)
    f.write("\n")
print(f"Anotado en {lista}: Nº {n} → {ruta}")
PY
  git add "$LISTA"
}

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
      # 4. si es la página de un número (articulos/<slug>.html), lo anota en articulos/publicados.json
      if [[ "$destino" =~ ^articulos/[^/]+\.html$ ]]; then
        anotar_publicado "$destino" "$fecha"
      fi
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
