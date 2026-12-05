#!/usr/bin/env bash
# Publica e indexa los números cuya fecha de salida ya ha llegado (hora de Madrid).
# Detalle y flujo de trabajo: skill .claude/skills/nuevo-articulo (apartado 5 bis).
#
# MODO A (el normal desde el 5-dic-2026) · «ya publicada, solo indexar»
#   La página del número se sube ANTES (viernes o domingo) a su sitio final,
#   articulos/<slug>.html, con «noindex» y con su fecha de salida:
#       <meta name="fecha-salida" content="AAAA-MM-DD" />
#   Así está en vivo a las 8:00 del lunes, cuando el correo de Beehiiv lleva a ella,
#   aunque GitHub no ejecute esta tarea a su hora (sus horarios llegan con horas de
#   retraso o se saltan). Este script solo hace lo que no tiene hora: cuando la
#   fecha llega, para cada articulos/*.html con fecha-salida <= hoy que aún lleve
#   «noindex»:
#     1. cambia «noindex, nofollow» por «index, follow»;
#     2. añade su dirección a sitemap.xml (si no estaba);
#     3. lo anota en articulos/publicados.json (número tomado de <div class="num">Nº 02 · …):
#        la web lee esa lista y enlaza su título en Artículos y en «Lo que vas a leer».
#
# MODO B (el antiguo, se mantiene) · carpeta de programados
#   _programados/AAAA-MM-DD/<ruta final>  ->  <ruta final>
#   Para cada archivo de una carpeta con fecha de hoy o anterior: lo mueve a su ruta
#   final (si ya existe, se para: nunca sobrescribe) y, si es HTML, hace 1-3.
#   Depende de que la tarea corra antes de las 8:00, así que ya no se usa para los números.
#
# No hace commit ni push: de eso se encargan el workflow publicar-programados.yml
# y la tarea de Claude en la nube de los lunes (respaldo). Se ejecuta desde la raíz del repo.
# Para ensayar con otra fecha: HOY=2027-01-11 bash .github/scripts/publicar-programados.sh
set -euo pipefail

HOY="${HOY:-$(TZ=Europe/Madrid date +%F)}"
DOMINIO="https://eduinvest.es"
SALIDA="${GITHUB_OUTPUT:-/dev/null}"
LISTA="articulos/publicados.json"
publicadas=()

# Anota un número publicado en $LISTA: {"n": "02", "url": "articulos/<slug>.html", "fecha": "AAAA-MM-DD", "titulo": "…"}.
# Si la página no dice su número, avisa y no la anota (la página se indexa igual).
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

# Pasos 1-3 para una página HTML ya en su sitio final.
indexar() {
  local destino="$1" fecha="$2" url
  sed -E -i 's#(<meta name="robots" content=")noindex, ?nofollow(")#\1index, follow\2#' "$destino"
  if grep -qE '<meta name="robots" content="[^"]*noindex' "$destino"; then
    echo "Aviso: «$destino» todavía contiene «noindex». Revísalo." >&2
  fi
  url="$DOMINIO/$destino"
  if [[ -f sitemap.xml ]] && ! grep -qF "<loc>$url</loc>" sitemap.xml; then
    sed -i "s#</urlset>#  <url>\n    <loc>$url</loc>\n    <lastmod>$fecha</lastmod>\n  </url>\n</urlset>#" sitemap.xml
    git add sitemap.xml
  fi
  git add "$destino"
  if [[ "$destino" =~ ^articulos/[^/]+\.html$ ]]; then
    anotar_publicado "$destino" "$fecha"
  fi
}

shopt -s nullglob

# ---- MODO A: páginas ya subidas con fecha de salida ----
for destino in articulos/*.html; do
  fecha=$(sed -nE 's#.*<meta name="fecha-salida" content="([0-9]{4}-[0-9]{2}-[0-9]{2})".*#\1#p' "$destino" | head -n1)
  [[ -z "$fecha" ]] && continue
  grep -qE '<meta name="robots" content="[^"]*noindex' "$destino" || continue   # ya indexada
  if [[ "$fecha" > "$HOY" ]]; then
    echo "Todavía no toca indexar: $destino (sale el $fecha; hoy es $HOY en Madrid)"
    continue
  fi
  indexar "$destino" "$fecha"
  publicadas+=("$destino")
  echo "Indexada: $destino (salida $fecha)"
done

# ---- MODO B: carpeta _programados/AAAA-MM-DD/ ----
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
      indexar "$destino" "$fecha"
    fi
    publicadas+=("$destino")
    echo "Publicada: $destino (programada para $fecha)"
  done < <(find "$dir" -type f -print0 | sort -z)

  find "$dir" -depth -type d -empty -delete
done

if (( ${#publicadas[@]} == 0 )); then
  echo "Hoy ($HOY) no hay nada que publicar ni indexar."
  echo "hay=no" >> "$SALIDA"
else
  echo "hay=si" >> "$SALIDA"
  echo "rutas=${publicadas[*]}" >> "$SALIDA"
fi
