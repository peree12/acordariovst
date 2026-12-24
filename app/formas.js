/* Muchas maneras de tocar cada acorde, calculadas y agrupadas. */
{
const T = M.TUN, mod = M.mod, memo = {}, lo = fr => Math.min(...fr.filter(f => f > 0), 99), hi = fr => Math.max(...fr);
const EASY = { 0: 'C', 2: 'D', 4: 'E', 7: 'G', 9: 'A' };
M.GW = { todas: 'Todas', facil: 'Fáciles', aire: 'Al aire', cejilla: 'Cejilla', alto: 'Más arriba', chica: '3 cuerdas', jazz: 'Jazz', bajo: 'Otro bajo', capo: 'Con capo' };
M.GWT = { facil: 'Pocos dedos y cerca del inicio del mástil.', aire: 'Cuerdas sueltas que siguen sonando. Muy jangle, shoegaze e indie folk.', cejilla: 'Un dedo cruza varias cuerdas. La forma se mueve a cualquier tono.', alto: 'El mismo acorde más agudo: sirve para una segunda guitarra.', chica: 'Solo las cuerdas agudas. Rasgueo corto, funk y arreglos de indie.', jazz: 'Pocas notas, las que dan el color. Deja espacio al bajo.', bajo: 'La nota más grave no es la tónica. Une mejor un acorde con otro.', capo: 'Pones el capo y tocas una forma fácil.' };
M.gways = c => {
  const id = [c.r, c.q, c.b ?? ''].join('|'); if (memo[id]) return memo[id];
  const all = [...new Set(M.pcs(c))], bass = c.b ?? c.r, iv = M.Q[c.q].i.map(x => x[1]), five = mod(c.r + 7), req = all.length > 3 ? all.filter(p => p !== five) : all, ok = new Set(all), out = [], seen = new Set();
  const push = (g, fr, x = {}) => { const k = fr.join() + (x.capo || ''); if (seen.has(k)) return false; const F = M.fingers(fr); if (F.n > 4) return false; const mx = hi(fr), mn = lo(fr); if (mx - (mn === 99 ? mx : mn) > 3) return false; seen.add(k); out.push({ fr, ...F, base: mx <= 4 ? 1 : mn, g, ...x }); return true; };
  /* las recomendadas de siempre van primero */
  M.guitar(c).forEach((v, i) => { seen.add(v.fr.join()); const o = v.fr.includes(0), m = lo(v.fr); out.push({ ...v, g: v.barre ? 'cejilla' : m > 4 && m < 99 ? 'alto' : v.n <= 3 && hi(v.fr) <= 4 ? 'facil' : o ? 'aire' : 'facil', top: !i }); });
  /* busca por grupos de cuerdas */
  const find = (strs, need, bassPc, open, from, to, max, g, score, cnt) => {
    const R = []; for (let p = from; p <= to; p++) { const opt = strs.map(s => { const o = []; if (open && ok.has(mod(T[s]))) o.push(0); for (let f = p; f < p + 4; f++) if (ok.has(mod(T[s] + f))) o.push(f); return o; });
      const go = (i, a) => { if (i === strs.length) { const fr = Array(6).fill(-1); strs.forEach((s, j) => fr[s] = a[j]); const pc = strs.map((s, j) => mod(T[s] + a[j])); if (bassPc != null && ![].concat(bassPc).includes(pc[0])) return; if (!need.every(n => pc.includes(n))) return; const fs = a.filter(f => f > 0); if (!fs.length || Math.min(...fs) !== p) return; const F = M.fingers(fr); if (F.n > 4) return; R.push([score(fr, F, pc), fr]); return; } for (const f of opt[i]) go(i + 1, [...a, f]); }; go(0, []); }
    R.sort((a, b) => a[0] - b[0]); let n = 0; const ps = []; for (const [, fr] of R) { if (n >= cnt) break; const m = lo(fr); if (ps.some(x => Math.abs(x - m) < max)) continue; if (push(g, fr)) { n++; ps.push(m); } } };
  const ez = (fr, F) => F.n * 1.2 + (hi(fr) - lo(fr)) * 1.4 + (F.barre ? 1 : 0);
  const ring = [[0, 1, 2, 3, 4, 5], [1, 2, 3, 4, 5], [2, 3, 4, 5]];
  if (c.q !== '5') {
    for (const s of ring) find(s, req, bass, true, 1, 3, 1, 'aire', (fr, F) => ez(fr, F) + (fr.includes(0) ? 0 : 50), 1);
    /* cuerdas agudas sueltas con los dedos arriba: jangle */
    if (ok.has(4) || ok.has(11)) for (const s of ring) find(s, all.length > 3 ? req : all, bass, true, 4, 10, 2, 'aire', (fr, F) => ez(fr, F) + (fr[5] === 0 || fr[4] === 0 ? 0 : 50) + (fr.filter(f => f === 0).length > 3 ? 9 : 0), 1);
    find([3, 4, 5], all.length > 3 ? all.filter(p => p !== five && p !== c.r).slice(0, 3) : all, null, false, 1, 12, 3, 'chica', ez, 4);
    find([2, 3, 4], all.length > 3 ? all.filter(p => p !== five && p !== c.r).slice(0, 3) : all, null, false, 2, 12, 4, 'chica', ez, 2);
    for (const s of ring.slice(1)) find(s, req, bass, false, 5, 12, 3, 'alto', (fr, F) => ez(fr, F) + (F.barre ? 3 : 0), 2);
    if (all.length > 3) { const g37 = [iv.find(x => [3, 4, 5, 2].includes(x)), iv.find(x => [10, 11, 9].includes(mod(x)))].filter(x => x != null).map(x => mod(c.r + x)); if (g37.length === 2) { find([0, 2, 3], [c.r, ...g37], c.r, false, 1, 12, 4, 'jazz', ez, 1); find([1, 2, 3], [c.r, ...g37], c.r, false, 1, 12, 4, 'jazz', ez, 1); }
      find([1, 2, 3, 4], req, c.r, false, 1, 12, 3, 'jazz', ez, 2); find([2, 3, 4, 5], req, null, false, 1, 12, 3, 'jazz', ez, 2); }
    const ob = all.filter(p => p !== bass && [3, 4, 7, 6].includes(mod(p - c.r))); for (const b of ob) { find([0, 2, 3, 4], req, b, true, 1, 9, 3, 'bajo', ez, 1); find([1, 2, 3, 4], req, b, true, 1, 9, 3, 'bajo', ez, 1); }
  } else for (const s of [[0, 1], [1, 2], [0, 1, 2], [1, 2, 3], [2, 3, 4]]) find(s, all, c.r, false, 1, 12, 5, s.length > 2 ? 'alto' : 'facil', ez, 1);
  /* capo */
  if (c.b == null) for (const r of [0, 9, 7, 4, 2]) { const cap = mod(c.r - r); if (!cap || cap > 7) continue; const s = M.guitar(M.C(r, c.q))[0]; if (!s || s.barre || !s.fr.includes(0) || hi(s.fr) > 4) continue; push('capo', s.fr, { capo: cap, of: M.C(r, c.q) }); }
  const ord = Object.keys(M.GW); const first = out.shift(); out.sort((a, b) => ord.indexOf(a.g) - ord.indexOf(b.g) || lo(a.fr) - lo(b.fr)); return memo[id] = [first, ...out].filter(Boolean);
};
M.gwMidi = v => v.fr.map((f, s) => f < 0 ? null : T[s] + f + (v.capo || 0)).filter(x => x != null);

/* ---- piano ---- */
const base = M.pianoShape, ORD = ['Básica', 'Primera inversión', 'Segunda inversión', 'Tercera inversión', 'Cuarta inversión'];
const FN = n => n === 1 ? [1] : n === 2 ? [1, 5] : n === 3 ? [1, 3, 5] : n === 4 ? [1, 2, 3, 5] : [1, 2, 3, 4, 5];
const FL = n => n === 1 ? [5] : n === 2 ? [5, 1] : [5, 2, 1];
const pm = {};
M.pways = c => {
  const id = [c.r, c.q, c.b ?? ''].join('|'); if (pm[id]) return pm[id];
  const names = M.chordNotes(c), iv = M.Q[c.q].i.map(x => x[1]), N = iv.map((s, i) => ({ s, n: names[i] })), R = N[0], third = N.find(x => [2, 3, 4, 5].includes(x.s)), fifth = N.find(x => [6, 7, 8].includes(x.s)), sev = N.find(x => [9, 10, 11].includes(x.s)), top = N.filter(x => x.s > 12), out = [];
  const near = (x, l, h) => { let m = 60 + mod(c.r + x.s); while (m > h) m -= 12; while (m < l) m += 12; return { m, n: x.n }; }, hand = (a, F) => a.sort((x, y) => x.m - y.m).map((x, i) => ({ ...x, f: F(a.length)[i] }));
  const add = (n, d, L, Rt) => { const l = hand(L, FL), r = hand(Rt, FN); if (r.length > 1 && r.at(-1).m - r[0].m > 14 || new Set(r.map(x => x.m)).size < r.length) return; out.push({ n, d, left: l, right: r }); };
  const b0 = base(c, 0); for (let i = 0; i < b0.invs; i++) { const p = i ? base(c, i) : b0; out.push({ n: ORD[i], d: i ? 'Las mismas notas, otra queda abajo. Úsala para mover menos la mano.' : 'La forma para partir y reconocerlo.', left: p.left, right: p.right }); }
  const bass = near(R, 40, 51), b5 = fifth && { m: bass.m + fifth.s, n: fifth.n };
  if (third) {
    const core = top.length ? [third, sev || fifth, top[0]].filter(Boolean) : sev ? [third, fifth, sev].filter(Boolean) : [R, third, fifth].filter(Boolean), up = [third, ...(sev ? [sev] : []), ...top].slice(0, 3), a = up.map(x => near(x, 62, 77));
    if (b5) add('Abierta, para balada', 'Izquierda firme abajo, derecha con el color. Suena grande sin apretar.', [bass, b5], a.length > 1 ? a : [...a, near(R, 67, 78)]);
    if (sev && fifth && !top.length) { const cl = [R, third, fifth, sev].map(x => ({ m: 60 + c.r + x.s, n: x.n })).sort((x, y) => x.m - y.m), d2 = cl[2], rt = [cl[0], cl[1], cl[3]]; const sh = c.r > 5 ? 12 : 0; add('Drop 2', 'Una nota del medio baja a la izquierda. El sonido clásico de jazz y lo-fi.', [{ ...d2, m: d2.m - 12 - sh }], rt.map(x => ({ ...x, m: x.m - sh }))); }
    if (sev) { add('Mínima', 'Tónica abajo, tercera y séptima arriba. Tres notas y se entiende todo.', [bass], [near(third, 58, 69), near(sev, 58, 69)]); const nr = [third, fifth, sev, ...top].filter(Boolean).slice(0, 5); if (nr.length > 2) add('Sin la tónica', 'La derecha deja la tónica a la izquierda o al bajista. Neo soul, city pop y jazz.', [bass], nr.map(x => near(x, 57, 68))); }
    add('Con octavas', 'La izquierda toca la tónica dos veces. Para coros que tienen que levantar.', [{ ...bass, m: bass.m - 12 }, bass], core.map(x => near(x, 60, 71)));
    add('Aguda y brillante', 'Arriba en el teclado, muy suave. Dream pop y ambient.', [near(R, 52, 63)], core.map(x => near(x, 74, 85)));
  } else if (b5) add('Con octavas', 'La izquierda toca la tónica dos veces.', [{ ...bass, m: bass.m - 12 }, bass], [near(R, 60, 71), near(fifth, 60, 71)]);
  const seen = new Set(); return pm[id] = out.filter(x => { const k = [...x.left, ...x.right].map(y => y.m).join(); if (seen.has(k)) return false; seen.add(k); return true; });
};
M.pianoShape = (c, inv = 0) => typeof inv === 'string' ? { ...(M.pways(c)[+inv.slice(1)] || M.pways(c)[0]), invs: 1 } : base(c, inv);
}
