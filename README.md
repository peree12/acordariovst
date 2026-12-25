![Acordario: tu progresión como un mural de papel recortado](muestras/portada.png)

# Acordario

Una ayuda para salir del bloqueo creativo y escribir tus propias canciones, sin saber teoría. Hecho por [foco.andrés](https://focoandres.cl).

Lo hice para salir de mi propio bloqueo. La idea no es depender de la app: te da un punto de partida según el género que haces, te explica por qué funciona y te empuja a cambiarlo hasta que sea tuyo. Las progresiones, las letras y las decisiones son del músico.

**[Descargar para Windows](https://github.com/peree12/acordariovst/releases/latest)**: trae el programa y el plugin VST3 para FL Studio, Ableton Live, Reaper, Cubase, Studio One y otros DAW de 64 bits.

![Acordario en uso: la intro, elegir una emoción y escuchar la progresión](muestras/acordario.gif)

- 104 géneros con sus propios recursos de armonía. Compone algo nuevo cada vez y te dice de qué idea nace.
- Eliges qué quieres transmitir (alegre, melancólica, soñadora y once más) y se mezcla con tu género.
- Guardas canciones, progresiones o acordes sueltos, sin perder lo anterior.
- Cada acorde en guitarra y piano, con muchas maneras de tocarlo.
- Rasgueos editables, solos, letras, escalas y lecciones.
- Los acordes salen como MIDI para arrastrar a tu DAW.

Windows puede avisar que el programa no está firmado: "Más información", "Ejecutar de todas formas".

## Cómo se ve

| Qué quieres transmitir | Cómo se toca, en papel de noche |
| --- | --- |
| ![Mapa de emociones bajo el mural de acordes](muestras/crear.png) | ![Un acorde en guitarra y piano](muestras/noche.png) |
| **Por qué funciona tu progresión** | **Tus ideas guardadas** |
| ![Explicación de cada acorde](muestras/logica.png) | ![Tres canciones de muestra en Guardados](muestras/guardados.png) |

Cada pliego es un acorde: la puerta es casa, las olas son paseo, la estrella es tensión y la flor es color.

## Qué hay en este repositorio

| Carpeta | Contenido |
| --- | --- |
| `app` | La app: teoría, géneros, sonido y pantalla |
| `escritorio` | El programa para PC y su actualizador |
| `plugin` | El plugin con la app completa |
| `plugin-ligero` | El plugin de la versión 1.0 |
| `sonidos` | Muestras para los plugins |
| `instalador` | El instalador de Windows |
| `muestras` | Las imágenes de esta página |

## Sacar una versión nueva

1. Cambia el número en `app/actualizar.js`, `armar.sh`, `plugin/Plugin.cpp`, `instalador/a.nsi`, `escritorio/package.json`, `plugin/DistrhoPluginInfo.h` e `instalador/LEEME.txt`, y escribe `NOVEDADES.md`.
2. En la pestaña Actions, abre "Armar y publicar Acordario", toca "Run workflow" y marca la casilla de publicar.

GitHub lo arma, lo prueba en Windows y publica la versión. Quien tenga el programa instalado recibe el aviso.

## Créditos

Piano: Salamander Grand Piano, de Alexander Holm (CC BY 3.0). Guitarras y bajo: tonejs-instruments, de Nicholaus Brosowsky (CC BY 3.0). Recortados y ajustados en volumen. Plugin con [DPF](https://github.com/DISTRHO/DPF) y [CHOC](https://github.com/Tracktion/choc) (ISC). Programa con [Electron](https://www.electronjs.org) (MIT). Letras Bagel Fat One y Familjen Grotesk (OFL 1.1).

Parte del catálogo de escalas viene de [MusicTheory](https://github.com/cemolcay/MusicTheory), de Cem Olcay (MIT). El capo, el espejo y los golpes repartidos están inspirados en [MusicTheoryJS](https://github.com/Zachacious/MusicTheoryJS), de Zach Moore (ISC). Los avisos completos están en [LICENCIAS.md](LICENCIAS.md).

## Contribuyentes

- **[foco.andrés](https://focoandres.cl)**: idea, dirección y decisiones de música y diseño.
- **[Claude](https://claude.ai)**, de Anthropic: programación, diseño de pantallas y pruebas, a pedido de foco.andrés.

## Sobre los artistas que se nombran

Acordario no incluye letras, melodías, grabaciones, tablaturas ni progresiones copiadas de canciones de otros. Trabaja con recursos de armonía de uso común. Los nombres de artistas pertenecen a sus dueños y aparecen solo para orientar por estilo ("si escuchas a..."). Ninguno patrocina, aprueba ni participa en Acordario. Si eres artista o lo representas y prefieres no aparecer, abre un aviso en Issues y se quita.

Código y diseño de Acordario: © foco.andrés, todos los derechos reservados.
