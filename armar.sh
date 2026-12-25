#!/usr/bin/env bash
# Arma Acordario para Windows desde Linux: programa, plugin, plugin ligero, instalador y zip.
# Necesita: mingw-w64, nsis, ffmpeg, node, git, curl, unzip, zip
set -euo pipefail
cd "$(dirname "$0")"; RAIZ="$PWD"; T="${TRABAJO:-$RAIZ/_armado}"; V=1.8
# parte limpio, para que no queden archivos de una versión anterior
rm -rf "$T/salida"
DPF=4238e1c7f0351bbe488d79f0899c540543ac7583; EL=38.0.0
W="WINDOWS=true CC=x86_64-w64-mingw32-gcc-posix CXX=x86_64-w64-mingw32-g++-posix AR=x86_64-w64-mingw32-ar"
mkdir -p "$T"
if [ ! -d "$T/dpf" ]; then git clone -q --recursive https://github.com/DISTRHO/DPF "$T/dpf"; git -C "$T/dpf" checkout -q $DPF; git -C "$T/dpf" submodule -q update --init; (cd "$T/dpf" && patch -p1 < "$RAIZ/dpf-cambios/acordario.patch"); fi
[ -d "$T/lig/dpf" ] || { mkdir -p "$T/lig"; cp -r "$T/dpf" "$T/lig/dpf"; }
mkdir -p "$T/plugin/smp" "$T/lig/plugin/smp"; cp plugin/* "$T/plugin/"; cp plugin-ligero/* "$T/lig/plugin/"
for f in sonidos/*.flac; do n=$(basename "$f" .flac); ffmpeg -v error -y -i "$f" -f s16le -ac 1 -ar 32000 "$T/plugin/smp/$n.raw"; cp "$T/plugin/smp/$n.raw" "$T/lig/plugin/smp/"; done
# plugin completo (ventana web) y ligero (OpenGL)
make -C "$T/dpf/dgl" stub USE_WEB_VIEW=true $W -j"$(nproc)"
make -C "$T/plugin" vst3 $W -j"$(nproc)"
make -C "$T/lig/dpf/dgl" opengl $W -j"$(nproc)"
make -C "$T/lig/plugin" vst3 $W -j"$(nproc)"
S="$T/salida"; mkdir -p "$S"; cp -r "$T/bin/Acordario.vst3" "$S/"
node -e '
const fs=require("fs"),path=require("path"),a="app/",d=process.argv[1]+"/Acordario.vst3/Contents/Resources/";fs.mkdirSync(d,{recursive:true});
for(const f of fs.readdirSync(a))if(/\.(js|html|svg)$/.test(f))fs.copyFileSync(a+f,d+f);
fs.writeFileSync(d+"style.css",fs.readFileSync(a+"style.css","utf8").replace(/url\((fonts\/[\w.]+)\)/g,(m,f)=>"url(data:font/woff2;base64,"+fs.readFileSync(a+f).toString("base64")+")"));' "$S"
L="$S/Acordario Ligero.vst3/Contents/x86_64-win"; mkdir -p "$L"; cp "$T/lig/bin/AcordarioLigero.vst3/Contents/x86_64-win/AcordarioLigero.vst3" "$L/Acordario Ligero.vst3"
# programa
P="$S/programa"
if [ ! -f "$T/electron.zip" ]; then curl -fsSL -o "$T/electron.zip" "https://github.com/electron/electron/releases/download/v$EL/electron-v$EL-win32-x64.zip"; fi
if [ ! -d "$P" ]; then mkdir -p "$P"; unzip -q "$T/electron.zip" -d "$P"; fi
mkdir -p "$P/resources/app/app"; cp escritorio/{main.js,preload.js,package.json,icon.png} "$P/resources/app/"; cp -r app/. "$P/resources/app/app/"; test ! -f "$P/resources/default_app.asar" || mv "$P/resources/default_app.asar" "$T/"
mkdir -p "$T/marca"; cp escritorio/brand.mjs instalador/acordario.ico "$T/marca/"; (cd "$T/marca" && { [ -d node_modules/resedit ] || npm i --silent --no-save --no-audit --no-fund resedit@2.0.3; } && node brand.mjs "$P")
# instalador y zip
cp instalador/* "$S/"; (cd "$S" && makensis -V2 a.nsi)
Z="$S/Acordario $V"; mkdir -p "$Z"; cp "$S/Acordario-$V-instalar.exe" "$S/LEEME.txt" "$Z/"; (cd "$S" && zip -q -r "Acordario $V.zip" "Acordario $V")
ls -la "$S"
