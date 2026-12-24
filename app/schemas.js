/* Esquemas armónicos con nombre. Cada género crea a partir de los suyos y los varía. */
{
const A = `
eje|Eje del pop|0: 7: 9:m 5:|Casa, tensión, sombra y paseo. Gira sola, por eso está en todas partes.
cantautor|Cantautor|9:m 5: 0: 7:|El mismo eje, pero parte desde la sombra: más íntimo.
doowop|Doo-wop|0: 9:m 5: 7:|La vuelta de los 50. Cada acorde prepara al siguiente.
soul|Vuelta soul 1-6-2-5|0:maj7 9:m7 2:m7 7:7|Doo-wop con séptimas. La cama de medio soul y R&B.
rayuela|Rayuela|5: 7: 9:m 0:|Sube, sube, se desvía a la sombra y recién ahí llega a casa.
real|Camino real|5:maj7 7:7 4:m7 9:m7|El clásico del pop japonés: promete casa y nunca descansa del todo.
dos|Vuelta nocturna|5:maj7 4:7 9:m7 0:7|Un acorde con empujón cae en la sombra y otro te devuelve al inicio. Elegante y nocturno.
iivi|Paseo, tensión, casa (ii-V-I)|2:m7 7:7 0:maj7:8|El motor del jazz: dos caídas por quintas y a descansar.
vuelta|Vuelta 3-6-2-5|4:m7 9:7 2:m7 7:7|Cadena de quintas: cada acorde empuja al que sigue.
trasera|Puerta trasera|2:m7 10:7 0:maj7:8|Llega a casa por el patio: el ♭VII reemplaza a la tensión de siempre.
tritono|ii-V-I con tritono|2:m7 1:7 0:maj7:8|La tensión baja un semitono en vez de saltar. Muy bossa y jazz.
jobim|Vuelta de bossa|0:maj7 2:7 2:m7 7:7|El segundo acorde brilla en mayor y después se apaga en menor.
canon|Canon|0: 7: 9:m 4:m 5: 0: 5: 7:|Viaje largo por la familia completa. Emotivo y amplio.
mixo|Rock mixolidio|0: 10: 5: 0:|El ♭VII baja a paseo y a casa. Riff de carretera.
cadena|Caída de cuartas|8::2 3::2 10::2 5::2 0::8|Cuatro acordes que caen encadenados hasta casa. Épico.
apaga|Luz que se apaga|0: 4: 5: 5:m|El paseo mayor se vuelve menor: nostalgia inmediata.
flota|Casa que se nubla|0:maj7 5:maj7 5:m6 0:add9|Paseo mayor, paseo menor y vuelta suave.
linea|Bajo que baja|0: 7::4:11 9:m7 0::4:7|Los acordes cambian poco y el bajo camina hacia abajo.
dosM|Dos que flotan|0:maj7:8 5:maj7:8|Solo casa y paseo. Todo queda en el sonido y la melodía.
abierta|Cuerdas abiertas|0:add9 5:add9 9:m7 7:add11|Notas comunes que siguen sonando mientras cambia el bajo.
lidia|Mirada lidia|0:maj7:8 2:add9:8|El segundo mayor abre una ventana de fantasía.
tres|Tres acordes|0: 5: 7: 5:|Rock and roll, folk y punk: nada sobra.
blues|Blues de doce|0:7 0:7 0:7 0:7 5:7 5:7 0:7 0:7 7:7 5:7 0:7 7:7|Tres frases: dices, repites y respondes.
iglesia|Subida gospel|5:maj7 6:dim7 0::4:7 9:7 2:m7 7:7sus4 0:6/9:8|El bajo sube de a un semitono y todo explota en casa.
empuje|Empujón al alma|0: 4:7 9:m7 5:maj7|Un 7 fuera de la escala empuja directo a la sombra.
domM|Tónica y dominante|0::8 7:7:8|Ida y vuelta entre casa y tensión. Danza pura.
eolia|Vuelta menor|0:m 8: 3: 10:|El eje del pop visto desde la sombra.
lamento|Lamento|0:m 10: 8: 7:|Baja escalón por escalón hasta la tensión. Flamenco, surf, tango.
epica|Épica menor|0:m 10: 8: 10:|Baja y vuelve a subir. No termina nunca.
clasica|Menor clásica|0:m 5:m 7:7 0:m|Casa, paseo, tensión, casa, todo en penumbra.
drama|Drama menor|0:m 8: 5:m 7:|Se abre, se hunde y queda pidiendo volver.
iivm|ii-V-i menor|2:m7b5 7:7b9 0:m9:8|El motor del jazz, versión noche.
quintas|Quintas en menor|5:m7 10:7 3:maj7 8:maj7|Cae por quintas y toca la luz sin quedarse.
hojas|Quintas completas|5:m7 10:7 3:maj7 8:maj7 2:m7b5 7:7 0:m7:8|Pasa por la luz y vuelve a la noche.
marea|Marea|8:maj7 10: 0:m7 0:m7|Parte en el aire y recién a la mitad toca suelo.
sube|Subida menor|0:m 3: 8: 10:|Gana luz en cada paso.
oscura|Oscura|0:m 8: 7:m 0:m|Sin tensión mayor: pesa y no suelta.
dosm|Dos en la noche|0:m9:8 8:maj7:8|Solo dos acordes. El ritmo hace el resto.
doria|Vaivén dórico|0:m9:8 5:9:8|Menor con sol: el paseo es mayor. Funk y house.
frigia|Semitono frigio|0:m:8 1:maj7:8|Un semitono de distancia. Amenaza y arena.
andaluza|Cadencia andaluza|5:m 3: 1: 0:|La bajada del flamenco: termina en mayor y quema.
polvo|Bajada con polvo|0:m7 10:7 8:maj7 7:7|El lamento con séptimas, como vinilo viejo.
quintaP|Saltos de quinta|0:5 3:5 5:5 8:5|Quintas que saltan sin decir si son alegres o tristes.
prestado|Final prestado|0:maj7 7:m7 5:maj7 8:maj7|La tensión se vuelve menor y el cierre viene de otra escala. R&B moderno.
ciudad|Vuelta de ciudad|2:m9 7:7b9 4:m7 9:m7|Paseo, tensión y un desvío: gira sin pisar nunca la casa.
escalera|Escalera sin casa|2:m7 4:m7 5:maj7:8|Sube tres escalones y se queda mirando desde arriba.
empujon|Vuelta que duele|0:maj7 9:m7 2:m7 4:7|La vuelta de los 50, pero el último acorde empuja hacia la sombra.
cielo|Cielo abierto|0: 7: 2:m 5:|Baja de la tensión al paseo sin pasar por casa. Puede girar toda la canción.
cieloM|Cielo desde la sombra|3: 10: 5:m 8:|La misma vuelta, escuchada en menor: luz con pena.
cruce|Quintas cruzadas|0:5 5:5 3:5 8:5|Dos saltos iguales a distinta altura. Riff de los 90.
semitono|Coro a un semitono|3: 0:m 1:maj7:8|Un acorde vecino que no pertenece y por eso flota.
brillo|Menor con brillo|0:m7 3:add9 8:maj7 10:sus2|Las mismas notas agudas suenan en todos los acordes.`;
M.ARQ = Object.fromEntries(A.trim().split('\n').map(l => { const [id, n, s, w] = l.split('|'); return [id, { id, n, s, w }]; }));
for (const a of Object.values(M.ARQ)) for (const x of a.s.split(' ')) if (!M.Q[x.split(':')[1] || '']) throw Error('acorde ' + a.id + ' ' + x);
const G = `
indie:abierta apaga rayuela eje mixo|clasico:mixo cadena tres|alter:eolia quintaP drama cruce|grunge:quintaP eolia cruce|punk:tres eje doowop|poppunk:eje cantautor rayuela|postpunk:epica eolia sube cieloM|garage:mixo tres cadena cielo|hard:epica quintaP|metal:frigia quintaP|prog:doria brillo epica|math:dosM linea rayuela|emo:eolia marea drama|midwest:dosM real eje|postrock:abierta dosM eje|britpop:apaga mixo linea eje|surf:lamento clasica|psico:mixo cadena doria
shoegaze:abierta dosM flota eje|dream:flota dosM abierta doowop escalera|nugaze:brillo marea dosm|blackgaze:marea epica brillo|grungegaze:quintaP brillo|slowcore:dosM linea|ethereal:brillo epica dosm|space:doria dosm|ambient:lidia dosM|dreamwave:real flota soul
triste:brillo eolia oscura marea|chile:eje apaga empujon marea|indiepop:soul doowop real empujon|indiefolk:linea eje doowop|bedroom:dos flota soul real empujon escalera|lofiindie:apaga mixo escalera|chamber:linea empuje canon|synthindie:marea eolia brillo
jangle:abierta eje linea doowop cielo|paisley:mixo cadena abierta|dunedin:tres abierta|c86:eje tres|twee:doowop soul|college:cantautor abierta|dolewave:tres doowop|folkrock:mixo linea tres|powerpop:apaga linea eje cielo|janglemod:real soul flota|janglesad:brillo eolia cieloM
pop:eje cantautor rayuela doowop|balada:linea eje canon apaga|synthpop:eolia marea epica|citypop:real dos vuelta trasera ciudad|kpop:dos real marea ciudad|disco:quintas clasica polvo|hyperpop:rayuela cantautor|latinpop:eolia drama lamento
jazz:iivi vuelta soul trasera tritono|jazzm:iivm hojas quintas|bebop:vuelta iivi tritono|modal:doria dosm|cool:iivi jobim trasera|fusion:doria frigia dosm|smooth:dos iivi trasera|manouche:clasica iivm|latinjazz:iivm polvo quintas
soul:polvo dosm quintas doria|soulcl:soul empuje doowop prestado|rnb:marea dosm quintas semitono|funk:doria|blues:blues|gospel:iglesia empuje vuelta
lofi:polvo quintas hojas dosm|boombap:dosm polvo clasica|trap:oscura drama epica sube|drill:frigia oscura drama|reggaeton:eolia drama clasica|house:sube dosm marea|deephouse:doria dosm|techno:frigia epica|dnb:dosm marea brillo|futurebass:rayuela dos real|synthwave:eolia marea epica|triphop:dosm polvo drama
bossa:jobim tritono iivi vuelta|bolero:clasica polvo iivm|samba:jobim vuelta iivi|cumbia:clasica lamento eolia|salsa:clasica lamento|bachata:lamento clasica eolia|tango:clasica iivm drama|cancion:sube eolia clasica|cueca:domM tres|trova:empuje linea jobim|flamenco:andaluza frigia|mpb:flota jobim trasera
folk:tres doowop eje|country:tres domM|celta:epica oscura|reggae:tres doowop|ska:doowop tres|dub:dosm epica|clasica:canon linea domM|cine:eolia brillo drama|fantasia:lidia|terror:clasica frigia`;
const TR = L => L.map(c => ({ ...c }));
for (const l of G.trim().split(/[\n|]/)) { const [id, a] = l.split(':'), p = M.PRE.find(p => p.id === id); if (!p) throw Error('género ' + id); p.arq = a.split(' ').map(x => { if (!M.ARQ[x]) throw Error('esquema ' + x); return M.ARQ[x]; }); p.p = [...p.arq.map(x => ({ n: x.n, s: x.s, w: x.w })), ...p.p.filter(x => !p.arq.some(y => y.s === x.s)).map((x, i) => ({ ...x, n: /^Típica/.test(x.n) ? 'Del género ' + (i + 1) : x.n }))]; }
const plan = M.original;
M.original = (key, style, wild = 1, role = 'verso', color = 'auto', rnd = Math.random) => {
  const g = M.PRE.find(p => p.id === style); if (!g?.arq || rnd() < .12) return plan(key, style, wild, role, color);
  if (color === 'auto' && g.mv && g.taste[0] !== 'blues' && g.m === key.m && rnd() < .6) { const L = M.compose(key, g.mv, M.genPal(g), { rnd }), pw = g.taste[0] === 'power'; if (L) return pw ? Object.assign(L.map(c => ({ ...c, q: '5' })), { from: L.from }) : L; }
  const pick = a => a[Math.floor(rnd() * a.length)], fam = M.family(key, 4), all = [], eq = (a, b) => a.length === b.length && a.every((c, i) => c.r === b[i].r && M.triad(c) === M.triad(b[i]));
  for (let k = 0; k < 40; k++) {
    const q = pick(g.arq), base = M.fromPreset(q.s, key.r); let L = TR(base); const long = L.length > 7, rich = L.some(c => M.triad(c) !== c.q);
    const mut = { rel(L) { const i = 1 + Math.floor(rnd() * (L.length - 1)), d = M.degOf(L[i], key), f = M.func(L[i], key), o = d < 0 ? [] : [fam[(d + 2) % 7], fam[(d + 5) % 7]].filter(c => !/dim|b5|aug|mmaj/.test(c.q) && M.func(c, key) === f && c.r !== L[i - 1].r && c.r !== L[(i + 1) % L.length].r); if (o.length) { const c = pick(o); L[i] = { ...c, q: rich ? c.q : M.triad(c), t: L[i].t }; } },
      push(L) { const i = 1 + Math.floor(rnd() * (L.length - 1)), n = L[(i + 1) % L.length]; if (L[i].t < 4 || L.length > 6 || /dim/.test(n.q)) return; const v = M.C(n.r + 7, rnd() < .25 ? '7sus4' : '7', 2); if (v.r === L[i].r || v.r === n.r) return; L[i].t -= 2; L.splice(i + 1, 0, v); },
      cloud(L) { const i = L.findIndex((c, i) => i && M.mod(c.r - key.r) === 5 && !M.minorish(key.m) && M.triad(c) === '' && [0, 7].includes(M.mod(L[(i + 1) % L.length].r - key.r))); if (i > 0) { if (L[i].t >= 4 && rnd() < .5) { L[i].t -= 2; L.splice(i + 1, 0, M.C(L[i].r, rich ? 'm6' : 'm', 2)); } else L[i].q = rich ? 'm6' : 'm'; } },
      turn(L) { const n = Math.floor(rnd() * L.length); L.push(...L.splice(0, n)); }, sway(L) { if (L.length === 4 && L.every(c => c.t === 4)) [6, 2, 6, 2].forEach((t, i) => L[i].t = t); },
      open(L) { const c = L[Math.floor(rnd() * L.length)], v = M.colors(c, key).filter(x => x.ok && x.q !== c.q && !/^m?$/.test(x.q)); if (v.length && !M.isDom(c)) c.q = pick(v.slice(0, 4)).q; } };
    const W = long ? ['rel', 'open'] : wild === 0 ? ['open', 'turn', 'rel'] : ['rel', 'push', 'cloud', 'turn', 'sway', 'open', 'rel']; for (let z = 0; z < 1 + wild; z++) mut[pick(W)](L);
    if (role === 'coro' && !long && M.func(L[0], key) === 'c' && rnd() < .5) mut.turn(L); if (role === 'verso' && !long && M.func(L[0], key) === 't') mut.turn(L);
    if (L.some((c, i) => i && c.r === L[i - 1].r && c.q === L[i - 1].q) && q.id !== 'blues') continue;
    const f = M.flow(L, key); let s = f.v + rnd() * 1.5; if (eq(L, base)) s -= wild ? 1.6 : .4; if (Math.min(...f.st.map(x => x[0])) < 0) s -= 1.4; all.push([s, L, q, rich]);
  }
  if (!all.length) return plan(key, style, wild, role, color); const [, L, q, rich] = all.sort((a, b) => b[0] - a[0])[0], t = pick(g.taste), md = color !== 'auto' ? color : /power|blues/.test(t) ? t : rich ? (t === 'jazz' ? 'jazz' : null) : t === 'simple' || !t ? 'mezcla' : t;
  const out = md ? M.mood(L, key, md, rnd) : L; out.from = q.id; return out.map ? Object.assign(out.map(c => ({ ...c })), { from: q.id }) : out;
};
}
