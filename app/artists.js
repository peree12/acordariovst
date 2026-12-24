/* Referencias de artistas. "ref": acordes publicados de una canción, en grados. "idea": progresión inventada aquí, en su onda.
   Tras el nombre puede venir @velocidad@ritmo@rasgueo@escala: cada canción trae su propia energía. El rasgueo es una sugerencia para tocarla, no una transcripción. */
{
const T = `
Mac DeMarco|mayor|100|jangle|guitarra2|janglemod|Acordes simples y un bemol siete que tuerce todo al final. A veces corre, a veces se echa a dormir.|ref:Freaking Out the Neighborhood, verso@148@movido@D---D-U---U-D-U-=0: 6:m7b5 9:m7 2:m7 10: 7:|ref:Freaking Out the Neighborhood, coro@148@movido@D-U-x-U-D-U-x-U-=2:m7:2 4:m7:2 9:m7|ref:Blue Boy, coro@82@jangle@D---x-U-D-U-x-U-=0: 2:m 9:m 10:|ref:My Kind of Woman, coro@80@balada@D-------D---d-u-=0::2 2:m:2 4:m:2 5::2 2:m:8|ref:Chamber of Reflection@128@sostenido@D---------------=2:m7:2 4:m7:2 5:maj7 2:m7:2 4:m7:2 9:m7
boy pablo|mayor|128|movido|guitarra2|indiepop|Indie pop que salta: séptimas brillantes, contratiempo y un acorde 7 que empuja de vuelta.|ref:Yeah (Fantasizing), verso@128@movido@D-dUD-dUD-dUx-dU=0:maj7 2:m7 4:m7 2:m7:2 7:7:2|ref:Yeah (Fantasizing), coro@128@movido@D-DUx-DUD-DUx-DU=5:maj7 2:m7 0:maj7 0:7|ref:Everytime, intro@102@movido@D-dUx-dU-UdUx-dU=2:m7b5 7:7 5:maj7:8|ref:Everytime, coro@102@movido@D-dUx-dU-UdUx-dU=5:maj7 2:m7 0:maj7 9:7|ref:hey girl, verso@100@baile@D---D-uUx-U-D-uU=0: 5:maj7 4:m7:2 9:m7:2 2:m7|ref:hey girl, coro@100@baile@D-dUx-dUD-dUx-uU=0: 9:m 5: 7:|ref:Losing You, intro@104@movido@D-U-x-U-DUU-x-U-=2:m 7: 0: 5:|ref:sick feeling, coro@116@baile@x-dUx-dUx-dUx-dU=5:maj7 4:7 9:m7 7:m7:2 0:7:2|ref:wtf@128@surf@D-D-x-U-D-D-x-U-=0:maj7 1:m7b5 2:m7 7:7|ref:Honey, verso@92@jangle@D-----U-x-U---u-=0:maj7 10:maj7 5:maj7:8
Cuco|mayor|80|lofi|electrico|bedroom|Escalera de séptimas que baja de a una. Romántico, con sintes tibios.|ref:Lo Que Siento@82@lofi=5:maj7 4:m7 2:m7 0:maj7|idea:Para bailar pegado@94@bossa=2:m9 7:13 4:m7 9:7|idea:Con más pulso@108@baile=5:maj7 5:m6 4:m7 9:7
wave to earth|mayor|92|balada|guitarra2|bedroom|Jazz suave que se mueve por debajo: novenas, un acorde a un semitono y el paseo que se vuelve menor.|ref:peach eyes, coro@104@bossa@D--uD-U-x-uUD-u-=2:m9 7:13 0:maj9 9:m7|ref:peach eyes, vuelta@104@bossa@D--uD-U-x-uUD-u-=10:maj7 9:m7 5:maj7:2 4:m7:2 2:m9:2 7:sus4:2|ref:surf, coro@112@surf@D-U-x-UuD-U-x-Uu=0:maj7 2:m9 1:7#9 0:maj7|ref:light, verso@108@movido@D---D-uUD-uUD-U-=0: 4:m 11:m 2:|ref:light, coro@108@pulso@D-D-D-DUD-D-D-DU=0: 7: 2::8|ref:daisy.@82@lofi@D---x-uU--uUx-u-=2:m7 4:m7 3:m7:2 2:m7:2 5:maj7|ref:ride@96@pulso@D-----uUx-----uU=0:maj7 9:m 5:maj7 5:m6|ref:seasons@84@balada@D-------d-u-d-u-=0:maj7 0:7 5:maj7 5:m6|ref:bad, coro@136@seis@D-------u---d---=0:maj7 4:m7 7:m7 9:7 2:m7 5:m|ref:homesick@88@lofi@D--ux---D-u-x-u-=0:maj7 0:m 11:m7 4:7
grentperez|mayor|96|bossa|guitarra|bedroom|Jazz de pieza: paseo, tensión y casa, con un 7 que da la vuelta.|ref:Cherry Wine@96@bossa@D--dx-d-D--dx-du=2:m7 7:7 0:maj7 9:m7:2 9:7:2|idea:Más saltada@116@surf@D-uUx-uUD-uUx-uU=0:maj9 0:7 5:maj7 5:m6|idea:De noche@78@lofi@D---x-u---uUx-u-=5:maj9 4:7#9 9:m9 2:9
Laufey|mayor|150|bossa|guitarra|jazz|Bossa y jazz clásico con voz pop. Novenas, trecenas y un 7♯5 coqueto.|ref:From The Start=2:m9 7:13 0:maj7:8|ref:From The Start, giro=2:m9 7:13 4:m7 9:7#5
Clairo|mayor|110|pulso|guitarra2|indiepop|Pocos acordes en vuelta que casi nunca llegan a casa, con pulso firme.|ref:Sofia@113@pulso@D-D-D-D-D-D-D-DU=5: 7: 4:m 9:m|ref:Bags@104@pulso@D---D---D-U-D-U-=5: 9:m 7::8|idea:Más bailable@120@baile@D-uUx-uUD-uUx-uU=2:m7 7: 0:maj7 9:m7
The Smiths|mayor|140|jangle|guitarra2|jangle|Arpegios que brillan, séptimas y acordes abiertos. La madre del jangle.|ref:This Charming Man, verso@208@surf@D-U-D-U-D-U-D-U-=2:m7 5: 0::8|ref:This Charming Man, coro@208@surf@D---D-U-D-U-D-U-=5:maj9 7:6 9:m7:8
Slowdive|mayor|96|muro|guitarra3|shoegaze|Cuerdas al aire que suenan contra el acorde, mucha reverb y delay.|ref:Alison, verso=5:maj7 7:add11|ref:Alison, coro=0: 5:maj7|ref:When the Sun Hits=0:6 4:m 5: 7:6
Beach House|mayor|74|arpegio|electrico|dream|Vuelta simple con órgano y arpegio. La magia está en el sonido y la repetición.|ref:Space Song=0: 9:m 2:m 4:m
My Bloody Valentine|mayor|112|muro|guitarra3|shoegaze|Acordes que se doblan con la palanca, volumen y ambigüedad.|idea:0:sus2 5:add9 0:sus4 10:add9
DIIV|menor|148|movido|guitarra3|janglesad|Líneas de guitarra que giran sobre pocos acordes, motor de batería.|idea:Motor@152@movido@D-D-D-DUD-D-D-DU=0:m7 3:add9 8:maj7 10:sus2|idea:Más nublada@124@muro@D-D-U-U-D-D-U-U-=8:maj7 3:add9 0:m7 5:m7
Men I Trust|menor|92|lofi|electrico|dream|Cuatro séptimas en vuelta. El coro pasa de menor a mayor sobre la misma nota.|ref:Show Me How, verso=0:m7 3:maj7:4:10 8:maj7 5:m7|ref:Show Me How, coro=0:maj7 8:maj7 5:m7 7:7
Real Estate|mayor|122|jangle|guitarra2|jangle|Jangle soleado, guitarras entrelazadas y maj7 sin apuro.|idea:Tarde de sol@122@jangle@D-u-D-U-d-U-D-U-=0:maj7 5:add9 2:m7 7:sus4|idea:Con prisa@142@movido@D-U-x-U-D-U-x-U-=0:add9 4:m7 5:maj7 0:add9
Homeshake|dorica|84|lofi|guitarra2|indie|Lento, con novenas y groove de R&B medio dormido.|idea:0:m9 5:9 3:maj9 2:m7
beabadoobee|mayor|108|rasgueo|guitarra4|bedroom|Indie de los 90: add9 y sus con distorsión en el coro.|idea:Verso limpio@112@movido@D---D-U---U-D-U-=0:add9 4:m7 5:sus2 7:sus4|idea:Coro con ampli@132@punk@D-D-D-DUD-D-D-DU=5:add9 0:add9 7:sus4 9:m7
Tame Impala|menor|116|house|electrico|indie|Vuelta menor sobre un bajo que canta. En el coro aparece un acorde a un semitono de casa.|ref:The Less I Know The Better, verso=0:m 10: 3: 7:m|ref:The Less I Know The Better, coro=3: 0:m 1:maj7
TV Girl|mayor|103|lofi|piano|indie|Vuelta de los 50 con séptimas, samples y batería de hip hop. Dulce con letra amarga.|ref:Lovers Rock, verso=0: 9:m7 2:m7 7:6
The Marías|menor|90|bossa|guitarra2|dream|Bolero, jazz y dream pop en penumbra.|idea:0:m9 8:maj7 5:m9 7:7b9
Daniel Caesar|mayor|75|seis|guitarra2|soul|Solo séptimas. La tensión se vuelve menor y el final viene prestado de otra escala.|ref:Best Part=0:maj7 7:m7 5:maj7 8:maj7
Radiohead|mayor|92|arpegio|guitarra2|alter|Un mayor donde esperabas un menor y después el paseo se apaga.|ref:Creep@92@rasgueo@D---D-dUD-dUD-dU=0: 4: 5: 5:m|idea:Más inquieta@138@pulso@D-D-D-D-D-DUD-D-=0:add9 4:7 9:m7 5:m6
Los Bunkers|menor|124|rasgueo|guitarra2|britpop|Rock chileno con raíz sesentera: el bajo baja escalón por escalón hasta la tensión.|ref:Llueve Sobre la Ciudad, intro=0:m 7:m 8: 7:7|ref:Llueve Sobre la Ciudad, verso=0:m 10: 8: 7:7
The Cure|mayor|150|jangle|guitarra2|postpunk|Cuatro acordes que giran toda la canción. La melodía va en el sinte y la guitarra.|ref:Just Like Heaven@150@movido@D---D-U-D-U-D-U-=0: 7: 2:m 5:|idea:De otoño@128@pulso@D-D-D-D-D-D-D-D-@menor=0:m 8:maj7 5:m7 3:
Nirvana|menor|116|muro|guitarra4|grunge|Quintas que saltan de a cuatro trastes. Suave en el verso, muro en el coro.|ref:Smells Like Teen Spirit=0:5 5:5 3:5 8:5
Mariya Takeuchi|menor|103|disco|electrico|citypop|Cadena de quintas con novenas que nunca se detiene y un dominante inesperado.|ref:Plastic Love, verso=5:m9 10:7b9 7:m7 0:m7|ref:Plastic Love, giro=5:m9 1:9 0:m7 5:9
Antônio Carlos Jobim|mayor|120|bossa|guitarra|bossa|El bajo baja de a un semitono mientras la melodía casi no se mueve.|ref:Corcovado, primera frase=9:m6 4:7b9:4:8 7:m7:2 0:9:2 5:maj7|ref:Corcovado, segunda frase=5:m6 4:m7 9:m7
Joji|mayor|89|balada|electrico|bedroom|Vuelta de los 50 lenta, con un 7 al final que duele y empuja.|ref:Slow Dancing in the Dark=0:maj7 9:m7 2:m7 4:m7:2 4:7:2
Phoebe Bridgers|mayor|107|pulso|guitarra2|triste|Acordes de campamento, pero parte desde el paseo: siempre parece ir a medio camino.|ref:Motion Sickness, verso=5: 0: 5: 0: 9:m:2 0::2 7: 5:|ref:Motion Sickness, coro=5: 0: 7: 5:
Los Prisioneros|menor|120|disco|electrico|synthindie|Dos acordes que avanzan como tren y un coro que abre a la luz.|ref:Tren al Sur, verso=0:m 8:|ref:Tren al Sur, coro=10: 3::2 0:m:2 7:m
Natalia Lafourcade|menor|92|arpegio|guitarra|cancion|Raíz latinoamericana: parte en la sombra y vuelve una y otra vez a la luz.|ref:Hasta la Raíz=0:m:8 3::8 8::8 3::8
The Strokes|mayor|106|pulso|guitarra2|indie|Dos guitarras rectas que se responden, siempre abajo y sin apurarse.|ref:Someday, verso@106@movido@D-dUD-dUD-dUD-dU=0: 2:m7 5: 0:|ref:Someday, coro@106@movido@D-DUD-DUD-DUD-DU=0::2 7::2 9:m 5: 0:|idea:A la carrera@148@punk@D-D-D-D-D-D-D-D-=0: 4:m 5: 5:m
Arctic Monkeys|menor|140|pulso|guitarra2|indie|Poca armonía y mucha batería: dos o tres menores que dan vueltas.|ref:505@140@pulso@D-------D---D-U-=5:m:8 7:m:8|idea:Con filo@172@punk@D-xUD-xUD-xUDUxU=0:m 3: 7:m 5:m|idea:De madrugada@86@medio@D---x-U-D-uUx---=0:m7 5:9 8:maj7 7:7
Alvvays|mayor|117|movido|guitarra3|indiepop|Cuatro acordes luminosos con ruido y reverb. La melodía hace el resto.|ref:Archie, Marry Me@117@movido@D-D-D-DUD-D-D-DU=0: 7: 2:m 5:|idea:Más rápida@160@punk@D-D-D-D-D-D-D-DU=5:maj7 0:add9 7:sus4 9:m7
Pixies|mayor|82|rasgueo|guitarra4|alter|Un mayor fuera de la familia en el momento justo. Suave y después a gritos.|ref:Where Is My Mind?@82@rasgueo@D---D-dUD---D-dU=0: 9:m 4: 5:
Weezer|menor|76|rasgueo|guitarra4|poppunk|Verso relajado casi reggae y coro con todo el amplificador.|ref:Say It Ain't So@76@reggae@D---x-dU--dUx---=0:m 7: 8: 3:
Oasis|menor|87|rasgueo|guitarra|britpop|Dos dedos que no se mueven y el resto cambia por debajo.|ref:Wonderwall@87@rasgueo@D-D-D-DU-UD-DUDU=0:m7:2 3::2 10:sus4:2 5:7sus4:2
Soda Stereo|menor|122|movido|guitarra4|clasico|Cuatro acordes que caen una y otra vez, con una guitarra que empuja.|ref:De Música Ligera@122@movido@D-D-D-DUD-D-D-DU=0:m 8: 3: 10:|idea:Más sensual@96@disco@D-xux-Du-xU-x-du=0:m9 3:maj7 8:maj7 7:7
The Cranberries|menor|84|muro|guitarra4|alter|La misma vuelta de principio a fin: lo que crece es el volumen.|ref:Zombie@84@muro@D---D-D-D-DUD-D-=0:m 8: 3: 10:
Daft Punk|dorica|116|disco|electrico|house|Funk en vuelta que nunca descansa: ningún acorde se siente como el final.|ref:Get Lucky@116@disco=0:m7 3: 7:m7 5:
Candelabro|mayor|113|pulso|guitarra2|chile|Rock con saxos y coros: séptimas que bajan despacio y de golpe se vuelve himno.|ref:Fracaso, verso@113@pulso@D-----U-D---D-U-=5:maj7:8 4:m7 2:m 0:maj7:8|ref:Fracaso, coro@113@movido@D-D-D-DUD-D-D-DU=5:maj7 0: 4:m 2:m7:2 0:maj7:2|ref:Domingo de ramos@130@arpegio@D---D-U-D-U---U-=0::8 5::8|ref:Domingo de ramos, final@130@muro@D-D-U-U-D-D-U-U-=4:m 0: 5: 7:|ref:Prisión de carne@84@medio@D---x-dU-UdUx-dU@dorica=0:m7:8 7:m7 0:m 10: 0:m7 5::8
Asia Menor|mayor|176|movido|guitarra2|chile|Punk de arte y math rock: mayores que no son de la familia, cuerdas al aire y mucha velocidad.|ref:Doce@188@punk@D-D-D-D-D-D-D-DU=5: 0: 3: 10:|ref:Patio@176@movido@D-U-D-U-x-U-D-U-=0: 0:maj7 5:maj7 11:m|ref:La Naturaleza, verso@138@arpegio@D-u-D-u-D-uUD-u-=0:6 5:maj7 0:6 5:maj7|ref:La Naturaleza, final@138@muro@D-D-U-U-D-DUD-DU=0::2 5::2 4:m:2 7:7:2|ref:Lento@92@balada@D-------d---d-u-=0: 9:m 5:m 5:maj7
Estoy Bien|mayor|140|movido|guitarra4|chile|Emo a la chilena: acordes conocidos, tocados con todo y con la garganta apretada.|ref:Piel@130@movido@D-D-D-DUD-D-D-DU=0: 7: 9:m 5:|ref:Las Ciudades@150@punk@D-D-D-D-D-D-D-D-=9:m 0: 5: 5:maj7|ref:Ahora@138@muro@D-DUD-D-D-DUD-D-=0: 9:m 5: 2:m
Aeródromo|mayor|124|movido|guitarra3|chile|Indie rock y noise pop de Concepción: melodía dulce, guitarras que raspan.|idea:Parte tranquila@118@jangle@D-u-D-U-d-U-D-U-=0:add9 5:maj7 9:m7 4:m7|idea:Parte que explota@136@muro@D-D-D-DUD-D-D-DU=5:add9 0:add9 4:m7 5:m6|idea:Fiesta de ruido@148@punk@D-D-D-D-D-D-D-DU=0:sus2 9:m7 5:maj9 7:sus4
Niños del Cerro|mayor|140|movido|guitarra3|chile|Dream pop chileno con batería inquieta: maj7 que se alternan y no terminan de caer.|ref:Flores, labios, dedos@158@movido@D-U-x-U-D-U-x-U-=0:maj7 7: 0:maj7 7:|ref:Flores, labios, dedos, coro@158@surf@D-D-x-U-D-D-x-U-=5:maj7 7: 0:maj7 5:maj7|ref:Durmiendo en el Parque@125@jangle@D-u-D-U-d-U-D-U-=2:m7 7: 5:maj7 0:maj7|ref:Daniel@120@movido@D-dUD-dUD-dUx-dU=10:maj7 5:maj7:8 9:m|ref:Canto al Mediodía@86@balada@D---d-u-D-u-d-u-=0: 5:maj7 4:m 2:m7`;
M.ARTISTS = T.trim().split('\n').map(l => { const [n, m, bpm, rh, snd, g, d, ...r] = l.split('|'); return { n, m, bpm: +bpm, rh, snd, g, d, r: r.map(x => { const ref = x.startsWith('ref:'), y = x.slice(ref ? 4 : 5), i = y.indexOf('='), [t, b, h, z, e] = y.slice(0, Math.max(i, 0)).split('@'); return { ref, t: ref ? t : t ? 'Idea propia: ' + t.toLowerCase() : 'Idea propia en su onda', s: y.slice(i + 1), bpm: +b || 0, rh: h || '', st: z || '', m: e || m }; }) }; });
/* toma los colores del artista y arma otra vuelta, nunca la misma */
M.own = (a, key, rnd = Math.random, ref) => {
  const em = ref?.m || a.m, src = ref ? [ref, ref, ...a.r.filter(x => (x.m || a.m) === em)] : a.r, k0 = { r: 0, m: em }, tk = src.flatMap(x => M.fromPreset(x.s, 0)), rel = c => c.r + c.q, seen = a.r.map(x => M.fromPreset(x.s, 0).map(rel)), pool = [...new Map(tk.map(c => [rel(c), c])).values()], qs = { m: [], M: [] };
  const sal = [...new Set((ref ? M.fromPreset(ref.s, 0) : tk).filter(c => !M.inKey(c, k0)).map(rel))], cand = [], flat = ref ? [...new Map(M.fromPreset(ref.s, 0).map(c => [rel(c), c])).values()] : pool;
  tk.forEach(c => (M.triad(c) === 'm' ? qs.m : qs.M).push(c.q)); const fam = M.family(k0, 4).filter(c => !/dim|b5|aug/.test(c.q)); let L;
  for (let t = 0; t < 260; t++) {
    const n = [4, 4, 4, 4, 5, 5, 3][Math.floor(rnd() * 7)]; L = [];
    while (L.length < n) { const own = rnd() < .6, from = own ? (rnd() < .7 ? flat : pool) : fam, c = { ...from[Math.floor(rnd() * from.length)] }; if (!own) { const p = M.triad(c) === 'm' ? qs.m : qs.M, q = p[Math.floor(rnd() * p.length)]; const st = M.SC[em].st; if (q !== undefined && M.triad(c) === M.triad({ ...c, q }) && M.Q[q].i.every(x => st.includes(M.mod(c.r + x[1])))) c.q = q; } if (L.at(-1)?.r !== c.r) L.push({ ...c, b: null }); }
    const s = L.map(rel), sim = seen.some(o => { let hit = 0; for (let i = 0; i < s.length; i++) for (let j = 0; j < o.length - 1; j++) if (s[i] === o[j] && s[(i + 1) % s.length] === o[j + 1]) hit++; return hit > 1; });
    if (!sim && L[0].r !== L.at(-1).r && new Set(L.map(c => c.r)).size >= 3 && L.some(c => M.func(c, k0) === 'c')) { const v = M.flow(L, k0).v + rnd() + (L.length > 3 ? .8 : 0) + (sal.length && L.some(c => sal.includes(rel(c))) ? 2 : 0) - (L.filter(c => sal.includes(rel(c))).length > 2 ? 1.5 : 0); cand.push([v, L]); }
  }
  cand.sort((a, b) => b[0] - a[0]); if (cand.length) L = cand[Math.floor(rnd() * Math.min(6, cand.length))][1];
  const D = { 3: rnd() < .6 ? [4, 4, 8] : [8, 4, 4], 4: [[4, 4, 4, 4], [4, 4, 4, 4], [6, 2, 4, 4], [4, 4, 6, 2], [2, 2, 4, 8]][Math.floor(rnd() * 5)], 5: rnd() < .5 ? [4, 4, 4, 2, 2] : [4, 2, 2, 4, 4] }[L.length]; return M.transpose(L.map((c, i) => ({ ...c, t: D[i] })), key.r);
};
}
/* Artistas por género, para orientarse. Al elegir uno se arma algo nuevo con la paleta del género. */
{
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
M.ARTISTS.forEach(a => a.full = 1);
/* energía: rasgueos y velocidades para rotar cuando el artista o el género no traen uno propio */
M.VAR = {
  rasgueo: ['D---D-U---U-D-U-', 'D-dUD-dUD-dUx-dU', 'D-U-x-U-D-U-x-U-', 'D-D-D-DUD-D-D-DU'], pulso: ['D-D-D-D-D-D-D-DU', 'D---D---D-U-D-U-', 'D-dUx-dUD-dUx-dU', 'D-U-D-U-D-U-D-U-'],
  jangle: ['D-u-D-U-d-U-D-U-', 'D---x-U-D-U-x-U-', 'D-uUD-uUd-uUD-uU', 'D-----U-x-U---u-'], movido: ['D-dUD-dUD-dUx-dU', 'D-DUx-DUD-DUx-DU', 'D-U-x-U-D-U-x-U-', 'D-dUx-dU-UdUx-dU'],
  balada: ['D-------d---d-u-', 'D---d-u-D-u-d-u-', 'D-----u-D---d-u-'], lofi: ['D--x--u-d--x-u--', 'D---x-uU--uUx-u-', 'D-----U-x-U---u-'], bossa: ['D--d--D---d--D--', 'D--uD-U-x-uUD-u-', 'D--dx-d-D--dx-du'],
  muro: ['D-D-U-U-D-D-U-U-', 'D-DUD-D-D-DUD-D-', 'D-------D---D-U-'], punk: ['D-D-D-D-D-D-D-D-', 'D-D-D-DUD-D-D-DU', 'D-xUD-xUD-xUDUxU'], reggae: ['--U---U---U---U-', '--Uu--U---Uu--U-'],
  disco: ['D-xux-Du-xU-x-du', 'x-dUx-dUx-dUx-dU', 'D-xUx-xU-UxUx-xU'], baile: ['D-dUx-dUD-dUx-uU', 'D---D-uUx-U-D-uU', 'x-dUx-dUx-dUx-dU'], surf: ['D-U-x-UuD-U-x-Uu', 'D-D-x-U-D-D-x-U-'], medio: ['D---x-dU-UdUx-dU', 'D---x-U-D-uUx---'], arpegio: ['D---D-U-D-U---U-', 'D---d-u-D-u-d-u-']
};
/* devuelve {ref, bpm, rh, str}: otra energía que la anterior */
M.energy = (a, last = -1, rnd = Math.random) => {
  const own = a.r.map((x, i) => [x, i]).filter(([x]) => x.bpm), gt = /^guitarra/.test(a.snd);
  if (own.length) { let c = own.filter(([, i]) => i !== last); if (!c.length) c = own; const [x, i] = c[Math.floor(rnd() * c.length)]; return { i, ref: x, bpm: Math.round(x.bpm + (rnd() - .5) * 6), rh: x.rh || a.rh, str: gt && x.st ? x.st : '' }; }
  const V = gt && M.VAR[a.rh] || []; let i = Math.floor(rnd() * (V.length + 1)); if (i === last) i = (i + 1) % (V.length + 1); return { i, ref: null, bpm: Math.round(a.bpm * (.93 + rnd() * .16)), rh: a.rh, str: V[i - 1] || '' };
};
for (const l of G.trim().split('\n')) { const i = l.indexOf(':'), p = M.PRE.find(p => p.id === l.slice(0, i)); if (!p) throw Error(l); p.art = l.slice(i + 1).split(', ').map(n => { let k = M.ARTISTS.findIndex(a => a.n === n && (a.full || a.g === p.id)); if (k < 0) k = M.ARTISTS.push({ n, m: p.m, bpm: p.bpm, rh: p.rh, snd: p.snd, g: p.id, d: '', r: p.p.map(x => ({ ref: false, t: 'Del género', s: x.s })) }) - 1; return k; }); }
const own0 = M.own; M.own = (a, key, rnd = Math.random, ref) => { const L = own0(a, key, rnd, ref), t = M.PRE.find(p => p.id === a.g).taste[0]; return (!a.full || a.r[0].s.split(' ').every(x => x.split(':')[1] === '5')) && /power|blues/.test(t) ? M.mood(L, { r: key.r, m: ref?.m || a.m }, t) : L; };
}
