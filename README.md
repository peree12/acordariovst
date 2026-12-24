# Acordario

Acordes, progresiones, letras y solos para tus canciones, sin saber teoría. Hecho por [foco.andrés](https://focoandres.cl).

**[Descargar para Windows](https://github.com/peree12/acordariovst/releases/latest)**: trae el programa y el plugin VST3 para FL Studio, Ableton Live, Reaper, Cubase, Studio One y otros DAW de 64 bits.

- Más de 100 géneros y casi 500 artistas de referencia, con progresiones que cambian cada vez.
- Cada acorde en guitarra y piano, con muchas maneras de tocarlo.
- Rasgueos editables, solos, letras, escalas y lecciones.
- Los acordes salen como MIDI para arrastrar a tu DAW.

Windows puede avisar que el programa no está firmado: "Más información", "Ejecutar de todas formas".

## Qué hay en este repositorio

| Carpeta | Contenido |
| --- | --- |
| `app` | La app: teoría, artistas, sonido y pantalla |
| `escritorio` | El programa para PC y su actualizador |
| `plugin` | El plugin con la app completa |
| `plugin-ligero` | El plugin de la versión 1.0 |
| `sonidos` | Muestras para los plugins |
| `instalador` | El instalador de Windows |

## Sacar una versión nueva

1. Cambia el número en `app/actualizar.js`, `armar.sh`, `instalador/a.nsi`, `escritorio/package.json` y `escritorio/brand.mjs`, y escribe `NOVEDADES.md`.
2. En la pestaña Actions, abre "Armar y publicar Acordario", toca "Run workflow" y marca la casilla de publicar.

GitHub lo arma, lo prueba en Windows y publica la versión. Quien tenga el programa instalado recibe el aviso.

## Créditos

Piano: Salamander Grand Piano, de Alexander Holm (CC BY 3.0). Guitarras y bajo: tonejs-instruments, de Nicholaus Brosowsky (CC BY 3.0). Recortados y ajustados en volumen. Plugin con [DPF](https://github.com/DISTRHO/DPF) y [CHOC](https://github.com/Tracktion/choc) (ISC). Programa con [Electron](https://www.electronjs.org) (MIT). Letras Familjen Grotesk y Figtree (OFL 1.1).

Los acordes de referencia vienen de cifrados que publican otros músicos. Código y diseño de Acordario: © foco.andrés, todos los derechos reservados.
