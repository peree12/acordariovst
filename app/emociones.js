/* Emociones: qué quieres transmitir. x va de sombra (-1) a luz (1), y de calma (-1) a energía (1). */
{
const E = `
rabiosa|Rabiosa|-.8|.95|m|cruce lamento semitono|0:m 8: 10: 5:m 3: 7:|Quieres gritar algo, no explicarlo.|Acordes duros y cortos, saltos bruscos y casi nada de descanso.|¿A quién le estás hablando? Dilo en una frase y repítela.
euforica|Eufórica|.55|.95|M|cielo bemol7 sincasa bemol3|0: 5: 7: 10: 9:m 2:m|Todos cantan abrazados y nadie quiere que termine.|Mayores abiertos que se mueven rápido y no se quedan mucho en casa.|Elige una frase que mil personas puedan gritar.
epica|Épica|-.15|.68|m|marea subem pedalm|0:m 8: 3: 10: 5:m 8:maj7|Una subida larga, algo grande está por pasar.|Parte en la sombra y sube a mayores grandes sin usar la tensión clásica.|¿Qué está en juego? Que se entienda en el primer verso.
alegre|Alegre|.85|.6|M|cielo vuelta plagal regreso|0: 5: 7: 9:m 2:m 0:add9 5:maj7|Sol, amigos, caminar rápido sin razón.|Casa y paseo mayores, con vueltas cortas que caen siempre paradas.|Cuenta algo chico que te hizo bien hoy.
inquieta|Inquieta|-.7|.38|m|noche mayormenor semitono menores|0:m 7:7 8: 5:m 1:maj7 7:m 0:m9|Algo no calza y no sabes qué es.|Acordes a medio paso y tensiones que tardan en resolver.|Haz preguntas y no las respondas.
esperanzada|Esperanzada|.5|.25|M|sincasa media linea plagal|5: 7: 9:m 0: 4:m 5:add9 0:add9|Fue difícil, pero ya se ve la salida.|Pasa por la sombra y vuelve hacia arriba. La casa llega tarde y por eso emociona.|Parte por lo que costó y termina en lo que viene.
misteriosa|Misteriosa|-.68|-.02|m|semitono dorico vecinom|0:m9 1:maj7 5:9 7:m7 8:maj7 0:m7|Una calle vacía a las tres de la mañana.|Pocos acordes, un vecino a medio paso y ninguna respuesta clara.|Describe el lugar y esconde lo que pasó ahí.
nocturna|Nocturna|-.2|.02|m|dorico quintasm polvo vecinom|0:m9 5:9 8:maj7 10:7 3:maj7 5:m7 7:m7|Luces de la ciudad, algo entre deseo y soledad.|Menores con séptima y novena que caminan sin apuro.|Habla bajito, como si estuvieras al lado.
romantica|Romántica|.6|-.28|M|regreso vaiven empuje2 nubla casa7|0:maj7 5:maj7 2:m7 7:7 4:m7 9:7 5:m6|Mirar a alguien y que se note.|Séptimas suaves que se empujan entre sí hasta caer en casa.|Un detalle de esa persona que nadie más ve.
nostalgica|Nostálgica|-.05|-.3|M|nubla empuje3 apaga linea escalera|0:maj7 5: 5:m 4:7 9:m 4:m7 5:m6 2:m7|Volver a tu barrio después de años.|Mayores que se nublan: el paseo pasa a menor y una nota se apaga.|Un objeto, un olor, una hora del día.
melancolica|Melancólica|-.55|-.58|m|lamento polvo aire marea|0:m7 8:maj7 10: 5:m7 3:maj7 7:m7|Estás triste, pero hay algo bonito en eso.|Menores suaves y bajadas largas, con un mayor que consuela.|Di lo que extrañas sin nombrarlo.
sonadora|Soñadora|.25|-.6|M|vaiven pedal mayor2 plagal prestado|0:maj7 5:maj7 5:add9 0:sus2 2: 8:maj7 9:m7|Flotar, entre dormido y despierto.|Séptimas mayores y suspendidos que nunca empujan.|Imágenes sueltas, sin ordenar la historia.
desolada|Desolada|-.95|-.92|m|aire lamento pedalm|0:m 8:maj7 5:m 7:m 0:madd9 10:sus2|No queda nadie en la casa.|Dos o tres acordes menores, lentos, con mucho silencio entre medio.|Frases cortas. Deja espacios vacíos.
enpaz|En paz|.72|-.92|M|plagal vaiven pedal|0:add9 5:add9 0:maj7 5:maj7 9:m7 0:6|Domingo en la mañana, sin nada que hacer.|Casa y paseo, ida y vuelta, sin tensión en ningún lado.|Cuenta lo que ves desde la ventana.`;
M.EMO = Object.fromEntries(E.trim().split('\n').map(l => { const [id, n, x, y, mo, mv, pal, esc, por, le] = l.split('|'); return [id, { id, n, x: +x, y: +y, mo, mv: mv.split(' '), pal: pal.split(' ').map(t => [t.includes(':') ? t : t + ':', 2]), esc, por, le }]; }));
for (const e of Object.values(M.EMO)) for (const v of e.mv) if (!M.MV[v]) throw Error('recurso ' + v);
/* mismas notas, otra luz: tono relativo mayor o menor */
const OFF = { mayor: 0, dorica: 2, frigia: 4, lidia: 5, mixo: 7, menor: 9, armonica: 9 };
M.relKey = (k, minor) => { if (M.minorish(k.m) === minor) return { ...k }; const c = M.mod(k.r - (OFF[k.m] ?? 0)); return minor ? { r: M.mod(c + 9), m: 'menor' } : { r: c, m: 'mayor' }; };
const lux = c => { const t = M.triad(c), q = c.q; let v = t === '' ? 1 : t === 'm' ? -1 : t === 'dim' ? -1.1 : 0; if (/^maj/.test(q)) v -= .4; if (/^m(7|9|11|13)$/.test(q)) v += .3; if (/sus|^5$/.test(q)) v = 0; if (/^(7|9|13|7b9|7#9)/.test(q)) v -= .35; if (/aug|#5/.test(q)) v = -.3; return v; };
/* lee qué transmite una progresión: luz, energía y por qué */
M.feel = (L, key, bpm = 100) => {
  if (!L.length) return null; const T = L.reduce((a, c) => a + c.t, 0), k = { r: key.r, m: key.m }, mi = M.minorish(key.m); let x = 0;
  L.forEach((c, i) => { x += lux(c) * c.t / T * (i ? 1 : 1.15); }); x = x * .85 + (mi ? -.3 : .15);
  const nub = !mi && L.some(c => M.triad(c) === 'm' && M.mod(c.r - key.r) === 5), out = L.filter(c => !M.inKey(c, k)).length, dom = L.filter(M.isDom).length, semi = L.some((c, i) => { const d = M.mod(L[(i + 1) % L.length].r - c.r); return d === 1 || d === 11; }) && out > 0;
  if (nub) x -= .3; if (semi) x -= .12; x = Math.max(-1, Math.min(1, x));
  const y = Math.max(-1, Math.min(1, (bpm - 104) / 52 + (L.length / T - .25) * .8)), W = [], mn = L.filter(c => M.triad(c) === 'm').length;
  W.push(mn > L.length / 2 ? 'Mandan los menores: eso tira hacia la sombra.' : mn === 0 ? 'No hay ningún menor: suena abierta y luminosa.' : mn * 2 === L.length ? 'Mitad mayores y mitad menores: queda entre la luz y la sombra.' : 'Mandan los mayores, con ' + (mn > 1 ? mn + ' menores' : 'un menor') + ' que le da' + (mn > 1 ? 'n' : '') + ' profundidad.');
  if (nub) W.push('El paseo se pone menor, y eso siempre suena a recuerdo.'); if (semi) W.push('Hay un salto de medio paso, que mete misterio.');
  if (dom > 1) W.push('Tiene ' + dom + ' acordes de tensión: empuja bastante.'); else if (!dom && L.length > 2) W.push('No tiene acordes 7 que empujen: flota más de lo que avanza.');
  W.push(bpm < 82 ? 'A ' + bpm + ' BPM respira lento.' : bpm > 125 ? 'A ' + bpm + ' BPM va con impulso.' : 'A ' + bpm + ' BPM camina tranquila.');
  const near = Object.values(M.EMO).map(e => [Math.hypot((e.x - x) * 1.15, e.y - y) + ((e.mo === 'm') === mi ? 0 : .22), e]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
  return { x, y, w: W, near };
};
/* compone con la emoción, dentro del género o del mundo del artista */
M.emoOwn = (src, g, key, e, rnd = Math.random) => {
  const mi = e.mo === 'm', own = src.mv || g.mv, inter = own.filter(v => e.mv.includes(v)), side = own.filter(v => (M.MV[v].mo === 'm') === mi), base = Object.entries(src.pal || {}).find(([m]) => M.minorish(m) === mi)?.[1] || (M.minorish(g.m) === mi ? M.genPal(g) : []);
  const all = Object.values(src.pal || {}).flat().concat(src.pal ? [] : M.genPal(g)), lush0 = all.filter(([t]) => /7|9|11|13|add|sus|6/.test(t.split(':')[1])).length / Math.max(1, all.length), lush = /sonadora|enpaz|romantica/.test(e.id) ? Math.max(.5, lush0) : e.y > .6 ? Math.min(.2, lush0) : lush0;
  const dressed = e.pal.map(([t, w]) => { const [r, q] = t.split(':'); return [r + ':' + (lush < .25 ? (q[0] === 'm' && q[1] !== 'a' ? 'm' : q === '7' ? '7' : '') : lush > .55 && q === '' ? (r === '7' || r === '10' ? '7' : 'maj7') : lush > .55 && q === 'm' ? 'm7' : q), w]; });
  let best = null; for (let i = 0; i < 4; i++) { const L = M.compose(key, [...inter, ...inter, ...e.mv, ...side.slice(0, 1)], [...base.map(([t, w]) => [t, Math.min(2, w)]), ...dressed], { rnd, fit: L => -Math.abs(M.feel(L, { r: 0, m: key.m }).x - e.x) * 2.2 }); if (!L) continue; const d = Math.abs(M.feel(L, key).x - e.x); if (!best || d < best[0]) best = [d, L]; if (d < .28) break; }
  if (!best) return null; const L = e.y > .6 ? Object.assign(best[1].map(c => ({ ...c, q: M.triad(c) === 'm' ? 'm' : M.triad(c) === '' && !M.isDom(c) && !/sus|add/.test(c.q) ? '' : c.q })), { from: best[1].from }) : best[1], pw = g.taste?.[0] === 'power' && !src.pal; return pw && e.y > .6 ? Object.assign(L.map(c => ({ ...c, q: '5' })), { from: L.from }) : L;
};
M.emoBeat = (src, e, last, rnd = Math.random) => {
  const to = 104 + 50 * e.y, r = src.r || [], x = r.length > 1 ? r.map((v, i) => [Math.abs(v.bpm - to) + rnd() * 22 + (i === last ? 14 : 0), i]).sort((a, b) => a[0] - b[0])[0][1] : -1, b = x >= 0 ? { ...M.energy({ ...src, r: [r[x]] }, -1, rnd), i: x } : M.energy({ ...src, r: r.length ? r : [] }, r.length ? -1 : last, rnd);
  const o = { ...b, bpm: Math.round(Math.max(54, Math.min(184, b.bpm * .38 + to * .62))) }; if (x < 0 && e.y < -.5 && /movido|punk|baile|surf|pulso|disco/.test(b.rh)) { o.rh = 'balada'; o.str = ''; } return o;
};
/* el cielo: mezcla cuatro atardeceres según luz y energía */
const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), hx = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
M.sky = (x, y) => { const u = (x + 1) / 2, v = (y + 1) / 2, bl = (dc, lc, de, le) => mixc(mixc(dc, lc, u), mixc(de, le, u), v); return { h: hx(bl([62, 88, 158], [126, 178, 176], [168, 70, 92], [250, 160, 128])), m: hx(bl([40, 50, 108], [84, 108, 148], [98, 40, 88], [176, 96, 132])), t: hx(bl([24, 24, 58], [40, 46, 88], [40, 22, 56], [68, 46, 98])) }; };
/* tiñe la progresión que ya tienes: cambia lo menos posible para acercarla a la emoción */
M.tint = (L, key, e) => {
  let cur = L.map(c => ({ ...c })); const done = new Set; let f0 = M.flow(cur, key).v;
  for (let n = 0; n < 2; n++) {
    const d0 = Math.abs(M.feel(cur, key).x - e.x); let best = null; if (d0 < .1) break;
    cur.forEach((c, i) => { if (done.has(i)) return; const opt = [...M.colors(c, key).filter(o => o.ok).map(o => ({ ...c, q: o.q })), ...M.oneNote(c).map(([r, q]) => ({ ...c, r: M.mod(r), q, b: null })), ...M.variations(c, key).map(v => ({ ...v.c, t: c.t }))];
      for (const o of opt) { if (!M.Q[o.q] || o.r === c.r && o.q === c.q) continue; const N = cur.map((x, j) => j === i ? o : x); if (N.some((x, j) => j && x.r === N[j - 1].r && M.triad(x) === M.triad(N[j - 1]))) continue; const d = Math.abs(M.feel(N, key).x - e.x), v = d0 - d + Math.max(-1, M.flow(N, key).v - f0) * .12 - (M.inKey(o, key) ? 0 : .3); if (d < d0 - .04 && (!best || v > best[0])) best = [v, i, o]; } });
    if (!best) break; cur[best[1]] = { ...best[2], t: cur[best[1]].t }; done.add(best[1]);
  }
  return { L: cur, n: done.size };
};
}
