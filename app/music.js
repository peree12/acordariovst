/* Motor musical: notas, escalas, acordes, digitaciones y sugerencias. Sin DOM. */
(function (root) {
const mod = (n, m = 12) => ((n % m) + m) % m;
const LET = 'CDEFGAB', LPC = [0, 2, 4, 5, 7, 9, 11];
const LAT = { C: 'Do', D: 'Re', E: 'Mi', F: 'Fa', G: 'Sol', A: 'La', B: 'Si' };
const ACC = { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' };

/* Cada nota de un acorde o escala: [letra desde la raíz, semitonos] */
const P = s => s.split(' ').map(x => {
  const [, a, n] = x.match(/^([b#]*)(\d+)$/), d = +n - 1;
  return [d, LPC[d % 7] + 12 * Math.floor(d / 7) + (a.match(/#/g) || []).length - (a.match(/b/g) || []).length];
});

const Q = {
  '':      { f: '1 3 5', n: 'mayor', s: 'Abierto y estable. El acorde alegre de siempre.' },
  'm':     { f: '1 b3 5', n: 'menor', s: 'Triste o íntimo, pero firme.' },
  '5':     { f: '1 5', n: 'quinta (power chord)', s: 'Ni alegre ni triste. Ideal para guitarra con distorsión.' },
  'sus2':  { f: '1 2 5', n: 'suspendido 2', s: 'Flota, no dice si es alegre o triste. Muy indie.' },
  'sus4':  { f: '1 4 5', n: 'suspendido 4', s: 'Queda en el aire y pide resolver al acorde mayor.' },
  'add9':  { f: '1 3 5 9', n: 'con novena agregada', s: 'El mayor de siempre, pero con brillo. Perfecto para indie y pop.' },
  'madd9': { f: '1 b3 5 9', n: 'menor con novena agregada', s: 'Melancólico y cinematográfico.' },
  '6':     { f: '1 3 5 6', n: 'sexta', s: 'Dulce y retro, tipo años 50.' },
  'm6':    { f: '1 b3 5 6', n: 'menor sexta', s: 'Oscuro y elegante, muy de película.' },
  '6/9':   { f: '1 3 5 6 9', n: 'sexta con novena', s: 'Final de canción de jazz: cierra sin ponerse serio.' },
  '7':     { f: '1 3 5 b7', n: 'séptima (dominante)', s: 'Tenso y con blues. Quiere moverse a otro acorde.' },
  'maj7':  { f: '1 3 5 7', n: 'séptima mayor', s: 'Soñador, suave, de tarde con sol.' },
  'm7':    { f: '1 b3 5 b7', n: 'menor séptima', s: 'Menor pero relajado. Base del jazz, soul y lo-fi.' },
  'mmaj7': { f: '1 b3 5 7', n: 'menor con séptima mayor', s: 'Misterioso, de película de espías.', t: 'm(maj7)' },
  '9':     { f: '1 3 5 b7 9', n: 'novena', s: 'Un 7 con más groove. Funk y soul.' },
  'maj9':  { f: '1 3 5 7 9', n: 'séptima mayor con novena', s: 'Lujoso y flotante. Dream pop y neo-soul.' },
  'm9':    { f: '1 b3 5 b7 9', n: 'menor novena', s: 'Nocturno y suave. Muy jazz moderno.' },
  'm11':   { f: '1 b3 5 b7 11', n: 'menor oncena', s: 'Amplio y ambiguo, como niebla.' },
  '13':    { f: '1 3 5 b7 13', n: 'trecena', s: 'Dominante elegante de jazz.' },
  '7sus4': { f: '1 4 5 b7', n: 'séptima suspendida', s: 'Tensión suave, sin apuro por resolver.' },
  '7b9':   { f: '1 3 5 b7 b9', n: 'séptima con novena bemol', s: 'Mucha tensión y drama. Lleva a un menor.', t: '7♭9' },
  '7#9':   { f: '1 3 5 b7 #9', n: 'séptima con novena sostenida', s: 'Áspero y rockero, mezcla de mayor y menor.', t: '7♯9' },
  'maj7#11': { f: '1 3 5 7 #11', n: 'séptima mayor con oncena sostenida', s: 'Mágico, como estar flotando.', t: 'maj7♯11' },
  'add11': { f: '1 3 5 11', n: 'con oncena agregada', s: 'Brilla y roza un poco. Ideal con cuerdas al aire, muy shoegaze.' },
  'maj13': { f: '1 3 5 7 13', n: 'séptima mayor con trecena', s: 'Amplio y lujoso, de jazz moderno.' },
  'm13':   { f: '1 b3 5 b7 13', n: 'menor trecena', s: 'Menor luminoso, con groove.' },
  '9sus4': { f: '1 4 5 b7 9', n: 'novena suspendida', s: 'Flota antes de resolver. City pop y R&B.' },
  'maj7#5': { f: '1 3 #5 7', n: 'séptima mayor aumentada', s: 'Hermoso y extraño, sube sin permiso.', t: 'maj7♯5' },
  '11':    { f: '1 5 b7 9 11', n: 'oncena', s: 'Suspendido y ancho, muy de soul y shoegaze.', t: '11' },
  '7#5':   { f: '1 3 #5 b7', n: 'séptima aumentada', s: 'Tensión con curva, empuja a un menor.', t: '7♯5' },
  '7#11':  { f: '1 3 5 b7 #11', n: 'séptima con oncena sostenida', s: 'Dominante misterioso, de película.', t: '7♯11' },
  'dim':   { f: '1 b3 b5', n: 'disminuido', s: 'Inquieto. Sirve de paso entre dos acordes.', t: '°' },
  'dim7':  { f: '1 b3 b5 bb7', n: 'disminuido séptima', s: 'Suspenso total. Acorde de paso clásico.', t: '°7' },
  'm7b5':  { f: '1 b3 b5 b7', n: 'semidisminuido', s: 'Tenso pero suave. Abre las cadencias menores del jazz.', t: 'm7♭5' },
  'aug':   { f: '1 3 #5', n: 'aumentado', s: 'Raro y ascendente, como una pregunta.', t: '+' }
};
for (const k in Q) { Q[k].i = P(Q[k].f); Q[k].t ??= k; }

const SC = {
  mayor:   { f: '1 2 3 4 5 6 7', n: 'Mayor', key: 1, s: 'Alegre, clara, abierta.', u: 'Pop, folk, indie luminoso. La más usada de todas.' },
  menor:   { f: '1 2 b3 4 5 b6 b7', n: 'Menor', key: 1, s: 'Melancólica, íntima.', u: 'Baladas, indie triste, rock.' },
  dorica:  { f: '1 2 b3 4 5 6 b7', n: 'Dórica', key: 1, s: 'Menor, pero con esperanza.', u: 'Jazz, funk, indie con groove. Suena menos triste que la menor.' },
  mixo:    { f: '1 2 3 4 5 6 b7', n: 'Mixolidia', key: 1, s: 'Alegre pero relajada, rockera.', u: 'Rock clásico, britpop, blues suave.' },
  lidia:   { f: '1 2 3 #4 5 6 7', n: 'Lidia', key: 1, s: 'Soñadora, de fantasía.', u: 'Dream pop, música de películas.' },
  frigia:  { f: '1 b2 b3 4 5 b6 b7', n: 'Frigia', key: 1, s: 'Oscura, con aire flamenco.', u: 'Flamenco, metal, trap.' },
  armonica:{ f: '1 2 b3 4 5 b6 7', n: 'Menor armónica', key: 1, s: 'Dramática, intensa.', u: 'Tango, bolero, jazz menor.' },
  melodica:{ f: '1 2 b3 4 5 6 7', n: 'Menor melódica', s: 'Menor elegante y misteriosa.', u: 'Solos de jazz.' },
  pentaM:  { f: '1 2 3 5 6', n: 'Pentatónica mayor', s: 'Simple y feliz. Casi imposible equivocarse.', u: 'Melodías de pop, country y folk.' },
  pentam:  { f: '1 b3 4 5 b7', n: 'Pentatónica menor', s: 'Rockera y directa.', u: 'Solos de rock y blues, riffs.' },
  blues:   { f: '1 b3 4 b5 5 b7', n: 'Blues', s: 'Sucia y expresiva.', u: 'Blues, rock, solos con actitud.' },
  bebop:   { f: '1 2 3 4 5 6 b7 7', n: 'Bebop dominante', s: 'Fluida, para correr notas.', u: 'Líneas de jazz sobre acordes 7.' },
  /* catálogo ampliado con la biblioteca MusicTheory de Cem Olcay (licencia MIT); descripciones propias */
  locria:  { f: '1 b2 b3 4 b5 b6 b7', n: 'Locria', s: 'Inestable, no tiene dónde apoyarse.', u: 'Metal y pasajes de tensión.' },
  frigiaM: { f: '1 b2 3 4 5 b6 b7', n: 'Frigia mayor', s: 'Flamenco puro: mayor, pero con fuego.', u: 'Flamenco, surf, metal.' },
  lidiaD:  { f: '1 2 3 #4 5 6 b7', n: 'Lidia dominante', s: 'Brillante y un poco torcida.', u: 'Funk, fusión, un acorde 7 que no resuelve.' },
  armoM:   { f: '1 2 3 4 5 b6 7', n: 'Mayor armónica', s: 'Mayor que se nubla justo antes de volver a casa.', u: 'Bolero, bossa, el paseo que se vuelve menor.' },
  doriaU:  { f: '1 2 b3 #4 5 6 b7', n: 'Dórica ucraniana', s: 'Dórica con un salto raro al medio.', u: 'Folk del este, postpunk con misterio.' },
  hungara: { f: '1 2 b3 #4 5 b6 7', n: 'Húngara menor', s: 'Gitana y teatral.', u: 'Tango oscuro, cine, metal.' },
  doble:   { f: '1 b2 3 4 5 b6 7', n: 'Doble armónica', s: 'Dos saltos grandes, sabor a medio oriente.', u: 'Surf, psicodelia.' },
  napoM:   { f: '1 b2 b3 4 5 b6 7', n: 'Napolitana menor', s: 'Clásica y trágica.', u: 'Bandas sonoras, balada dramática.' },
  alterada:{ f: '1 b2 b3 b4 b5 b6 b7', n: 'Alterada', s: 'Todas las tensiones juntas.', u: 'Solos sobre un acorde 7 que cae a casa.' },
  tonos:   { f: '1 2 3 #4 #5 b7', n: 'Tonos enteros', s: 'Sin gravedad, como un sueño.', u: 'Dream pop, transiciones.' },
  dismi:   { f: '1 2 b3 4 b5 b6 6 7', n: 'Disminuida', s: 'Simétrica, siempre a punto de caer.', u: 'Suspenso, jazz.' },
  bluesM:  { f: '1 2 b3 3 5 6', n: 'Blues mayor', s: 'Dulce con un guiño.', u: 'Soul, country, rock clásico.' },
  pentaN:  { f: '1 2 4 5 b7', n: 'Pentatónica suspendida', s: 'Ni alegre ni triste: flota.', u: 'Shoegaze, postrock, acordes sus.' },
  hiraj:   { f: '1 2 b3 5 b6', n: 'Hirajoshi', s: 'Japonesa, quieta y triste.', u: 'Math rock, ambient, intros.' },
  kumoi:   { f: '1 2 b3 5 6', n: 'Kumoi', s: 'Japonesa más luminosa.', u: 'Lo-fi, folk.' },
  insen:   { f: '1 b2 4 5 b7', n: 'In sen', s: 'Japonesa, tensa y vacía.', u: 'Post-rock, bandas sonoras.' },
  sakura:  { f: '1 b2 4 5 b6', n: 'Sakura', s: 'Delicada, como caja de música.', u: 'Ambient, melodías cortas.' },
  yo:      { f: '1 2 4 5 6', n: 'Yo', s: 'Japonesa abierta y calmada.', u: 'Folk, indie tranquilo.' },
  ryukyu:  { f: '1 3 4 5 7', n: 'Ryukyu', s: 'Isleña y juguetona.', u: 'City pop, surf.' },
  pelog:   { f: '1 b2 b3 5 b6', n: 'Pelog', s: 'Hipnótica, de campanas.', u: 'Space rock, dub.' },
  prome:   { f: '1 2 3 #4 6 b7', n: 'Prometeo', s: 'Mística, no termina de decidirse.', u: 'Dream pop, progresivo.' },
  bebopM:  { f: '1 2 3 4 5 b6 6 7', n: 'Bebop mayor', s: 'Mayor con una nota de paso.', u: 'Jazz, bossa.' }
};
for (const k in SC) { SC[k].i = P(SC[k].f); SC[k].st = SC[k].i.map(x => x[1]); }

/* ---------- escritura correcta de las notas ---------- */
const mk = (l, pc) => { let a = mod(pc - LPC[l] + 6) - 6; return { l, a, pc: mod(pc) }; };
const SIMPLE = { sh: [0,0,1,1,2,3,3,4,4,5,5,6], fl: [0,1,1,2,2,3,4,4,5,5,6,6] };
const simple = (pc, flat = true) => mk(SIMPLE[flat ? 'fl' : 'sh'][mod(pc)], pc);
const safe = n => Math.abs(n.a) > 1 ? simple(n.pc, n.a < 0) : n;
const up = (n, [d, s]) => safe(mk((n.l + d) % 7, n.pc + s));
const cost = (n, iv) => iv.reduce((t, [d, s]) => { const x = mk((n.l + d) % 7, n.pc + s); return t + Math.abs(x.a) + (Math.abs(x.a) > 1 ? 9 : 0); }, 0);
function tonic(pc, scale) {
  const a = simple(pc, true), b = simple(pc, false), iv = SC[scale].i;
  return cost(b, iv) < cost(a, iv) || (pc === 6 && cost(a, iv) === cost(b, iv)) ? b : a;
}
const noteName = (n, lat) => (lat ? LAT[LET[n.l]] : LET[n.l]) + ACC[n.a];
const scaleNotes = (pc, scale) => { const t = tonic(pc, scale); return SC[scale].i.map(x => up(t, x)); };
const CHROM = P('1 b2 2 b3 3 4 #4 5 b6 6 b7 7'), CHROMS = P('1 #1 2 #2 3 4 #4 5 #5 6 #6 7');
function rootNote(pc, key, q = '') {
  const s = scaleNotes(key.r, key.m).find(n => n.pc === mod(pc));
  if (s) return s;
  const t = tonic(key.r, key.m);
  return up(t, (/dim/.test(q) ? CHROMS : CHROM)[mod(pc - key.r)]);
}
/* acorde: {r: raíz 0-11, q: tipo, b: bajo 0-11 o null, t: tiempos} */
const chordNotes = (c, key) => { const r = key ? rootNote(c.r, key, c.q) : bestRoot(c); return Q[c.q].i.map(x => ({ ...up(r, x), iv: x[1] })); };
const bestRoot = c => { const a = simple(c.r, true), b = simple(c.r, false); return cost(b, Q[c.q].i) < cost(a, Q[c.q].i) ? b : a; };
function chordName(c, key, lat) {
  const r = key ? rootNote(c.r, key, c.q) : bestRoot(c);
  let s = noteName(r, lat) + Q[c.q].t;
  if (c.b != null && c.b !== c.r) {
    const n = chordNotes(c, key).find(n => n.pc === c.b) || (key ? rootNote(c.b, key) : simple(c.b));
    s += '/' + noteName(n, lat);
  }
  return s;
}
const pcs = c => Q[c.q].i.map(x => mod(c.r + x[1]));

/* ---------- lectura de cifrado ("F#m7b5/A") ---------- */
const ALIAS = { maj: '', M: '', min: 'm', '-': 'm', M7: 'maj7', 'Δ': 'maj7', 'Δ7': 'maj7', '△7': 'maj7', '△': 'maj7', ma7: 'maj7', min7: 'm7', '-7': 'm7', M9: 'maj9', min9: 'm9', '-9': 'm9',
  'ø': 'm7b5', 'ø7': 'm7b5', 'm7-5': 'm7b5', '°': 'dim', o: 'dim', '°7': 'dim7', o7: 'dim7', '+': 'aug', '#5': 'aug', sus: 'sus4', '69': '6/9', '6add9': '6/9', '7sus': '7sus4', '9sus4': '7sus4',
  'm(maj7)': 'mmaj7', mM7: 'mmaj7', 'm(add9)': 'madd9', 'min(add9)': 'madd9', '(add9)': 'add9', '2': 'add9', add2: 'add9', '4': 'sus4', '11': '7sus4', '9sus': '7sus4', '13sus4': '7sus4',
  maj13: 'maj9', m13: 'm11', '7alt': '7#9', alt: '7#9', '7#5': '7', '7b5': '7', '7b13': '7b9', '7#11': '9', '13b9': '7b9', 'maj9#11': 'maj7#11', 'maj7(#11)': 'maj7#11', '7(b9)': '7b9', '7(#9)': '7#9', dom7: '7', m7add11: 'm11', maj6: '6', min6: 'm6', maj7sus2: 'sus2', madd11: 'm11', '9#11': '9' };
function parse(str) {
  let s = String(str).trim().replace(/♯/g, '#').replace(/♭/g, 'b').replace(/\s+/g, '');
  const m = s.match(/^([A-G])([#b]?)(.*)$/);
  if (!m) return null;
  let [, l, a, q] = m, b = null;
  const pc = (l, a) => mod(LPC[LET.indexOf(l)] + (a === '#' ? 1 : a === 'b' ? -1 : 0));
  const sl = q.match(/^(.*)\/([A-G])([#b]?)$/);
  if (sl) { q = sl[1]; b = pc(sl[2], sl[3]); }
  if (!(q in Q)) q = ALIAS[q];
  if (q === undefined) return null;
  const r = pc(l, a);
  return { r, q, b: b === r ? null : b, t: 4 };
}

/* ---------- análisis ---------- */
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'], ROMC = ['I', '♭II', 'II', '♭III', 'III', 'IV', '♯IV', 'V', '♭VI', 'VI', '♭VII', 'VII'];
const minorish = m => SC[m].st.includes(3);
const FUN = { c: 'Casa', p: 'Paseo', t: 'Tensión', x: 'Color' };
function inKey(c, key) {
  const st = SC[key.m].st, r = mod(c.r - key.r);
  return Q[c.q].i.filter(x => x[0] === 0 || x[0] === 2 || x[0] === 4).every(x => st.includes(mod(r + x[1])));
}
const isDom = c => { const i = Q[c.q].i.map(x => x[1]); return i.includes(4) && i.includes(10); };
function func(c, key) {
  const r = mod(c.r - key.r), mi = minorish(key.m), third = Q[c.q].i.find(x => x[0] === 2)?.[1];
  if (r === 7 && third !== 3) return 't';
  if (r === 11 && /dim|b5/.test(c.q)) return 't';
  if (!inKey(c, key)) return 'x';
  if (isDom(c) && ![0, 7, 10].includes(r)) return SC[key.m].st.includes(mod(r + 10)) ? 't' : 'x';
  return (mi ? { 0: 'c', 1: 't', 2: 'p', 3: 'c', 5: 'p', 7: 't', 8: 'p', 9: 'p', 10: 't', 11: 't' }
             : { 0: 'c', 2: 'p', 4: 'c', 5: 'p', 6: 't', 7: 't', 9: 'c', 10: 'p', 11: 't' })[r] || 'x';
}
function roman(c, key) {
  const r = mod(c.r - key.r), i = SC[key.m].st.indexOf(r), th = Q[c.q].i.find(x => x[0] === 2)?.[1];
  let s = i >= 0 ? ROM[i] : ROMC[r];
  if (th === 3) s = s.toLowerCase();
  return s + (Q[c.q].t.replace(/^m(?!aj)/, ''));
}
/* acorde de la familia: grado 0-6, size 3 o 4 notas */
function diat(key, deg, size = 3) {
  const st = SC[key.m].st, r = st[mod(deg, 7)];
  const iv = [0, 2, 4, 6].slice(0, size).map(k => mod(st[mod(deg + k, 7)] - r));
  const want = iv.join();
  const q = Object.keys(Q).find(k => Q[k].i.map(x => mod(x[1])).join() === want);
  if (q === undefined) return diat(key, deg, 3);
  return { r: mod(key.r + r), q, b: null, t: 4 };
}
const family = (key, size = 3) => ROM.map((_, i) => diat(key, i, size));
const degOf = (c, key) => SC[key.m].st.indexOf(mod(c.r - key.r));
const C = (r, q, t = 4, b = null) => ({ r: mod(r), q, b: b == null ? null : mod(b), t });
const same = (a, b) => a.r === b.r && a.q === b.q && (a.b ?? null) === (b.b ?? null);

/* ---------- sugerencias ---------- */
const NEXT = {
  M: { 0: [[3, 'Un paseo suave'], [4, 'Abre camino'], [5, 'Se pone nostálgico'], [2, 'Delicado, poco obvio'], [1, 'Movimiento tranquilo']],
       1: [[4, 'El paso clásico del jazz'], [3, 'Sigue paseando'], [0, 'Vuelve directo a casa']],
       2: [[5, 'Cae natural'], [3, 'Sube con esperanza'], [1, 'Baja de a poco']],
       3: [[0, 'Vuelve a casa sin apuro'], [4, 'Prepara la llegada'], [5, 'Giro emotivo'], [1, 'Se queda en el paseo']],
       4: [[0, 'Llega a casa'], [5, 'Parece que llega, pero sorprende'], [3, 'Retrocede, muy rockero']],
       5: [[3, 'El favorito del pop'], [1, 'Camino al jazz'], [4, 'Junta energía'], [2, 'Más introspectivo']],
       6: [[0, 'Resuelve la tensión'], [2, 'Inesperado y suave'], [5, 'Cae en melancolía']] },
  m: { 0: [[5, 'Se abre como película'], [6, 'Toma impulso'], [3, 'Más hondo'], [2, 'Entra luz'], [4, 'Pregunta']],
       1: [[4, 'Cadencia de jazz menor'], [0, 'Vuelve a casa']],
       2: [[5, 'Flota'], [6, 'Avanza'], [3, 'Vuelve la sombra']],
       3: [[0, 'Vuelve a casa'], [6, 'Se levanta'], [4, 'Prepara la llegada'], [5, 'Se expande']],
       4: [[0, 'Llega a casa'], [5, 'Giro emotivo'], [3, 'Retrocede']],
       5: [[6, 'Sube, muy épico'], [2, 'Entra luz'], [3, 'Más íntimo'], [4, 'Tensión']],
       6: [[0, 'Vuelve a casa con fuerza'], [2, 'Se ilumina'], [5, 'Baja un escalón, muy indie']] }
};
function nextChords(prev, key, rich) {
  const mi = minorish(key.m), sz = rich ? 4 : 3, out = [], add = (c, why, kind) => { if (!out.some(o => same(o.c, c)) && !(prev && same(prev, c))) out.push({ c, why, kind }); };
  if (!prev) { add(diat(key, 0, sz), 'Empieza en casa', 'natural'); add(diat(key, 3, sz), 'Empieza flotando', 'natural'); add(diat(key, 5, sz), 'Empieza con emoción', 'natural'); }
  else {
    let d = degOf(prev, key), base = NEXT[mi ? 'm' : 'M'];
    const out5 = !inKey(prev, key);
    if (out5 && isDom(prev)) { const t = degOf(C(prev.r + 5, ''), key); if (t >= 0) add(diat(key, t, sz), 'Resuelve justo donde quería ir', 'natural'); }
    if (d < 0 || out5) { add(diat(key, 0, sz), 'Vuelve a casa', 'natural'); add(diat(key, 4, sz), 'Toma impulso', 'natural'); if (d < 0) d = 3; }
    base[d].forEach(([t, w]) => add(diat(key, t, sz), w, 'natural'));
  }
  const R = key.r;
  if (!mi) {
    add(C(R + 5, rich ? 'm6' : 'm'), 'Un toque de tristeza prestada', 'sorpresa');
    add(C(R + 10, rich ? 'maj7' : ''), 'Aire rockero, un poco britpop', 'sorpresa');
    add(C(R + 4, '7'), 'Empuja hacia ' + 'el menor', 'sorpresa');
    add(C(R + 8, 'maj7'), 'Cambio de luz, de película', 'sorpresa');
  } else {
    if (key.m !== 'armonica') add(C(R + 7, '7'), 'Tensión fuerte que pide volver', 'sorpresa');
    add(C(R + 5, rich ? '9' : ''), 'Un rayo de esperanza', 'sorpresa');
    add(C(R + 1, 'maj7'), 'Oscuro y elegante', 'sorpresa');
  }
  return out;
}
const MAJ = ['maj7', 'add9', 'maj9', '6', '6/9', 'sus2', 'add11', 'maj13', 'maj7#11', 'maj7#5', 'sus4', ''], DOM = ['7', '9', '13', '7sus4', '9sus4', '11', '7b9', '7#9', '7#5', '7#11'], MIN = ['m7', 'm9', 'madd9', 'm11', 'm6', 'm13', 'mmaj7', 'm'];
/* todos los colores para una misma raíz: primero los que calzan con el tono */
function colors(c, key) {
  const st = SC[key.m].st, rel = mod(c.r - key.r), t = triad(c), dom = isDom(c) || rel === 7 && t === '' && func(c, key) === 't', fits = q => Q[q].i.every(x => st.includes(mod(rel + x[1])));
  const P = t === 'dim' ? ['m7b5', 'dim7', 'dim'] : t === 'm' ? MIN : dom ? [...DOM, 'add9', 'sus2', 'sus4', ''] : MAJ; return [...P.filter(fits), ...P.filter(q => !fits(q))].map(q => ({ q, ok: fits(q) }));
}
function variations(c, key) {
  const out = [], add = (x, l, w) => { x.t = c.t; if (!same(x, c) && !out.some(o => same(o.c, x))) out.push({ c: x, l, w }); };
  const iv = Q[c.q].i.map(x => x[1]), st = SC[key.m].st, rel = mod(c.r - key.r);
  const f = func(c, key), minor = iv.includes(3), dim = minor && iv.includes(6);
  const fits = q => Q[q].i.every(x => st.includes(mod(rel + x[1])));
  let pool = dim ? ['dim', 'm7b5', 'dim7'] : minor ? MIN : (isDom(c) || (f === 't' && rel === 7)) ? ['', ...DOM, 'sus4'] : MAJ;
  const ok = pool.filter(q => fits(q) || (rel === 7 && f === 't') || f === 'x' || dim);
  (ok.length > 2 ? ok : pool).slice(0, 7).forEach(q => add(C(c.r, q), 'Mismo acorde, otro color', Q[q].s));
  const third = Q[c.q].i.find(x => x[0] === 2);
  if (third) add(C(c.r, c.q, c.t, c.r + third[1]), 'Otro bajo', 'Las mismas notas con el bajo en otra. Suena más liviano y conecta mejor.');
  const d = degOf(c, key), four = iv.length > 3 ? 4 : 3;
  if (d >= 0 && inKey(c, key)) {
    add(diat(key, d + 5, four), 'Primo cercano', 'Comparte casi todas las notas. Cambia el ánimo sin romper la canción.');
    add(diat(key, d + 2, four), 'Primo cercano', 'Comparte casi todas las notas. Más suave que el original.');
  }
  if (!minorish(key.m)) {
    if (rel === 5) add(C(c.r, four > 3 ? 'm6' : 'm'), 'Prestado del menor', 'El truco nostálgico: el acorde del paseo se vuelve triste.');
    if (rel === 9) add(C(key.r + 8, four > 3 ? 'maj7' : ''), 'Prestado del menor', 'En vez de caer al menor, se abre como película.');
    if (rel === 4) add(C(key.r + 3, four > 3 ? 'maj7' : ''), 'Prestado del menor', 'Un giro inesperado, muy indie.');
  } else if (rel === 5) add(C(c.r, four > 3 ? '7' : ''), 'Prestado del mayor', 'El menor de siempre con un rayo de luz.');
  if (f === 't' && rel === 7) add(C(c.r + 6, '7'), 'Truco de jazz', 'Reemplaza la tensión por otra que baja un semitono a casa.');
  return out;
}
const MOODS = {
  siete: ['Con séptimas', 'Pasa todo a maj7, m7 y 7'],
  mezcla: ['Mezcla de colores', 'maj7, 9, add9, 6 y sus, uno distinto en cada acorde'],
  simple: ['Más simple', 'Deja solo los acordes básicos'],
  jazz: ['Más jazz', 'Agrega séptimas y novenas'],
  sueno: ['Más soñadora', 'Acordes que flotan'],
  oscura: ['Más oscura', 'Pide acordes prestados del menor'],
  tension: ['Con más empuje', 'Mete un acorde de tensión antes de cada llegada'],
  bajo: ['Bajo que camina', 'Cambia el bajo para que se mueva de a poquito'],
  sorpresa: ['Sorpréndeme', 'Cambia un acorde al azar por otro que calza']
};
const triad = c => { const i = Q[c.q].i.map(x => x[1]); return /^(5|sus2|sus4|7sus4)$/.test(c.q) ? '' : i.includes(3) ? (i.includes(6) ? 'dim' : 'm') : i.includes(8) ? 'aug' : ''; };
function mood(list, key, k, rnd = Math.random) {
  const L = list.map(c => ({ ...c })), st = SC[key.m].st, fit = (c, qs) => qs.find(q => Q[q].i.every(x => st.includes(mod(c.r - key.r + x[1]))));
  if (k === 'simple') return L.map(c => { const d = degOf(c, key), q = d >= 0 && /sus|^5$/.test(c.q) ? diat(key, d).q : triad(c); return C(c.r, q, c.t); });
  if (k === 'power') return L.map(c => C(c.r, /dim/.test(triad(c)) ? c.q : '5', c.t)); if (k === 'blues') return L.map(c => C(c.r, triad(c) === 'm' ? 'm7' : triad(c) === 'dim' ? c.q : '7', c.t));
  if (k === 'siete' || k === 'mezcla') return L.map(c => {
    const t = triad(c), dom = isDom(c) || func(c, key) === 't' && mod(c.r - key.r) === 7 && t === ''; if (t === 'aug') return c;
    const P = t === 'dim' ? ['m7b5'] : k === 'siete' ? (t === 'm' ? ['m7'] : dom ? ['7'] : ['maj7', '7']) : t === 'm' ? ['m7', 'm9', 'madd9', 'm11', 'm7'] : dom ? ['7sus4', '9', '13', '7', 'sus4'] : ['maj7', 'add9', 'maj9', '6', 'sus2', 'maj7'], ok = P.filter(q => fit(c, [q]) !== undefined || dom);
    return C(c.r, (k === 'siete' ? ok[0] : ok[Math.floor(rnd() * ok.length)]) || P[0], c.t, c.b); });
  if (k === 'jazz' || k === 'sueno') return L.map(c => {
    const t = triad(c), f = func(c, key), dom = isDom(c) || f === 't' && mod(c.r - key.r) === 7 && t === '';
    let q;
    if (k === 'jazz') q = t === 'dim' ? 'm7b5' : t === 'm' ? fit(c, ['m9', 'm7']) || 'm7' : dom ? (minorish(key.m) ? '7b9' : '13') : t === '' ? fit(c, ['maj9', 'maj7', '9', '7']) || 'maj7' : c.q;
    else q = t === 'dim' ? 'm7b5' : t === 'm' ? fit(c, ['madd9', 'm11', 'm7']) || 'm7' : dom ? '7sus4' : t === '' ? fit(c, mod(c.r - key.r) === 5 ? ['maj9', 'maj7', 'add9'] : ['add9', 'maj7', 'sus2']) || 'add9' : c.q;
    return C(c.r, q, c.t, c.b);
  });
  if (k === 'oscura') return L.map((c, i) => {
    const r = mod(c.r - key.r), big = Q[c.q].i.length > 3;
    if (minorish(key.m)) return r === 10 ? C(key.r + 7, big ? 'm7' : 'm', c.t) : r === 3 ? C(key.r + 8, big ? 'maj7' : '', c.t) : r === 5 ? C(c.r, 'm6', c.t) : r === 0 && i ? C(c.r, 'madd9', c.t) : c;
    return r === 5 ? C(c.r, big ? 'm6' : 'm', c.t) : r === 9 ? C(key.r + 8, big ? 'maj7' : '', c.t) : r === 4 ? C(key.r + 3, big ? 'maj7' : '', c.t) : r === 2 ? C(c.r, 'm7b5', c.t) : c;
  });
  if (k === 'tension') return L.flatMap((c, i) => {
    const n = L[(i + 1) % L.length], v = C(n.r + 7, triad(n) === 'm' ? '7b9' : '7');
    if (c.t < 2 || n.r === c.r || triad(n) === 'dim' || v.r === c.r || L.length > 12) return [c];
    const h = c.t >= 4 ? 2 : 1;
    return [{ ...c, t: c.t - h }, { ...v, t: h }];
  });
  if (k === 'bajo') { let p = L[0].b ?? L[0].r; return L.map((c, i) => {
    if (!i) return c;
    const o = Q[c.q].i.slice(0, 3).map(x => mod(c.r + x[1])), d = x => { const y = mod(x - p); return Math.min(y, 12 - y); };
    const b = o.sort((a, z) => (d(a) || 5) - (d(z) || 5))[0]; p = b; return { ...c, b: b === c.r ? null : b };
  }); }
  const i = L.length > 1 ? 1 + Math.floor(rnd() * (L.length - 1)) : 0, v = variations(L[i], key).filter(x => x.l !== 'Otro bajo');
  if (v.length) L[i] = { ...v[Math.floor(rnd() * v.length)].c, t: L[i].t };
  return L;
}

/* ---------- ideas por estilo: "semitonos:tipo[:tiempos]" ---------- */
const PRE = [
  ['Indie rock', 'indie', 'mayor', 116, 'rasgueo', [['Azotea', '0:add9 9:m7 5:add9 7:sus4'], ['Guitarra brillante', '0: 4:m 5: 5:m'], ['Britpop', '0: 10: 5: 0:'], ['Paseo nocturno', '5:maj7 0:add9 7: 9:m7'], ['Todo en alto', '0: 2:7 5: 0:']]],
  ['Indie triste', 'triste', 'menor', 92, 'arpegio', [['Ventana', '0:madd9 8:maj7 3:add9 10:sus2'], ['Mensaje sin enviar', '0:m7 5:m7 8:maj7 7:m7'], ['Última micro', '8:maj7 10: 0:m 3:'], ['Pieza vacía', '0:m 0:m:4:10 8:maj7 7:7']]],
  ['Pop', 'pop', 'mayor', 108, 'pulso', [['El de siempre', '0: 7: 9:m 5:'], ['Emotivo', '9:m 5: 0: 7:'], ['Años 50', '0: 9:m 5: 7:'], ['Coro grande', '5: 7: 9:m 0:']]],
  ['Dream pop', 'dream', 'mayor', 84, 'sostenido', [['Nube', '0:maj7 5:maj9 0:maj7 5:m6'], ['Bajo el agua', '5:maj7 4:m7 9:m9 7:sus4'], ['Neblina', '0:add9 3:maj7 5:maj7 0:add9']]],
  ['Jazz', 'jazz', 'mayor', 120, 'swing', [['ii V I', '2:m9 7:13 0:maj9:8'], ['Vuelta de jazz', '0:maj7 9:7b9 2:m7 7:7'], ['Bajando', '4:m7 9:7 2:m7 7:7'], ['Tritono', '2:m9 1:7 0:maj9 9:7b9']]],
  ['Jazz menor', 'jazzm', 'menor', 104, 'swing', [['Medianoche', '2:m7b5 7:7b9 0:m9:8'], ['Humo', '0:m9 5:m9 2:m7b5 7:7b9'], ['Hojas', '5:m7 10:7 3:maj7 8:maj7 2:m7b5 7:7 0:m7:8']]],
  ['Bossa', 'bossa', 'mayor', 126, 'bossa', [['Playa', '0:maj9 2:9 2:m9 7:13'], ['Tarde lenta', '0:6/9 1:dim7 2:m7 7:7']]],
  ['Neo-soul y lo-fi', 'soul', 'menor', 82, 'lofi', [['Cassette', '8:maj9 7:7#9 0:m9 3:9'], ['Café', '5:m9 10:13 3:maj9 8:maj7'], ['Lluvia', '0:m9 8:maj7 5:m9 7:7sus4']]],
  ['Bolero', 'bolero', 'armonica', 96, 'bossa', [['Carta', '0:m 5:m 7:7 0:m'], ['Despedida', '0:m 0:m:4:10 8:maj7 7:7b9']]]
].map(([n, id, m, bpm, rh, p]) => ({ n, id, m, bpm, rh, p: p.map(([n, s]) => ({ n, s })) }));
const fromPreset = (s, r) => s.split(' ').map(x => { const [a, q, t, b] = x.split(':'); return C(r + +a, q || '', +t || 4, b ? r + +b : null); });

/* al cambiar tono: se mueve todo. al cambiar modo: cada acorde se adapta a la familia nueva */
const transpose = (L, n) => L.map(c => ({ ...c, r: mod(c.r + n), b: c.b == null ? null : mod(c.b + n) }));
const remode = (L, a, b) => L.map(c => { const d = degOf(c, a); return d < 0 || !inKey(c, a) ? c : { ...diat(b, d, Q[c.q].i.length > 3 ? 4 : 3), t: c.t }; });

/* ---------- piano ---------- */
const VO = { v: 'cerrada' };
function voice(c, prev) {
  let p = pcs(c); if (p.length > 4) p = p.slice(1);
  let best, bs = 1e9;
  for (let k = 0; k < p.length; k++) for (const o of [48, 60]) {
    const s = [...p].sort((a, b) => a - b), rot = [...s.slice(k % s.length), ...s.slice(0, k % s.length)];
    let n = [], last = -1;
    rot.forEach(x => { let m = o + x; while (m <= last) m += 12; n.push(m); last = m; });
    if (n[0] < 52 || n.at(-1) > 79) continue;
    const mid = n.reduce((a, b) => a + b) / n.length, pm = prev ? prev.reduce((a, b) => a + b) / prev.length : 63;
    let sc = Math.abs(mid - 64) * .35 + Math.abs(mid - pm);
    if (prev) sc += n.reduce((t, x) => t + Math.min(...prev.map(y => Math.abs(x - y))), 0);
    if (sc < bs) { bs = sc; best = n; }
  }
  const bp = c.b ?? c.r; if (best.length > 2 && VO.v === 'abierta') { best = [...best]; best[1] += 12; best.sort((a, b) => a - b); } if (best.length > 2 && VO.v === 'drop2') { best = [...best]; best[best.length - 2] -= 12; best.sort((a, b) => a - b); }
  return { bass: 36 + bp + (bp < 4 ? 12 : 0), top: best };
}
/* digitación para la mano: inv 0..n */
function pianoShape(c, inv = 0) {
  const iv = Q[c.q].i.map(x => x[1]), names = chordNotes(c);
  if (iv.length > 4 || iv.at(-1) > 12) {
    const up = iv.slice(1).map((s, i) => ({ m: 60 + c.r + mod(s), n: names[i + 1] })).sort((a, b) => a.m - b.m);
    const k = mod(inv, up.length), R = [...up.slice(k), ...up.slice(0, k).map(x => ({ ...x, m: x.m + 12 }))];
    const F = R.length === 3 ? (k === 1 ? [1, 2, 5] : [1, 3, 5]) : [1, 2, 3, 5];
    return { left: [{ m: 48 + c.r, n: names[0], f: 5 }], right: R.map((x, i) => ({ ...x, f: F[i] })), invs: up.length };
  }
  const all = iv.map((s, i) => ({ m: 60 + c.r + s, n: names[i] })), k = mod(inv, all.length);
  const R = [...all.slice(k), ...all.slice(0, k).map(x => ({ ...x, m: x.m + 12 }))];
  const F = R.length === 2 ? [1, 5] : R.length === 3 ? (k === 1 ? [1, 2, 5] : [1, 3, 5]) : [1, 2, 3, 5];
  if (R[0].m >= 72) R.forEach(x => x.m -= 12);
  return { left: [], right: R.map((x, i) => ({ ...x, f: F[i] })), invs: all.length };
}

/* ---------- guitarra: busca posiciones tocables ---------- */
const TUN = [40, 45, 50, 55, 59, 64], cache = {};
const FIXED = { '0': 'x32010', '2': 'xx0232', '4': '022100', '5': '133211', '7': '320003', '9': 'x02220', '2m': 'xx0231', '4m': '022000', '9m': 'x02210', '11m': 'x24432', '07': 'x32310', '27': 'xx0212', '47': '020100', '77': '320001', '97': 'x02020', '117': 'x21202', '0maj7': 'x32000', '5maj7': 'xx3210', '0add9': 'x32030', '7sus4': '330013', '10': 'x13331', '10m': 'x13321', '0m': 'x35543', '6': '244322', '6m': '244222', '7m': '355333', '3': 'x68886', '3m': 'x68876', '8': '466544', '8m': '466444', '1': 'x46664', '1m': 'x46654', '5m': '133111', '11': 'x24442', '2m7': 'xx0211', '9m7': 'x02010', '4m7': '022030', '11m7': 'x24232', '6m7': '242222', '9maj7': 'x02120', '2maj7': 'xx0222', '7maj7': '320002', '4add9': '024100', '9add9': 'x02420', '11add11': 'x24440', '1m7': 'x46600', '2sus2': 'xx0230', '9sus2': 'x02200', '4sus4': '022200', '9sus4': 'x02230', '2sus4': 'xx0233', '4madd9': '024000', '9madd9': 'x02410', '5add9': 'xx3213', '0maj9': 'x30000', '4m9': '022032', '9m9': 'x02413', '4m11': '000000' };
function fingers(fr) {
  const on = fr.map((f, s) => ({ f, s })).filter(x => x.f > 0);
  if (!on.length) return { fg: fr.map(() => 0), n: 0 };
  const min = Math.min(...on.map(x => x.f)), max = Math.max(...on.map(x => x.f));
  const low = on.filter(x => x.f === min), rest = on.filter(x => x.f > min).sort((a, b) => a.f - b.f || a.s - b.s);
  const fg = fr.map(() => 0); let barre = null, n = 1;
  const a = low[0].s, b = low.at(-1).s;
  const can = low.length > 1 && fr.slice(a, b + 1).every(f => f !== 0);
  if (can && (on.length > 4 || (b - a > 1 && on.length > 3 && !fr.includes(0)) )) { barre = { f: min, a, b }; low.forEach(x => fg[x.s] = 1); n = 2; }
  else low.forEach(x => fg[x.s] = n++);
  rest.forEach((x, i) => { const want = Math.max(n, x.f - min + 1), left = rest.length - i - 1; const g = Math.max(n, Math.min(want, 4 - left)); fg[x.s] = g; n = g + 1; });
  return { fg, n: n - 1, barre, min, max };
}
function guitar(c) {
  const id = c.r + '|' + c.q + '|' + (c.b ?? ''); if (cache[id]) return cache[id];
  const iv = Q[c.q].i.map(x => x[1]), all = [...new Set(pcs(c))], bass = c.b ?? c.r;
  const five = mod(c.r + 7), need = all.length > 3 ? all.filter(p => p !== five) : all;
  const okp = new Set(all); okp.add(bass);
  const res = new Map();
  const test = (fr, bonus = 0) => {
    const key = fr.join(','); if (res.has(key)) return;
    const s0 = fr.findIndex(f => f >= 0); if (s0 < 0 || mod(TUN[s0] + fr[s0]) !== bass) return;
    const play = fr.map((f, s) => f < 0 ? null : mod(TUN[s] + f)).filter(x => x != null);
    if (play.length < (c.q === '5' ? 2 : Math.max(4, Math.min(4, all.length))) || !need.every(p => play.includes(p))) return;
    const F = fingers(fr); if (F.n > 4) return;
    let hole = 0; for (let s = s0; s < 6; s++) if (fr[s] < 0 && fr.slice(s).some(f => f >= 0)) hole++;
    if (hole > 1) return;
    const pos = fr.filter(f => f > 0), min = pos.length ? Math.min(...pos) : 0, max = pos.length ? Math.max(...pos) : 0;
    const open = fr.includes(0);
    if (open && max > 4) return;
    const sc = min * 1.1 + (max - min) * 1.6 + F.n * .9 + hole * 4 + (6 - play.length) * 1.3 + (F.barre ? 2.2 : 0) + (all.includes(five) && !play.includes(five) ? 1 : 0) - bonus;
    res.set(key, { fr, ...F, base: max <= 4 ? 1 : min, sc });
  };
  const fx = c.b == null && FIXED[c.r + c.q]; if (fx) test([...fx].map(x => x === 'x' ? -1 : +x), 50);
  for (let p = 1; p <= 12; p++) {
    const opt = TUN.map(t => { const o = [-1]; if (p <= 3 && okp.has(mod(t))) o.push(0); for (let f = p; f < p + 4; f++) if (okp.has(mod(t + f))) o.push(f); return o; });
    const go = (s, fr) => { if (s === 6) return test(fr);
      for (const f of opt[s]) { if (f === -1 && fr.filter((x, i) => x < 0 && fr.slice(0, i).some(y => y >= 0)).length > 1) continue; go(s + 1, [...fr, f]); } };
    go(0, []);
  }
  const L = [...res.values()].sort((a, b) => a.sc - b.sc), out = [];
  for (const v of L) { if (out.length >= 6) break;
    const m = Math.min(...v.fr.filter(f => f > 0));
    if (out.every(o => { const om = Math.min(...o.fr.filter(f => f > 0)); return Math.abs(om - m) >= 2 || (o.fr.findIndex(f => f >= 0) !== v.fr.findIndex(f => f >= 0)); })) out.push(v); }
  return cache[id] = out;
}
const guitarMidi = v => v.fr.map((f, s) => f < 0 ? null : TUN[s] + f).filter(x => x != null);

function identify(set) {
  const S = [...new Set(set.map(x => mod(x)))].sort((a, b) => a - b).join(), n = S.split(',').length, low = mod(Math.min(...set)), out = [];
  for (const no5 of [false, true]) { if (no5 && (out.length || n < 3)) break;
    for (let r = 0; r < 12; r++) for (const q in Q) { const c = C(r, q, 4, null), i5 = Q[q].i.findIndex(x => x[0] === 4 && x[1] === 7); if (no5 && i5 < 0) continue;
      if ([...new Set(pcs(c).filter((_, i) => !no5 || i !== i5))].sort((a, b) => a - b).join() === S) out.push({ ...c, b: low === r ? null : low, no5 }); } }
  return out.sort((a, b) => (a.b != null) - (b.b != null));
}

/* ---------- MIDI ---------- */
function midi(blocks, bpm) {
  const T = 480, str = s => [...s].map(c => c.charCodeAt(0) & 127), vl = n => { const o = [n & 127]; while (n >>= 7) o.unshift(n & 127 | 128); return o; };
  const u32 = n => [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255], us = Math.round(6e7 / bpm);
  const track = ev => { let t = 0, d = []; ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach(([at, , b]) => { d.push(...vl(at - t), ...b); t = at; }); d.push(0, 255, 47, 0); return [...str('MTrk'), ...u32(d.length), ...d]; };
  const a = [[0, 0, [255, 81, 3, us >> 16 & 255, us >> 8 & 255, us & 255]], [0, 0, [255, 3, 7, ...str('Acordes')]]], b = [[0, 0, [255, 3, 4, ...str('Bajo')]]];
  let t = 0, prev;
  blocks.forEach(c => { const v = voice(c, prev), e = t + Math.round(c.t * T); prev = v.top;
    v.top.forEach(n => a.push([t, 2, [144, n, 78]], [e, 1, [128, n, 0]])); b.push([t, 2, [145, v.bass, 84]], [e, 1, [129, v.bass, 0]]); t = e; });
  return new Uint8Array([...str('MThd'), 0, 0, 0, 6, 0, 1, 0, 2, T >> 8, T & 255, ...track(a), ...track(b)]);
}

/* ---------- azar con semilla ---------- */
const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ---------- progresiones originales ---------- */
const COMMON = { M: ['0 4 5 3', '0 5 3 4', '0 3 4', '0 3 4 3', '1 4 0', '0 5 1 4', '0 4 3', '0 3 5 4'], m: ['0 5 2 6', '0 6 5 6', '0 6 5 4', '0 3 4', '0 5 6', '0 3 6 2', '0 5 3 4'] };
function rarity(L, key) {
  const d = []; L.forEach(c => { const x = inKey(c, key) ? degOf(c, key) : 90 + mod(c.r - key.r); if (d.at(-1) !== x) d.push(x); });
  if (d.length > 1 && d[0] === d.at(-1)) d.pop();
  const s = d.join(' ');
  const hit = COMMON[minorish(key.m) ? 'm' : 'M'].some(p => { const a = p.split(' '); return a.some((_, i) => [...a.slice(i), ...a.slice(0, i)].join(' ') === s); });
  if (hit || d.length < 3) return [1, 'Muy usada', 'Está en miles de canciones. Funciona, pero lo tuyo va a tener que salir de la melodía y el ritmo.'];
  const out = d.filter(x => x > 6).length + L.filter(c => c.b != null).length * .5;
  return out >= 1 ? [3, 'Poco común', 'Tiene al menos un giro que no se escucha en todas partes.'] : [2, 'Conocida', 'Usa solo acordes de la familia. Suena natural, sin ser la de siempre.'];
}
const DUR = [[4, 4, 4, 4], [4, 4, 4, 4], [4, 4, 4, 2, 2], [6, 2, 4, 4], [4, 4, 2, 2, 4], [6, 2, 6, 2], [8, 4, 4]];
const TASTE = { indie: ['', 'sueno'], triste: ['sueno'], pop: ['simple', ''], dream: ['sueno'], jazz: ['jazz'], jazzm: ['jazz'], bossa: ['jazz'], soul: ['jazz'], bolero: ['simple', 'jazz'] };
/* Qué tan bien fluye un acorde hacia el siguiente, y por qué. */
function step(a, b, key) {
  const mi = minorish(key.m), ra = mod(a.r - key.r), rb = mod(b.r - key.r), mv = mod(b.r - a.r), fa = func(a, key), fb = func(b, key), ta = triad(a), N = noteName(rootNote(b.r, key, b.q));
  if (a.r === b.r) return ta === triad(b) ? [.6, 'Se queda, pero cambia de color.'] : [1.6, 'Mismo lugar, cambia la luz: de ' + (ta === 'm' ? 'menor a mayor' : 'mayor a menor') + '.'];
  if (isDom(a) && fa === 'x') return mv === 5 ? [3, 'Es un empujón: apunta directo al que sigue.'] : mv === 11 ? [2.6, 'Baja un semitono y cae perfecto.'] : mv === 1 || mv === 2 ? [1, 'Parece que va a un lado y se escapa a otro.'] : [-2, 'Empuja fuerte, pero nadie recoge ese empujón.'];
  if (/dim|m7b5/.test(a.q)) return mv === 1 || mv === 5 ? [2.4, 'Acorde de paso: se desliza al que sigue.'] : [-1.5, 'Queda colgando, le falta deslizarse a un vecino.'];
  if (!mi && ra === 5 && ta === 'm') return rb === 0 ? [3, 'Paseo prestado del menor: vuelve a casa con nostalgia.'] : rb === 7 || rb === 4 || rb === 10 ? [1.8, 'Tristeza prestada antes de la tensión.'] : [-1, 'Tristeza prestada que no alcanza a resolver.'];
  if (!mi && ra === 10) return rb === 5 || rb === 0 ? [2.6, 'Color rockero que cae bien parado.'] : rb === 7 || rb === 9 || rb === 2 ? [1, 'Color rockero.'] : [-1, 'Color que se queda sin destino.'];
  if (!mi && (ra === 8 || ra === 3)) return mv === 2 || mv === 5 || rb === 7 || rb === 0 ? [2.2, 'Luz de película, prestada del menor.'] : [-.8, 'Prestado, y suelto.'];
  if (fa === 'x' && fb === 'x') return mv === 5 || mv === 2 || mv === 7 ? [.6, 'Encadena dos sorpresas.'] : [-1.5, 'Dos sorpresas seguidas marean.'];
  if (fa === 't') return fb === 'c' ? [rb === 0 ? 3 : 2.2, rb === 0 ? 'Suelta la tensión y llega a casa.' : 'Parece que llega a casa, pero se desvía con cariño.'] : fb === 'p' ? [ra === 7 && rb === 5 ? .9 : .6, 'Retrocede en vez de resolver. Muy rockero.'] : fb === 't' ? [.5, 'Sostiene la tensión.'] : [.8, 'Escapa a una sorpresa.'];
  if (fa === 'p') return fb === 't' ? [2.8, 'Del paseo a la tensión: junta ganas de volver.'] : fb === 'c' ? [2, 'Vuelve a casa sin apuro.'] : fb === 'p' ? [mv === 9 || mv === 2 ? 1.6 : 1, 'Sigue de paseo.'] : [1.6, 'Agrega una sorpresa en el camino.'];
  if (fa === 'c') return fb === 'p' ? [2.2, 'Sale a pasear.'] : fb === 't' ? [1.6, 'Va directo a la tensión.'] : fb === 'c' ? [mv === 9 || mv === 8 ? 1.7 : 1.1, 'Sigue en casa, con otro ánimo.'] : [1.5, 'Sorpresa.'];
  return fb === 'c' ? [1.4, 'La sorpresa se calma en casa.'] : fb === 't' ? [1.4, 'La sorpresa se vuelve tensión.'] : [.9, 'La sorpresa sigue de paseo.'];
}
/* nota general de una progresión, contando la vuelta al inicio */
function flow(L, key, loop = true) {
  const n = L.length; if (n < 2) return { v: 0, st: [] }; const st = L.map((c, i) => i === n - 1 && !loop ? [0, ''] : step(c, L[(i + 1) % n], key)), F = L.map(c => func(c, key)), min = Math.min(...st.map(x => x[0]));
  let v = st.reduce((t, x) => t + x[0], 0) / n + Math.min(0, min) * .5; if (!F.includes('c')) v -= 1; if (!F.includes('t') && !F.includes('x')) v -= .35; if (F.filter(f => f === 'x').length > n / 2) v -= 1; return { v, st, F };
}
function logic(L, key) {
  const f = flow(L, key), tips = []; if (L.length < 2) return { ...f, tips }; const home = diat(key, 0, 4), V = C(key.r + 7, '7sus4');
  if (!f.F.includes('c')) tips.push(['No hay casa', 'Nada descansa. Puede ser a propósito, para flotar. Si quieres suelo, empieza en ' , { at: 0, c: home }]);
  if (!f.F.includes('t') && !f.F.includes('x')) tips.push(['Le falta tensión', 'Todo está tranquilo. Para que dé ganas de volver al inicio, termina con ', { at: L.length, c: V }]);
  f.st.forEach(([v, w], i) => { if (v < 0) { const n = L[(i + 1) % L.length], fix = isDom(L[i]) ? C(L[i].r + 5, triad(diat(key, Math.max(0, degOf(C(L[i].r + 5, ''), key)))) === 'm' ? 'm7' : 'maj7') : func(n, key) === 'c' ? V : home; if (fix.r !== n.r && fix.r !== L[i].r) tips.push(['Un salto brusco', w + ' Entre medio calza ', { at: i + 1, c: fix }]); } });
  if (func(L[0], key) === 'c' && func(L.at(-1), key) === 'c' && L.length > 2 && L[0].r === L.at(-1).r) tips.push(['Termina donde empieza', 'Al repetirse suena doble. Cambia el último por ', { at: L.length - 1, c: V, sw: 1 }]);
  return { ...f, tips: tips.slice(0, 3) };
}

/* Plan de cada parte: qué función cumple cada acorde. Primero el sentido, después el color. */
const PLAN = { intro: ['cp', 'cpcp', 'pc'], verso: ['ccpt', 'cpct', 'ccpp', 'cpcp', 'cppt'], precoro: ['ppt', 'pcpt', 'pptt'], coro: ['ptcc', 'pccp', 'cptc', 'pctc', 'ctcp', 'cpct'], puente: ['pcpt', 'cpxt', 'pcxt', 'cpcpt'] };
function original(key, style, wild = 1, role = 'verso', color = 'auto', seed = Math.random() * 1e9) {
  const R = rng(seed), pick = a => a[Math.floor(R() * a.length)], mi = minorish(key.m), fam = family(key).filter(c => !['dim', 'aug'].includes(triad(c))), by = f => fam.filter(c => func(c, key) === f), t = PRE.find(p => p.id === style)?.taste || TASTE[style] || [''], all = [];
  const near = (a, list) => { const w = list.map(c => c.r === a?.r ? .05 : a ? Math.max(.15, step(a, c, key)[0]) : c.r === key.r ? 3 : 1), T = w.reduce((x, y) => x + y, 0); let r = R() * T, i = 0; while ((r -= w[i]) > 0 && i < list.length - 1) i++; return { ...list[i] }; };
  for (let k = 0; k < 46; k++) {
    let L = []; for (const f of pick(PLAN[role] || PLAN.verso)) { let o = f === 'x' ? [] : by(f); if (!o.length) o = f === 't' ? [C(key.r + 7, '')] : fam; L.push(near(L.at(-1), o)); }
    /* giros con sentido, solo donde resuelven */
    const n = L.length, T = [];
    L.forEach((c, i) => { const nx = L[(i + 1) % n], rel = mod(c.r - key.r), rn = mod(nx.r - key.r), put = q => T.push([i, q]);
      if (!mi) { if (rel === 5 && (rn === 0 || rn === 7)) put(C(c.r, 'm')); if (rel === 5 && i && L[i - 1].r === c.r) put(C(c.r, 'm')); if (rel === 7 && rn === 0 || rel === 2 && rn === 5) put(C(key.r + 10, '')); if (rel === 9 && (rn === 7 || rn === 5)) put(C(key.r + 8, '')); if (rel === 4 && rn === 5) put(C(key.r + 3, '')); }
      else { if (rel === 7 || rel === 10 && rn === 0) put(C(key.r + 7, '7')); if (rel === 5 && rn === 0) put(C(c.r, '')); if (rel === 8 && rn === 7 || rel === 3 && rn === 0) put(C(key.r + 1, 'maj7')); }
      if (func(nx, key) !== 't' || true) { const v = C(nx.r + 7, '7'); if (i && v.r !== L[i - 1].r && nx.r !== key.r && func(c, key) !== 't') put(v); } });
    const many = wild === 0 ? 0 : wild === 1 ? (R() < .8 ? 1 : 0) : 1 + (R() < .5); for (let z = 0; z < many && T.length; z++) { const [i, q] = T.splice(Math.floor(R() * T.length), 1)[0]; if (i || role === 'puente') L[i] = { ...q }; }
    if (n === 4 && R() < .22 && wild) L.splice(2, 0, { ...L[2], half: 1 });
    const D = { 2: [8, 8], 3: pick([[8, 4, 4], [4, 4, 8], [6, 2, 8]]), 4: pick([[4, 4, 4, 4], [4, 4, 4, 4], [6, 2, 6, 2], [6, 2, 4, 4]]), 5: [4, 4, 2, 2, 4] }[L.length] || L.map(() => 4); L = L.map((c, i) => ({ r: c.r, q: c.q, b: null, t: D[i] }));
    const f = flow(L, key), uni = new Set(L.map(c => c.r)).size, ra = rarity(L, key)[0]; let s = f.v + (uni >= Math.min(3, n) ? 0 : -1.5) + R() * .7; if (wild && ra === 1) s -= .8; if (wild === 2 && ra === 3) s += .5; if (Math.min(...f.st.map(x => x[0])) < 0) s -= 1.5; all.push([s, L]);
  }
  let best = all.sort((a, b) => b[0] - a[0])[Math.floor(R() * 5)][1]; const mm = pick(t), md = color !== 'auto' ? color : mm === 'simple' || mm === '' ? 'mezcla' : mm;
  best = mood(best, key, md, R).map(c => ({ ...c })); if (wild && md !== 'power' && R() < .3) best = mood(best, key, 'bajo'); return best;
}

/* ---------- posiciones de escala en guitarra ---------- */
function box(r, sc, k) {
  const base = sc === 'blues' ? 'pentam' : sc === 'bebop' ? 'mixo' : sc, st = SC[base].st, per = st.length === 5 ? 2 : 3, lad = [];
  for (let m = 40; m < 100; m++) if (st.includes(mod(m - r))) lad.push(m);
  let i = lad.findIndex(m => mod(m - r) === st[mod(k, st.length)]), out = [];
  const place = i => TUN.flatMap((t, s) => lad.slice(i + s * per, i + (s + 1) * per).map(m => ({ s, f: m - t, m })));
  if (st.length === 6 && sc !== 'blues') { let f0 = lad[i] - 40; if (f0 < 1) f0 += 12; let last = 0; TUN.forEach((t, s) => { for (let f = f0 - 1; f <= f0 + 4; f++) if (st.includes(mod(t + f - r)) && t + f > last && (s || f >= f0)) { out.push({ s, f, m: t + f }); last = t + f; } }); } else out = place(i);
  if (out.some(n => n.f < 0)) { out = place(i + st.length); }
  if (sc === 'blues') { const lo = Math.min(...out.map(n => n.f)), hi = Math.max(...out.map(n => n.f)); TUN.forEach((t, s) => { for (let f = lo; f <= hi; f++) if (mod(t + f - r) === 6) out.push({ s, f, m: t + f, blue: 1 }); }); }
  TUN.forEach((_, s) => { const L = out.filter(n => n.s === s), a = Math.min(...L.map(n => n.f)); const lo = Math.min(...out.map(n => n.f));
    L.forEach(n => { const d = n.f - (per === 3 ? a : lo); n.g = n.f === 0 ? 0 : per === 3 ? [1, 2, d === 2 && L.some(x => x.f - a === 4) ? 2 : 3, 3, 4, 4][d] ?? 4 : Math.min(4, d + 1); });
    if (per === 3 && L.length === 3) { const S = [...L].sort((x, y) => x.f - y.f); if (S[2].f > 0) S[2].g = 4; } });
  return out.sort((a, b) => a.m - b.m || a.s - b.s);
}
const boxes = sc => (sc === 'blues' ? 5 : sc === 'bebop' ? 7 : SC[sc].st.length);

/* ---------- solos ---------- */
const MOT = [
  [[[0, 1], [1, 1], [2, 2]], [[0, 1.5], [1.5, .5], [2, 2]], [[0, 2], [2, 1], [3, 1]], [[1, 1], [2, 1], [3, 1]], [[0, 1], [2, 1], [3, 1]]],
  [[[0, .5], [.5, .5], [1, 1], [2, 1.5]], [[0, 1], [1, .5], [1.5, .5], [2, .5], [2.5, 1.5]], [[.5, .5], [1, .5], [1.5, 1], [2.5, .5], [3, 1]], [[0, 1.5], [1.5, .5], [2, .5], [2.5, .5], [3, 1]]],
  [[[0, .5], [.5, .5], [1, .5], [1.5, .5], [2, .5], [2.5, .5], [3, 1]], [[.5, .25], [.75, .25], [1, .5], [1.5, 1], [2.5, .5], [3, .5], [3.5, .5]], [[0, .25], [.25, .25], [.5, .5], [1, 1], [2, .5], [2.5, .5], [3, .5], [3.5, .5]], [[0, .75], [.75, .75], [1.5, .5], [2, .75], [2.75, .75], [3.5, .5]]]
];
function solo({ list, key, inst, level, pos = 0, seeds }) {
  const mi = minorish(key.m), pent = mi ? 'pentam' : 'pentaM', full = SC[key.m].st, base = level === 1 ? SC[pent].st : full, total = list.reduce((t, c) => t + c.t, 0), bars = Math.max(1, Math.ceil(total / 4)), out = [];
  const at = b => { let t = 0; for (const c of list) { t += c.t; if (b < t - 1e-6) return c; } return list.at(-1); };
  let lad;
  if (inst === 'g') { const bx = box(key.r, pent, pos), lo = Math.max(0, Math.min(...bx.map(n => n.f))), hi = Math.max(...bx.map(n => n.f)); lad = []; TUN.forEach((t, s) => { if (s < 1) return; for (let f = lo; f <= hi; f++) if (!lad.some(n => n.m === t + f)) lad.push({ m: t + f, s, f }); }); }
  else lad = Array.from({ length: 27 }, (_, i) => ({ m: 60 + i }));
  let cur = lad[Math.floor(lad.length * .5)].m;
  const m0 = rng(seeds[0] * 7 + 1), motif = Math.floor(m0() * 9), con = Array.from({ length: 9 }, () => m0() < .5 ? -1 : 1);
  for (let b = 0; b < bars; b++) {
    const R = rng(seeds[b] ?? seeds[0] + b * 97), S = MOT[level - 1], rep = b % 4, last = b === bars - 1;
    const mt = last ? [[0, 1], [1, 1], [2, 2]] : S[(rep === 2 ? Math.floor(R() * S.length) : motif) % S.length];
    mt.forEach(([s, d], i) => {
      const st = b * 4 + s; if (st >= total) return;
      const c = at(st), ch = pcs(c), alt = ch.filter(p => !full.includes(mod(p - key.r)));
      const ok = m => { const p = mod(m); if (ch.includes(p)) return 2; const x = mod(p - key.r); return base.includes(x) && !alt.some(a => mod(a - p) === 1 || mod(p - a) === 1) ? 1 : 0; };
      const strong = i === 0 || s % 2 === 0 || d >= 1.5 || at(Math.max(0, st - .6)) !== c, dir = (rep === 1 ? con[i] : rep === 3 ? -con[i] : con[(i + rep) % 9]);
      const end = last && i === mt.length - 1;
      const cand = lad.filter(n => { const k = ok(n.m); return end ? mod(n.m) === c.r || (mod(n.m) === key.r && ch.includes(key.r)) : strong ? k === 2 : k > 0; });
      const pool = cand.length ? cand : lad.filter(n => ch.includes(mod(n.m)));
      const mid = lad[Math.floor(lad.length / 2)].m, sc = n => { const g = n.m - cur; return Math.abs(Math.abs(g) - (level === 3 && !strong ? 2 : 2.5)) + (Math.sign(g) === dir ? 0 : 2.2) + (g === 0 ? 3 : 0) + Math.abs(n.m - mid) * .16 + R() * 2.4; };
      const n = pool.map(n => [sc(n), n]).sort((a, z) => a[0] - z[0])[0][1];
      cur = n.m; const p = mod(n.m);
      out.push({ ...n, t: st, d: Math.min(d, total - st), k: p === c.r ? 'r' : ch.includes(p) ? 'a' : 'p', b });
    });
  }
  return { notes: out, bars, total, scale: level === 1 ? pent : key.m };
}

function smf(tracks, bpm) {
  const T = 480, vl = n => { const o = [n & 127]; while (n >>= 7) o.unshift(n & 127 | 128); return o; }, u4 = n => [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255], S = s => [...s].map(c => c.charCodeAt(0) & 127), us = Math.round(6e7 / bpm);
  const tr = d => [...S('MTrk'), ...u4(d.length + 4), ...d, 0, 255, 47, 0];
  return new Uint8Array([...S('MThd'), 0, 0, 0, 6, 0, 1, 0, tracks.length + 1, T >> 8, T & 255, ...tr([0, 255, 81, 3, us >> 16 & 255, us >> 8 & 255, us & 255, 0, 255, 88, 4, 4, 2, 24, 8]), ...tracks.flatMap(k => {
    const ev = k.L.flatMap(n => { const a = Math.round(n.t * T); return [[a, 1, [144 + k.c, n.m, n.v]], [Math.max(a + 10, Math.round((n.t + n.d) * T)), 0, [128 + k.c, n.m, 0]]]; }).sort((a, b) => a[0] - b[0] || a[1] - b[1]); let t = 0; const d = [0, 255, 3, k.n.length, ...S(k.n)];
    ev.forEach(([a, , b]) => { d.push(...vl(a - t), ...b); t = a; }); return tr(d); })]);
}

root.M = { fingers, VO, step, flow, logic, colors, triad, smf, rng, rarity, original, box, boxes, solo, mod, Q, SC, FUN, MOODS, PRE, ROM, TUN, tonic, simple, noteName, scaleNotes, rootNote, chordNotes, chordName, pcs, parse, func, roman, inKey, diat, family, degOf, C, same, nextChords, variations, mood, fromPreset, transpose, remode, voice, pianoShape, guitar, guitarMidi, identify, midi, minorish, isDom };
if (typeof module !== 'undefined') module.exports = root.M;
})(typeof window !== 'undefined' ? window : globalThis);
