/* Mundos sonoros: maneras de componer, no canciones.
   Cada línea: nombre del mundo | si escuchas a | escala | sonido | género | cómo suena | recursos que usa seguido | colores (sin orden) | energías (velocidad@ritmo@rasgueo@escala)
   Los nombres de artistas solo orientan. Aquí no hay letras, melodías, grabaciones, tablaturas ni progresiones de sus canciones. */
{
/* recursos: ideas de armonía de uso común. id | nombre | dónde (M mayor, m menor) | celda en grados | qué hace */
const R = `
regreso|Paseo, tensión y casa|M|2:m7 7:7 0:maj7|El motor más usado: prepara, empuja y descansa.
empuje2|Un 7 que cae al paseo|M|9:7 2:m7|Un acorde de otra escala empuja y cae parado en el paseo.
empuje3|Empujón a la sombra|M|4:7 9:m7|Donde esperabas un menor suena un mayor con séptima, y cae en la sombra.
empujeV|Tensión con impulso|M|2:7 7:7|Primero empujas a la tensión, después a casa.
vuelta|Vuelta de siempre|M|0:maj7 9:m7 2:m7|Bajas por la familia y quedas listo para volver.
vaiven|Vaivén de séptimas|M|5:maj7 0:maj7|Dos séptimas mayores que se mecen. Nadie empuja a nadie.
escalera|Escalera que baja|M|5:maj7 4:m7 2:m7|El bajo baja peldaño a peldaño sin apuro.
nubla|El paseo se nubla|M|5:maj7 5:m6|El mismo acorde pasa de mayor a menor. Nostalgia en dos golpes.
apaga|La luz se apaga|M|5: 5:m 0:|Mayor, menor y a casa: una sola nota cambia todo.
casa7|La casa se vuelve puerta|M|0:maj7 0:7 5:maj7|La casa gana una séptima y te empuja al paseo.
bemol7|El vecino de abajo|M|10: 5: 0:|El ♭VII viene de otra escala y aterriza suave, medio rockero.
bemol3|Mayor de otro barrio|M|3: 5: 0:|El ♭III suena a sol en la cara: no es de la familia y calza igual.
mayor2|Dos mayor|M|2: 5: 0:|El segundo grado se pone mayor y abre la ventana.
luzsombra|De luz a sombra|M|2:7 2:m7|El mismo acorde primero brilla y después se apaga.
medio|Medio paso entre dos|M|4:m7 3:m7 2:m7|Un acorde de paso baja de a un semitono. Se siente, casi no se nota.
vecino|El vecino de arriba|M|1:7#9 0:maj7|Llega a casa desde un semitono más arriba.
tritono|Tensión disfrazada|M|2:m7 1:7 0:maj7|La tensión cambia de traje y el bajo baja de a medio paso.
prestado|Final prestado|M|8:maj7 0:maj7|El ♭VI llega de la escala menor y pinta la casa de otro color.
media|Parada en la tercera|M|4:m7 5:maj7|El tercer grado hace de casa por un rato y sigue de largo.
sospecha|Mirada de reojo|M|9:m7 5:maj7|Parte en la sombra y se asoma al paseo.
sincasa|Nunca llega|M|5: 7: 9:m|Paseo, tensión y desvío a la sombra. La casa queda esperando.
plagal|Sin tensión|M|5:add9 0:add9|Del paseo a casa directo. Suena a coro, a abrazo.
pedal|Notas que no se mueven|M|0:sus2 5:add9|Cambia el bajo y las cuerdas agudas siguen iguales.
sexta|Casa con sexta|M|0:6 4:m 5:|La casa trae la sexta pegada: dulce y borrosa.
linea|Bajo que camina|M|0: 7::4:11 9:m7|Los acordes cambian poco y el bajo baja una escalera.
cielo|Cielo abierto|M|0: 7: 2:m|De casa a la tensión y de ahí al paseo menor. Ancho, para cantar fuerte.
lamento|Bajada larga|m|0:m 10: 8:|Escalón por escalón hacia abajo. Antiguo y siempre sirve.
marea|Marea|m|8:maj7 10: 0:m|Parte en el aire y recién al final pisa suelo.
subem|Subida a la luz|m|0:m 3: 10:|De la sombra a la luz sin pasar por la tensión.
noche|Tensión de noche|m|5:m7 7:7 0:m7|La tensión mayor dentro del menor: bolero, tango, jazz.
polvo|Bajada con séptimas|m|0:m7 10:7 8:maj7|La bajada larga, pero con séptimas: suena a vinilo.
quintasm|Cadena de quintas|m|5:m7 10:7 3:maj7|Cada acorde empuja al que sigue y toca la luz un segundo.
dorico|Menor con sol|m|0:m9 5:9|El paseo es mayor dentro del menor. Groove inmediato.
menores|Dos menores|m|5:m7 7:m7 0:m7|Todo en menor, sin drama: pura tensión contenida.
semitono|Vecino flotante|m|1:maj7 0:m7|Un mayor a medio paso de casa: flota y cae.
vecinom|Menores que resbalan|m|7:m7 6:m7 5:m7|Tres menores pegados que bajan de a un semitono.
mayormenor|Cambio de luz|m|8:maj7 7:7 0:m9|Sube un peldaño, aprieta y vuelve.
pedalm|Menor con cuerdas fijas|m|0:m7 3:add9 10:sus2|Los agudos se quedan quietos y el bajo se mueve.
cruce|Quintas cruzadas|m|0:5 5:5 3:5 8:5|Saltos iguales a distinta altura. No dicen si es alegre o triste.
aire|Puro aire|m|0:madd9 8:maj7|Dos acordes con notas en común. El resto lo hace el sonido.`;
M.MV = Object.fromEntries(R.trim().split('\n').map(l => { const [id, n, mo, s, w] = l.split('|'); return [id, { id, n, mo, s, w }]; }));
const T = `
Siesta con chorus|Mac DeMarco|mayor|guitarra2|janglemod|Acordes simples y un bemol siete que tuerce todo al final. A veces corre, a veces se echa a dormir.|bemol7 media vuelta sospecha|mayor 0:*3 2:m*3 2:m7*4 4:m 4:m7*3 5: 5:maj7 6:m7b5 7: 9:m 9:m7*3 10:*2|148@movido@D---D-U---U-D-U- 148@movido@D-U-x-U-D-U-x-U- 84@jangle@D---x-U-D-U-x-U- 80@balada@D-------D---d-u- 128@sostenido@D---------------
Séptimas que saltan|boy pablo|mayor|guitarra2|indiepop|Indie pop que salta: séptimas brillantes, contratiempo y un acorde 7 que empuja de vuelta.|regreso vaiven empuje2 empujeV bemol7|mayor 0:*3 0:6 0:7*2 0:maj7*4 1:m7b5*2 2:7 2:m 2:m7*4 2:m7b5 4:7*2 4:m7*3 5:*2 5:maj7*4 7:*2 7:7*4 7:m7 9:7*2 9:m 9:m7*3 10:maj7|128@movido@D-dUD-dUD-dUx-dU 128@movido@D-DUx-DUD-DUx-DU 104@movido@D-dUx-dU-UdUx-dU 100@baile@D---D-uUx-U-D-uU 100@baile@D-dUx-dUD-dUx-uU 104@movido@D-U-x-U-DUU-x-U- 116@baile@x-dUx-dUx-dUx-dU 128@surf@D-D-x-U-D-D-x-U- 92@jangle@D-----U-x-U---u-
Romance de teclado|Cuco|mayor|electrico|bedroom|Escalera de séptimas que baja de a una. Romántico, con sintes tibios.|escalera vaiven nubla|mayor 0:maj7 2:m7 2:m9 4:m7*3 5:m6 5:maj7*2 7:13 9:7*2|84@lofi 96@bossa 108@baile
Marea de jazz suave|wave to earth|mayor|guitarra2|bedroom|Jazz suave que se mueve por debajo: novenas, un acorde a un semitono y el paseo que se vuelve menor.|regreso nubla casa7 medio vecino|mayor 0:*2 0:7 0:m 0:maj7*4 0:maj9 1:7#9 2:*2 2:m7*3 2:m9*3 3:m7 4:7 4:m 4:m7*3 5:m 5:m6*2 5:maj7*4 7: 7:13 7:m7 7:sus4 9:7 9:m 9:m7*2 10:maj7 11:m 11:m7|104@bossa@D--uD-U-x-uUD-u- 112@surf@D-U-x-UuD-U-x-Uu 108@movido@D---D-uUD-uUD-U- 108@pulso@D-D-D-DUD-D-D-DU 84@lofi@D---x-uU--uUx-u- 96@pulso@D-----uUx-----uU 84@balada@D-------d-u-d-u- 136@seis@D-------u---d--- 88@lofi@D--ux---D-u-x-u-
Jazz de pieza|grentperez|mayor|guitarra|bedroom|Jazz de pieza: paseo, tensión y casa, con un 7 que da la vuelta.|regreso vuelta empuje2 nubla|mayor 0:7 0:maj7 0:maj9 2:9 2:m7 4:7#9 5:m6 5:maj7 5:maj9 7:7 9:7 9:m7 9:m9|96@bossa@D--dx-d-D--dx-du 116@surf@D-uUx-uUD-uUx-uU 80@lofi@D---x-u---uUx-u-
Salón de cuerdas|Laufey|mayor|guitarra|jazz|Bossa y jazz clásico con voz pop. Novenas, trecenas y un 7♯5 coqueto.|regreso vuelta tritono empuje2|mayor 0:maj7 2:m9*2 4:m7 7:13*2 9:7#5|152@bossa
Pulso de diario íntimo|Clairo|mayor|guitarra2|indiepop|Pocos acordes en vuelta que casi nunca llegan a casa, con pulso firme.|sincasa escalera regreso|mayor 0:maj7 2:m7 4:m 5:*2 7:*3 9:m*2 9:m7|112@pulso@D-D-D-D-D-D-D-DU 104@pulso@D---D---D-U-D-U- 120@baile@D-uUx-uUD-uUx-uU
Arpegio brillante|The Smiths|mayor|guitarra2|jangle|Arpegios que brillan, séptimas y acordes abiertos.|sincasa plagal regreso|mayor 0: 2:m7 5: 5:maj9 7:6 9:m7|208@surf@D-U-D-U-D-U-D-U- 208@surf@D---D-U-D-U-D-U-
Nube de cuerdas al aire|Slowdive|mayor|guitarra3|shoegaze|Cuerdas al aire que suenan contra el acorde, mucha reverb y delay.|plagal pedal sexta|mayor 0: 0:6 4:m 5: 5:maj7*2 7:6 7:add11|96@muro
Órgano que gira|Beach House|mayor|electrico|dream|Vuelta simple con órgano y arpegio. La magia está en el sonido y la repetición.|vuelta media plagal|mayor 0: 2:m 4:m 9:m|76@arpegio
Muro que se dobla|My Bloody Valentine|mayor|guitarra3|shoegaze|Acordes que se doblan con la palanca, notas pedal y mayores que no deberían estar.|pedal bemol7 mayor2 plagal|mayor 0: 0:maj7 0:sus2*2 0:sus4 2: 2:7sus4 4: 4:m 5: 5:add9*2 7: 9:m7 10:add9*2|112@muro
Motor bajo el agua|DIIV|menor|guitarra3|janglesad|Líneas de guitarra que giran sobre pocos acordes suspendidos, con motor de batería.|subem marea pedalm|menor 0:m7*3 3:add9*3 3:sus4 5:m 5:m7 5:sus2 8:maj7*3 10:m7 10:sus2*2|152@movido@D-D-D-DUD-D-D-DU 124@muro@D-D-U-U-D-D-U-U-
Bajo de medianoche|Men I Trust|menor|electrico|dream|Cuatro séptimas en vuelta. El coro pasa de menor a mayor sobre la misma nota.|polvo quintasm mayormenor|menor 0:m7 0:maj7 3:maj7 5:m7*2 7:7 8:maj7*2|92@lofi
Tarde de barrio|Real Estate|mayor|guitarra2|jangle|Jangle soleado: maj7 sin apuro y una casa con séptima que empuja al paseo.|casa7 plagal sospecha regreso|mayor 0: 0:7 0:add9*2 0:maj7*2 2:m7 4:m7*2 5:add9 5:maj7*3 7:6 7:sus4 9:m|124@jangle@D-u-D-U-d-U-D-U- 144@movido@D-U-x-U-D-U-x-U-
Groove medio dormido|Homeshake|dorica|guitarra2|indie|Lento, con novenas y groove de R&B medio dormido.|dorico vecinom polvo|dorica 0:m9 2:m7 3:maj9 5:9|84@lofi
Cuaderno de los noventa|beabadoobee|mayor|guitarra4|bedroom|Indie de los 90: un acorde que primero suena mayor y después se vuelve menor.|luzsombra bemol7 plagal|mayor 0: 0:add9*2 0:maj7 0:sus4 2:7 2:m7 4:m7 5: 5:add9 5:maj7 5:sus2 7:sus4*2 9:m7*2 10:|112@movido@D---D-U---U-D-U- 132@punk@D-D-D-DUD-D-D-DU
Bajo que manda|Tame Impala|menor|electrico|indie|Vuelta menor sobre un bajo que canta. En el coro aparece un acorde a un semitono de casa.|dorico semitono marea|menor 0:m*2 1:maj7 3:*2 7:m 10:|116@house
Vinilo dulce y amargo|TV Girl|mayor|piano|indie|Vuelta de los 50 con séptimas, samples y batería de hip hop. Dulce con letra amarga.|vuelta regreso sospecha|mayor 0: 2:m7 7:6 9:m7|104@lofi
Bolero en penumbra|The Marías|menor|guitarra2|dream|Bolero, jazz y dream pop en penumbra: menores vecinos que resbalan de a un semitono.|quintasm vecinom noche|menor 0:m7 0:m9*2 3:maj7 5:m7 5:m9*2 6:m7 7:7b9*2 7:m7 8:maj7*2 10:7|92@bossa
Séptimas de domingo|Daniel Caesar|mayor|guitarra2|soul|Solo séptimas. La tensión se vuelve menor y el final viene prestado de otra escala.|prestado casa7 vaiven|mayor 0:maj7 5:maj7 7:m7 8:maj7|76@seis
Luz que se apaga|Radiohead|mayor|guitarra2|alter|Un mayor donde esperabas un menor y después el paseo se apaga.|apaga empuje3 nubla|mayor 0: 0:add9 4: 4:7 5: 5:m 5:m6 9:m7|92@rasgueo@D---D-dUD-dUD-dU 140@pulso@D-D-D-D-D-DUD-D-
Rock de raíz sesentera|Los Bunkers|menor|guitarra2|britpop|Rock chileno con raíz sesentera: el bajo baja escalón por escalón hasta la tensión.|lamento noche marea|menor 0:m*2 7:7*2 7:m 8:*2 10:|124@rasgueo
Cuatro que giran|The Cure|mayor|guitarra2|postpunk|Cuatro acordes que giran toda la canción. La melodía va en el sinte y la guitarra.|cielo sincasa plagal|mayor 0: 2:m 5: 7: / menor 0:m 3: 5:m7 8:maj7|152@movido@D---D-U-D-U-D-U- 128@pulso@D-D-D-D-D-D-D-D-@menor
Quintas torcidas|Nirvana|menor|guitarra4|grunge|Quintas que saltan de a cuatro trastes. Suave en el verso, muro en el coro.|cruce lamento|menor 0:5 3:5 5:5 8:5|116@muro
Noche de ciudad|Mariya Takeuchi|menor|electrico|citypop|Cadena de quintas con novenas que nunca se detiene y un dominante inesperado.|quintasm noche vecinom|menor 0:m7*2 1:9 5:9 5:m9*2 7:m7 10:7b9|104@disco
Melodía quieta, bajo inquieto|Antônio Carlos Jobim|mayor|guitarra|bossa|El bajo baja de a un semitono mientras la melodía casi no se mueve.|tritono medio regreso nubla|mayor 0:9 4:7b9 4:m7 5:m6 5:maj7 7:m7 9:m6 9:m7|120@bossa
Vuelta que duele|Joji|mayor|electrico|bedroom|Vuelta de los 50 lenta, con un 7 al final que duele y empuja.|vuelta empuje3 nubla|mayor 0:maj7 2:m7 4:7 4:m7 9:m7|88@balada
A medio camino|Phoebe Bridgers|mayor|guitarra2|triste|Acordes de campamento, pero parte desde el paseo: siempre parece ir a medio camino.|plagal sincasa linea|mayor 0:*4 5:*4 7:*2 9:m|108@pulso
Tren de dos acordes|Los Prisioneros|menor|electrico|synthindie|Dos acordes que avanzan como tren y un coro que abre a la luz.|marea subem lamento|menor 0:m*2 3: 7:m 8: 10:|120@disco
Raíz que vuelve a la luz|Natalia Lafourcade|menor|guitarra|cancion|Raíz latinoamericana: parte en la sombra y vuelve una y otra vez a la luz.|subem marea noche|menor 0:m 3:*2 8:|92@arpegio
Guitarras que se responden|The Strokes|mayor|guitarra2|indie|Dos guitarras rectas que se responden, siempre abajo y sin apurarse.|vaiven sincasa nubla|mayor 0:*4 2:m7 4:m 5:*3 5:m 7: 9:m|108@movido@D-dUD-dUD-dUD-dU 108@movido@D-DUD-DUD-DUD-DU 148@punk@D-D-D-D-D-D-D-D-
Pocos menores, mucha batería|Arctic Monkeys|menor|guitarra2|indie|Poca armonía y mucha batería: dos o tres menores que dan vueltas.|menores vecinom noche|menor 0:m 0:m7 3: 5:9 5:m*2 7:7 7:m*2 8:maj7|140@pulso@D-------D---D-U- 172@punk@D-xUD-xUD-xUDUxU 88@medio@D---x-U-D-uUx---
Himno con ruido|Alvvays|mayor|guitarra3|indiepop|Cuatro acordes luminosos con ruido y reverb. La melodía hace el resto.|cielo sincasa plagal|mayor 0: 0:add9 2:m 5: 5:maj7 7: 7:sus4 9:m7|116@movido@D-D-D-DUD-D-D-DU 160@punk@D-D-D-D-D-D-D-DU
Suave y a gritos|Pixies|mayor|guitarra4|alter|Un mayor fuera de la familia en el momento justo. Suave y después a gritos.|empuje3 sospecha apaga|mayor 0: 4: 5: 9:m|84@rasgueo@D---D-dUD---D-dU
Verso flojo, coro enorme|Weezer|menor|guitarra4|poppunk|Verso relajado casi reggae y coro con todo el amplificador.|subem marea menores|menor 0:m 3: 7: 8:|76@reggae@D---x-dU--dUx---
Dedos que no se mueven|Oasis|menor|guitarra|britpop|Dos dedos que no se mueven y el resto cambia por debajo.|subem pedalm marea|menor 0:m7 3: 5:7sus4 10:sus4|88@rasgueo@D-D-D-DU-UD-DUDU
Caída que empuja|Soda Stereo|menor|guitarra4|clasico|Cuatro acordes que caen una y otra vez, con una guitarra que empuja.|marea subem dorico|menor 0:m 0:m9 3: 3:maj7 7:7 8: 8:maj7 10:|124@movido@D-D-D-DUD-D-D-DU 96@disco@D-xux-Du-xU-x-du
Una vuelta que crece|The Cranberries|menor|guitarra4|alter|La misma vuelta de principio a fin: lo que crece es el volumen.|marea lamento subem|menor 0:m 3: 8: 10:|84@muro@D---D-D-D-DUD-D-
Funk sin final|Daft Punk|dorica|electrico|house|Funk en vuelta que nunca descansa: ningún acorde se siente como el final.|dorico menores subem|dorica 0:m7 3: 5: 7:m7|116@disco
Himno que baja despacio|Candelabro|mayor|guitarra2|chile|Rock con saxos y coros: séptimas que bajan despacio y de golpe se vuelve himno.|escalera plagal bemol7 vaiven|mayor 0:*3 0:maj7*2 2:m 2:m7 4:m*2 4:m7 5:*2 5:maj7*2 7: / dorica 0:m 0:m7*2 5: 7:m7 10:|112@pulso@D-----U-D---D-U- 112@movido@D-D-D-DUD-D-D-DU 132@arpegio@D---D-U-D-U---U- 132@muro@D-D-U-U-D-D-U-U- 84@medio@D---x-dU-UdUx-dU@dorica
Mayores que no son de aquí|Asia Menor|mayor|guitarra2|chile|Punk de arte y math rock: mayores que no son de la familia, cuerdas al aire y mucha velocidad.|bemol3 bemol7 nubla linea|mayor 0:*4 0:6*2 0:maj7 3: 4:m 5:*2 5:m 5:maj7*4 7:7 9:m 10: 11:m|188@punk@D-D-D-D-D-D-D-DU 176@movido@D-U-D-U-x-U-D-U- 140@arpegio@D-u-D-u-D-uUD-u- 140@muro@D-D-U-U-D-DUD-DU 92@balada@D-------d---d-u-
Garganta apretada|Estoy Bien|mayor|guitarra4|chile|Emo a la chilena: acordes conocidos, tocados con todo y con la garganta apretada.|sincasa plagal sospecha|mayor 0:*3 2:m 5:*3 5:maj7 7: 9:m*3|132@movido@D-D-D-DUD-D-D-DU 152@punk@D-D-D-D-D-D-D-D- 140@muro@D-DUD-D-D-DUD-D-
Dulce con guitarras rotas|Aeródromo|mayor|guitarra3|chile|Indie rock y noise pop de Concepción: melodía dulce, guitarras que raspan.|plagal nubla escalera|mayor 0:add9*2 0:sus2 4:m7*2 5:add9 5:m6 5:maj7 5:maj9 7:sus4 9:m7*2|120@jangle@D-u-D-U-d-U-D-U- 136@muro@D-D-D-DUD-D-D-DU 148@punk@D-D-D-D-D-D-D-DU
Séptimas que no caen|Niños del Cerro|mayor|guitarra3|chile|Dream pop chileno con batería inquieta: maj7 que se alternan y no terminan de caer.|vaiven bemol7 regreso escalera|mayor 0: 0:maj7*4 2:m7*2 4:m 5:maj7*4 7:*4 9:m 10:maj7|160@movido@D-U-x-U-D-U-x-U- 160@surf@D-D-x-U-D-D-x-U- 124@jangle@D-u-D-U-d-U-D-U- 120@movido@D-dUD-dUD-dUx-dU 88@balada@D---d-u-D-u-d-u-`;
M.ARTISTS = T.trim().split('\n').map(l => {
  const [w, n, m, snd, g, d, mv, pal, en] = l.split('|'), r = en.split(' ').map(x => { const [bpm, rh, st, e] = x.split('@'); return { bpm: +bpm, rh, st: st || '', m: e || m }; });
  return { w, n, m, snd, g, d, mv: mv.split(' '), pal: Object.fromEntries(pal.split(' / ').map(p => { const [k, ...L] = p.split(' '); return [k, L.map(t => { const [c, x] = t.split('*'); return [c, +x || 1]; })]; })), r, bpm: r[0].bpm, rh: r[0].rh, full: 1 };
});
for (const a of M.ARTISTS) for (const v of a.mv) if (!M.MV[v]) throw Error('recurso ' + v);
/* a quién orienta cada género */
const G = `
indie:Arctic Monkeys, The Strokes, Interpol, Yo La Tengo, Two Door Cinema Club, Phoenix, Vampire Weekend, The Kooks, Wallows, Surf Curse, Hippo Campus, Last Dinosaurs
chile:Candelabro, Asia Menor, Estoy Bien, Aeródromo, Niños del Cerro, Hesse Kassel, Chini.png, Planeta No, Patio Solar, Protistas, Medio Hermano, Dolorio y los Tunantes
clasico:The Rolling Stones, Led Zeppelin, Fleetwood Mac, Los Jaivas, Soda Stereo, The Beatles, Charly García
alter:Radiohead, Pixies, The Smashing Pumpkins, Lucybell, Weezer, The Cranberries, The Breeders
grunge:Nirvana, Alice in Chains, Soundgarden, Pearl Jam, Hole
punk:Ramones, The Clash, Fiskales Ad-Hok, Los Violadores
poppunk:Green Day, blink-182, Paramore, Avril Lavigne, Weezer
postpunk:Joy Division, The Cure, Molchat Doma, Fontaines D.C., Depresión Sonora, Motorama, Interpol
garage:The White Stripes, The Black Keys, Ty Segall, The Hives
hard:AC/DC, Guns N' Roses, Aerosmith, Van Halen
metal:Black Sabbath, Metallica, Iron Maiden, Criminal
prog:Pink Floyd, King Crimson, Rush, Congreso
math:toe, tricot, Don Caballero, CHON, Asia Menor, Covet, Totorro
emo:My Chemical Romance, Jimmy Eat World, Brand New, Sunny Day Real Estate, Estoy Bien
midwest:American Football, Mom Jeans, Tiny Moving Parts, Modern Baseball, Estoy Bien, Hot Mulligan, Origami Angel
postrock:Explosions in the Sky, Mogwai, Sigur Rós, Mono
britpop:Oasis, Blur, Pulp, Suede, Los Bunkers
surf:The Beach Boys, Dick Dale, The Ventures, La Luz
psico:Tame Impala, The Beatles, The Doors, Los Blops, Khruangbin, Pond, The Holydrug Couple
shoegaze:My Bloody Valentine, Slowdive, Ride, Lush, Parannoul, Pale Saints, Drop Nineteens, Swirlies, DIIV
dream:Cocteau Twins, Mazzy Star, Beach House, Alvvays, Men I Trust, The Marías, Hyukoh, The Black Skirts, Sunset Rollercoaster, Vansire, Hazel English
nugaze:Wisp, julie, Fleeting Joys, Whirr
blackgaze:Deafheaven, Alcest, Lantlôs, MØL
grungegaze:Superheaven, Narrow Head, Nothing, Fleshwater
slowcore:Duster, Low, Codeine, Red House Painters
ethereal:Cocteau Twins, Dead Can Dance, This Mortal Coil, Love Spirals Downwards
space:Spiritualized, Spacemen 3, Hawkwind, Föllakzoid
ambient:Brian Eno, Aphex Twin, Stars of the Lid, Hiroshi Yoshimura
dreamwave:Washed Out, Toro y Moi, Neon Indian, Com Truise
triste:Phoebe Bridgers, Elliott Smith, Cigarettes After Sex, The National
indiepop:boy pablo, Alvvays, Clairo, The Drums, Peach Pit, Dayglow, Summer Salt, Phum Viphurit, Current Joys, The Walters, Bratty, Little Jesus, Gus Dapperton
indiefolk:Bon Iver, Big Thief, Fleet Foxes, Nick Drake
bedroom:Cuco, grentperez, beabadoobee, Clairo, Joji, wave to earth, TV Girl, Ed Maverick, Rex Orange County, Conan Gray, Role Model, keshi, Mac Ayres, Banes World
lofiindie:Alex G, Car Seat Headrest, Guided by Voices, Daniel Johnston, Homeshake, Mac DeMarco
chamber:Sufjan Stevens, Belle and Sebastian, Weyes Blood, The Divine Comedy
synthindie:M83, Future Islands, Javiera Mena, CHVRCHES, Los Prisioneros
jangle:The Smiths, Real Estate, R.E.M., The Byrds
paisley:The Rain Parade, The Dream Syndicate, The Three O'Clock, The Bangles
dunedin:The Chills, The Clean, The Bats, The Verlaines
c86:The Pastels, Primal Scream, The Wedding Present, The Bodines
twee:Heavenly, Talulah Gosh, Belle and Sebastian, The Field Mice
college:R.E.M., The Replacements, Let's Active, The dB's
dolewave:Twerps, Dick Diver, The Goon Sax, Scott & Charlene's Wedding
folkrock:The Byrds, Simon & Garfunkel, Bob Dylan, Buffalo Springfield
powerpop:Big Star, Teenage Fanclub, Cheap Trick, The Posies
janglemod:Mac DeMarco, Beach Fossils, Real Estate, Castlebeat, Vacations, Good Morning
janglesad:DIIV, Wild Nothing, The Sundays, Craft Spells, The Radio Dept., Launder
pop:Taylor Swift, Olivia Rodrigo, Dua Lipa, Francisca Valenzuela
balada:Adele, Lewis Capaldi, Sam Smith, Myriam Hernández
synthpop:Depeche Mode, a-ha, The Weeknd, Aparato Raro
citypop:Mariya Takeuchi, Tatsuro Yamashita, Anri, Taeko Onuki, Lamp, Ginger Root
kpop:NewJeans, BTS, IU, Red Velvet, wave to earth, The Rose
disco:Donna Summer, Chic, Bee Gees, ABBA
hyperpop:Charli xcx, 100 gecs, A. G. Cook, SOPHIE
latinpop:Shakira, Kali Uchis, Camila Cabello, Mon Laferte, Silvana Estrada, Natalia Lafourcade
jazz:Ella Fitzgerald, Bill Evans, Chet Baker, Laufey
jazzm:Miles Davis, Billie Holiday, Melissa Aldana, Art Blakey
bebop:Charlie Parker, Dizzy Gillespie, Bud Powell, Thelonious Monk
modal:Miles Davis, John Coltrane, Herbie Hancock, McCoy Tyner
cool:Dave Brubeck, Chet Baker, Stan Getz, Gerry Mulligan
fusion:Weather Report, Return to Forever, Mahavishnu Orchestra, Snarky Puppy
smooth:George Benson, Grover Washington Jr., Sade, Kenny G
manouche:Django Reinhardt, Stéphane Grappelli, Biréli Lagrène, Ángel Parra Trío
latinjazz:Tito Puente, Chucho Valdés, Mongo Santamaría, Michel Camilo
soul:Erykah Badu, D'Angelo, Hiatus Kaiyote, Daniel Caesar, Tom Misch
soulcl:Otis Redding, Aretha Franklin, Al Green, Marvin Gaye
rnb:SZA, Frank Ocean, H.E.R., Steve Lacy, Daniel Caesar, Brent Faiyaz, dhruv
funk:James Brown, Vulfpeck, Parliament, Los Tetas, Cory Wong
blues:B.B. King, Muddy Waters, Stevie Ray Vaughan, El Cruce
gospel:Kirk Franklin, Mahalia Jackson, Sam Cooke, The Staple Singers
lofi:Nujabes, J Dilla, Jinsang, idealism
boombap:A Tribe Called Quest, Nas, Gang Starr, Tiro de Gracia
trap:Travis Scott, Metro Boomin, Bad Bunny, Pablo Chill-E
drill:Pop Smoke, Central Cee, Headie One, Chief Keef
reggaeton:Daddy Yankee, Tego Calderón, Karol G, Cris MJ
house:Frankie Knuckles, Daft Punk, Disclosure, Kaytranada
deephouse:Larry Heard, Kerri Chandler, Moodymann, Ricardo Villalobos
techno:Jeff Mills, Derrick May, Charlotte de Witte, Carl Craig
dnb:LTJ Bukem, Goldie, PinkPantheress, Roni Size
futurebass:Flume, San Holo, Illenium, Porter Robinson
synthwave:Kavinsky, The Midnight, Com Truise, Timecop1983
triphop:Portishead, Massive Attack, Tricky, Morcheeba
bossa:João Gilberto, Antônio Carlos Jobim, Astrud Gilberto, Nara Leão
bolero:Lucho Gatica, Los Panchos, Armando Manzanero, Mon Laferte
samba:Cartola, Beth Carvalho, Jorge Ben Jor, Paulinho da Viola
cumbia:Chico Trujillo, La Sonora Palacios, Los Ángeles Azules, Celso Piña
salsa:Héctor Lavoe, Rubén Blades, Celia Cruz, Willie Colón
bachata:Juan Luis Guerra, Romeo Santos, Aventura, Luis Segura
tango:Carlos Gardel, Astor Piazzolla, Aníbal Troilo, Adriana Varela
cancion:Víctor Jara, Violeta Parra, Inti-Illimani, Quilapayún, Natalia Lafourcade
cueca:Los Chileneros, Hernán Núñez, Los Trukeros, Mario Rojas
trova:Silvio Rodríguez, Pablo Milanés, Manuel García, Carlos Varela
flamenco:Paco de Lucía, Camarón de la Isla, Rosalía, Tomatito
mpb:Caetano Veloso, Gal Costa, Djavan, Milton Nascimento
folk:Bob Dylan, Joan Baez, Joni Mitchell, Woody Guthrie
country:Johnny Cash, Dolly Parton, Willie Nelson, Kacey Musgraves
celta:The Chieftains, Enya, Clannad, Loreena McKennitt
reggae:Bob Marley, Toots and the Maytals, Gondwana, Peter Tosh
ska:The Specials, Los Fabulosos Cadillacs, Madness, The Skatalites
dub:King Tubby, Lee "Scratch" Perry, Augustus Pablo, Mad Professor
clasica:Chopin, Mozart, Debussy, Bach
cine:Hans Zimmer, Ennio Morricone, Ryuichi Sakamoto, Joe Hisaishi
fantasia:Howard Shore, Koji Kondo, Nobuo Uematsu, Joe Hisaishi
terror:Bernard Herrmann, John Carpenter, Goblin, Akira Yamaoka`;
/* recursos que más aparecen en cada género */
const H = `
indie:plagal nubla bemol7 cielo sincasa|chile:plagal nubla escalera bemol7 vaiven|clasico:bemol7 plagal linea bemol3|alter:subem lamento marea cruce|grunge:cruce lamento subem|punk:plagal cielo sincasa|poppunk:sincasa cielo apaga plagal|postpunk:lamento menores subem marea|garage:bemol3 bemol7 plagal|hard:lamento cruce subem|metal:semitono cruce|prog:dorico pedalm marea semitono|math:vaiven sospecha pedal media regreso|emo:marea subem lamento aire|midwest:vaiven media sospecha pedal plagal|postrock:pedal plagal vaiven sospecha|britpop:apaga bemol7 empuje3 linea|surf:lamento noche menores|psico:bemol7 mayor2 nubla vecino
shoegaze:pedal plagal nubla mayor2 vaiven|dream:vaiven nubla pedal media vuelta|nugaze:aire marea pedalm|blackgaze:marea lamento pedalm|grungegaze:cruce aire semitono|slowcore:vaiven plagal linea|ethereal:pedalm aire marea|space:dorico aire|ambient:vaiven pedal mayor2|dreamwave:vaiven regreso nubla
triste:lamento aire marea subem|indiepop:regreso vaiven empuje2 escalera luzsombra|indiefolk:linea plagal cielo sospecha|bedroom:regreso nubla vaiven empuje3 medio|lofiindie:apaga bemol7 escalera|chamber:linea empuje3 media nubla|synthindie:marea subem lamento
jangle:cielo sincasa plagal linea regreso|paisley:bemol7 pedal bemol3|dunedin:plagal cielo|c86:cielo plagal sincasa|twee:vuelta regreso plagal|college:sospecha pedal cielo|dolewave:plagal vuelta|folkrock:bemol7 linea plagal|powerpop:apaga empuje3 bemol7 linea|janglemod:regreso vaiven casa7 escalera|janglesad:pedalm marea subem
pop:sincasa cielo vuelta plagal|balada:linea nubla empuje3 apaga|synthpop:marea subem lamento|citypop:regreso empuje3 tritono casa7 empuje2|kpop:empuje3 medio regreso prestado|disco:noche quintasm dorico|hyperpop:sincasa cielo prestado|latinpop:noche lamento marea
jazz:regreso tritono empuje2 vuelta casa7|jazzm:noche quintasm vecinom|bebop:regreso empuje2 tritono empujeV|modal:dorico semitono|cool:regreso medio tritono nubla|fusion:dorico semitono vecinom|smooth:regreso empuje3 prestado|manouche:noche mayormenor|latinjazz:noche polvo quintasm
soul:dorico quintasm polvo vecinom|soulcl:empuje3 vuelta plagal casa7|rnb:vecinom mayormenor quintasm semitono|funk:dorico menores|blues:casa7 empujeV|gospel:casa7 empuje2 nubla regreso
lofi:polvo quintasm vecinom mayormenor|boombap:polvo aire noche|trap:lamento menores marea|drill:semitono lamento|reggaeton:marea lamento noche|house:dorico marea quintasm|deephouse:dorico vecinom aire|techno:semitono aire|dnb:aire marea pedalm|futurebass:sincasa empuje3 prestado|synthwave:marea lamento subem|triphop:polvo aire semitono
bossa:regreso tritono medio nubla empuje2|bolero:noche mayormenor polvo|samba:vuelta empuje2 regreso|cumbia:noche lamento marea|salsa:noche lamento quintasm|bachata:lamento noche marea|tango:noche mayormenor lamento|cancion:subem marea noche|cueca:regreso plagal|trova:linea medio empuje3 nubla|flamenco:semitono lamento|mpb:nubla tritono medio prestado
folk:plagal cielo linea|country:plagal empujeV cielo|celta:lamento subem|reggae:plagal vuelta cielo|ska:vuelta plagal regreso|dub:aire lamento|clasica:linea empujeV regreso|cine:aire marea pedalm mayormenor|fantasia:mayor2 plagal vaiven|terror:semitono noche`;
for (const l of G.trim().split('\n')) { const i = l.indexOf(':'), p = M.PRE.find(p => p.id === l.slice(0, i)); if (!p) throw Error(l); p.art = l.slice(i + 1).split(', ').map(n => { let k = M.ARTISTS.findIndex(a => a.n === n && (a.full || a.g === p.id)); if (k < 0) k = M.ARTISTS.push({ n, w: p.n, m: p.m, bpm: p.bpm, rh: p.rh, snd: p.snd, g: p.id, d: '', r: [] }) - 1; return k; }); }
for (const l of H.trim().split(/[\n|]/)) { const [id, v] = l.split(':'), p = M.PRE.find(p => p.id === id); if (!p) throw Error('género ' + id); p.mv = v.split(' '); for (const x of p.mv) if (!M.MV[x]) throw Error('recurso ' + x); }
for (const p of M.PRE) if (!p.mv) throw Error('sin recursos ' + p.id);
/* energía: rasgueos y velocidades para rotar cuando el artista o el género no traen uno propio */
M.VAR = {
  rasgueo: ['D---D-U---U-D-U-', 'D-dUD-dUD-dUx-dU', 'D-U-x-U-D-U-x-U-', 'D-D-D-DUD-D-D-DU'], pulso: ['D-D-D-D-D-D-D-DU', 'D---D---D-U-D-U-', 'D-dUx-dUD-dUx-dU', 'D-U-D-U-D-U-D-U-'],
  jangle: ['D-u-D-U-d-U-D-U-', 'D---x-U-D-U-x-U-', 'D-uUD-uUd-uUD-uU', 'D-----U-x-U---u-'], movido: ['D-dUD-dUD-dUx-dU', 'D-DUx-DUD-DUx-DU', 'D-U-x-U-D-U-x-U-', 'D-dUx-dU-UdUx-dU'],
  balada: ['D-------d---d-u-', 'D---d-u-D-u-d-u-', 'D-----u-D---d-u-'], lofi: ['D--x--u-d--x-u--', 'D---x-uU--uUx-u-', 'D-----U-x-U---u-'], bossa: ['D--d--D---d--D--', 'D--uD-U-x-uUD-u-', 'D--dx-d-D--dx-du'],
  muro: ['D-D-U-U-D-D-U-U-', 'D-DUD-D-D-DUD-D-', 'D-------D---D-U-'], punk: ['D-D-D-D-D-D-D-D-', 'D-D-D-DUD-D-D-DU', 'D-xUD-xUD-xUDUxU'], reggae: ['--U---U---U---U-', '--Uu--U---Uu--U-'],
  disco: ['D-xux-Du-xU-x-du', 'x-dUx-dUx-dUx-dU', 'D-xUx-xU-UxUx-xU'], baile: ['D-dUx-dUD-dUx-uU', 'D---D-uUx-U-D-uU', 'x-dUx-dUx-dUx-dU'], surf: ['D-U-x-UuD-U-x-Uu', 'D-D-x-U-D-D-x-U-'], medio: ['D---x-dU-UdUx-dU', 'D---x-U-D-uUx---'], arpegio: ['D---D-U-D-U---U-', 'D---d-u-D-u-d-u-']
};
/* otra energía que la anterior: {i, m, bpm, rh, str} */
M.energy = (a, last = -1, rnd = Math.random) => {
  const gt = /^guitarra/.test(a.snd), jit = (.95 + rnd() * .1);
  if (a.r.length) { let c = a.r.map((x, i) => [x, i]).filter(([, i]) => i !== last); if (!c.length) c = [[a.r[0], 0]]; const [x, i] = c[Math.floor(rnd() * c.length)], V = gt && M.VAR[x.rh] || []; return { i, m: x.m, bpm: Math.round(x.bpm * jit), rh: x.rh, str: gt ? (x.st && (a.r.length > 2 || rnd() < .5) ? x.st : V[Math.floor(rnd() * V.length)] || '') : '' }; }
  const V = gt && M.VAR[a.rh] || []; let i = Math.floor(rnd() * (V.length + 1)); if (i === last) i = (i + 1) % (V.length + 1); return { i, m: a.m, bpm: Math.round(a.bpm * (.93 + rnd() * .16)), rh: a.rh, str: V[i - 1] || '' };
};
/* colores de un género, sacados de sus esquemas */
const genPal = p => { const b = {}; for (const x of p.p) for (const t of x.s.split(' ')) { const [r, q] = t.split(':'), k = r + ':' + (q || ''); b[k] = Math.min(4, (b[k] || 0) + 1); } return Object.entries(b); };
/* compone: elige un recurso, lo rodea con los colores del mundo y se queda con lo que mejor fluye */
const seen = [], used = [];
M.compose = (key, mv, pal, { rnd = Math.random, n: want, fit } = {}) => {
  const mi = M.minorish(key.m), k0 = { r: 0, m: key.m }, st = M.SC[key.m].st, pick = L => L[Math.floor(rnd() * L.length)], P = t => M.fromPreset(t, 0)[0], bag = pal.flatMap(([t, w]) => Array(w).fill(t)), ok = mv.filter(v => (M.MV[v].mo === 'm') === mi), use = ok.length ? ok : Object.keys(M.MV).filter(v => (M.MV[v].mo === 'm') === mi).slice(0, 6);
  const lush = pal.reduce((a, [t, w]) => a + (/7|9|11|13|add|sus|6/.test(t.split(':')[1] || '') ? w : 0), 0) / Math.max(1, bag.length), pw = pal.length && pal.every(([t]) => t.split(':')[1] === '5');
  const byR = {}; for (const t of bag) { const [r, q] = t.split(':'); (byR[r] ??= []).push(q || ''); }
  const fam = M.family(k0, lush > .4 ? 4 : 3).filter(c => !/dim|b5|aug|mmaj/.test(c.q));
  /* viste un acorde con los colores del mundo sin cambiarle la función */
  const dress = c => { const tr = M.triad(c), dom = M.isDom(c), o = (byR[c.r] || []).filter(q => M.triad({ ...c, q }) === tr && M.isDom({ ...c, q }) === dom); if (o.length && rnd() < .75) return { ...c, q: pick(o) }; if (dom) return c; if (lush < .3 && (tr === '' || tr === 'm')) return { ...c, q: tr }; if (lush > .6 && c.q === tr) { const v = (tr === 'm' ? ['m7', 'm7', 'm9', 'm11'] : tr === '' ? ['maj7', 'add9', '6', 'maj9'] : []).filter(q => M.Q[q].i.every(x => st.includes(M.mod(c.r + x[1])))); if (v.length) return { ...c, q: pick(v) }; } return c; };
  const core = (L => pick(L.length ? L : use))(use.filter(v => !used.slice(0, Math.min(3, use.length - 1)).includes(v))), common = (a, b) => { const x = M.pcs(a), y = M.pcs(b); return x.filter(p => y.includes(p)).length; }, cand = [];
  for (let z = 0; z < 220; z++) {
    const v = M.MV[z < 180 ? core : pick(use)], cell = M.fromPreset(v.s, 0), n = want || pick([4, 4, 4, 4, 5, 5, 6, 3]); let L = cell.map(c => ({ ...c, mv: 1 }));
    if (L.length < n - 1 && rnd() < .35) { const w = M.MV[pick(use)]; if (w !== v) { const x = M.fromPreset(w.s, 0); if (x.length + L.length <= Math.max(n, 5)) L = rnd() < .5 ? [...L, ...x] : [...x, ...L]; } }
    let g = 0; while (L.length < n && g++ < 20) { const c = rnd() < .62 && bag.length ? P(pick(bag)) : { ...pick(fam) }; const at = rnd() < .5 ? L.length : 0; const near = at ? L.at(-1) : L[0], far = at ? L[0] : L.at(-1); if (c.r === near.r || (c.r === far.r && L.length > 2 && rnd() < .8)) continue; at ? L.push(c) : L.unshift(c); }
    L = L.map(c => ({ ...dress(c), b: c.b ?? null })); if (pw) L = L.map(c => ({ ...c, q: '5' }));
    if (rnd() < .4) L.push(...L.splice(0, Math.floor(rnd() * L.length)));
    const N = L.length, tri = c => c.r + M.triad(c); if (N < 3 || L[0].r === L.at(-1).r && tri(L[0]) === tri(L.at(-1)) || L.some((c, i) => i && tri(c) === tri(L[i - 1]) && c.q === L[i - 1].q) || new Set(L.map(c => c.r)).size < Math.min(3, N)) continue;
    const out = L.filter(c => !M.inKey(c, k0)).length; if (out > Math.max(1, Math.floor(N / 2)) || L.filter(M.isDom).length > Math.ceil(N / 2)) continue;
    const f = M.flow(L, k0), sig = L.map(tri).join(), smooth = L.reduce((a, c, i) => a + Math.min(2, common(c, L[(i + 1) % N])), 0) / N, old = seen.indexOf(sig);
    if (!f.F.includes('c') && rnd() < .8) continue; if (Math.min(...f.st.map(x => x[0])) < -.6) continue;
    cand.push([(v.id === core ? 1.2 : 0) + f.v * 1.1 + smooth * .55 + (out === 1 ? .35 : 0) + (N > 3 ? .3 : 0) + (fit ? fit(L) : 0) + rnd() * 1.1 - (old >= 0 ? 2.5 : 0), L, v, sig]);
  }
  if (!cand.length) return null; cand.sort((a, b) => b[0] - a[0]); const [, L, v, sig] = cand[Math.floor(rnd() * Math.min(8, cand.length))]; used.unshift(v.id); used.length = Math.min(used.length, 6); seen.unshift(sig); seen.length = Math.min(seen.length, 40);
  const D = { 3: [[4, 4, 8], [8, 4, 4], [6, 2, 8]], 4: [[4, 4, 4, 4], [4, 4, 4, 4], [4, 4, 4, 4], [6, 2, 4, 4], [4, 4, 6, 2], [2, 2, 4, 8]], 5: [[4, 4, 4, 2, 2], [4, 2, 2, 4, 4], [2, 2, 4, 4, 4]], 6: [[4, 4, 2, 2, 2, 2], [2, 2, 4, 2, 2, 4], [4, 2, 2, 4, 2, 2]] }[L.length] || [L.map(() => 4)], d = pick(D);
  return Object.assign(M.transpose(L.map(({ mv, ...c }, i) => ({ ...c, t: d[i] })), key.r), { from: 'r:' + v.id });
};
M.own = (a, key, rnd = Math.random) => { const p = M.PRE.find(p => p.id === a.g), pal = a.pal?.[key.m] || Object.values(a.pal || {})[0] || genPal(p), L = M.compose(key, a.mv || p.mv, pal, { rnd }) || M.original(key, a.g, 1, 'verso', 'auto'); return !a.full && /power|blues/.test(p.taste[0]) ? Object.assign(M.mood(L, key, p.taste[0]).map(c => ({ ...c })), { from: L.from }) : L; };
M.genPal = genPal;
/* acordes mayores y menores que comparten dos notas: solo una se mueve */
M.oneNote = c => { const t = M.triad(c); return t === '' ? [[c.r, 'm', 'Baja la tercera medio paso'], [c.r + 9, 'm', 'La quinta sube a la sexta'], [c.r + 4, 'm', 'La raíz baja medio paso']] : t === 'm' ? [[c.r, '', 'Sube la tercera medio paso'], [c.r + 3, '', 'La raíz baja un paso entero'], [c.r + 8, '', 'La quinta sube medio paso']] : []; };
/* espejo: da vuelta cada tríada alrededor del centro entre la casa y su quinta */
M.mirror = (L, key) => L.map(c => { const t = M.triad(c), mn = t === 'm' || t === 'dim', r = M.mod(2 * key.r + 7 - c.r - 7), q = t === 'dim' ? 'dim' : mn ? (M.isDom(c) ? 'm7' : c.q === 'm' ? '' : 'maj7') : M.isDom(c) ? 'm6' : c.q === '' ? 'm' : 'm7'; return { ...c, r, q, b: null }; });
/* capo: en qué traste la canción cae en las formas más fáciles */
const EASY = { '0': 2, '2': 1, '4': 1, '5': 5, '7': 1.5, '9': 1, '0m': 5, '2m': 1, '4m': 1, '5m': 6, '7m': 6, '9m': 1, '11m': 5, '11': 5 };
M.capos = L => { const u = [...new Map(L.map(c => [c.r + M.triad(c), c])).values()]; return [...Array(8)].map((_, f) => ({ f, s: u.reduce((a, c) => a + (EASY[M.mod(c.r - f) + (/^(m|dim)$/.test(M.triad(c)) ? 'm' : '')] ?? 6), 0) / u.length + f * .12 })).sort((a, b) => a.s - b.s); };
/* golpes repartidos lo más parejo posible en 16 casillas */
M.spread = (n, turn = 0) => [...Array(16)].map((_, i) => ((i + turn) * n) % 16 < n);
/* de dónde nace una progresión, para explicarla */
M.src = f => !f ? null : f.startsWith('r:') ? M.MV[f.slice(2)] : M.ARQ[f];
}
