#!/bin/sh
# Crea la versión de escritorio (un solo archivo por sistema).  sh escritorio/construir.sh
set -e
R=$(cd "$(dirname "$0")/.." && pwd); T=$(mktemp -d); V=$(node -p "require('$R/package.json').version"); N=6.11.0
C="$R/node_modules/.cache/neutralino-$N"; mkdir -p "$C"
[ -f "$C/bin.zip" ] || curl -fsSL -o "$C/bin.zip" "https://github.com/neutralinojs/neutralinojs/releases/download/v$N/neutralinojs-v$N.zip"
[ -f "$C/neutralino.js" ] || curl -fsSL -o "$C/neutralino.js" "https://github.com/neutralinojs/neutralino.js/releases/download/v$N/neutralino.js"
mkdir -p "$T/bin" "$T/www/lib"; unzip -qo "$C/bin.zip" -d "$T/bin"
cp -r "$R/src" "$R/fuentes" "$R/estilo.css" "$R/escritorio/icono.png" "$R/escritorio/puente.js" "$T/www/"; cp "$R"/lib/* "$C/neutralino.js" "$T/www/lib/"
sed -e 's#<script src="src/datos.js">#<script src="lib/neutralino.js"></script><script src="puente.js"></script><script src="src/datos.js">#' -e 's#UI.iniciar();#PUENTE.antes().then(() => { UI.iniciar(); PUENTE.despues(); });#' "$R/index.html" > "$T/www/index.html"
sed "s/\"version\": \"[^\"]*\"/\"version\": \"$V\"/" "$R/escritorio/neutralino.config.json" > "$T/neutralino.config.json"
cd "$T" && node "$R/node_modules/@neutralinojs/neu/bin/neu.js" build --embed-resources
mkdir -p "$R/descargas" && cp dist/IA-SLOP/IA-SLOP-win_x64.exe "$R/descargas/IA-SLOP.exe" && cp dist/IA-SLOP/IA-SLOP-linux_x64 "$C/IA-SLOP-linux"
ls -la "$R/descargas"; rm -rf "$T"
