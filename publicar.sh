#!/usr/bin/env bash
# Publica la versión que dice app/actualizar.js con su instalador y su zip
set -euo pipefail
V=$(sed -n "s/^const VER = '\([0-9.]*\)'.*/\1/p" app/actualizar.js); echo "versión $V"
gh release create "v$V" "Acordario-$V-instalar.exe" "Acordario $V.zip" --title "Acordario $V" --notes-file NOVEDADES.md --target "$GITHUB_SHA"
