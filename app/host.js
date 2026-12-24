/* Solo dentro del plugin: la app se ve igual, pero el sonido lo hace el motor del plugin, que va por la salida del DAW y a su tempo. */
if (window.__vst) window.HOST = (() => {
  const K = { piano: 0, guitarra: 1, guitarra2: 2, guitarra4: 3, guitarra3: 4, electrico: 5, bajo: 7, solo: 8 }, DR = { k: 9, s: 10, r: 11, h: 12, o: 13 }, PAR = { vol: 3, esp: 4, bri: 5, cue: 6, hum: 7 }, RH = A.RH, gt = k => /^guitarra/.test(k), R9 = x => Math.round(x * 960);
  let cur = null, id = Date.now() % 1e6 | 0, last = '', pos = -1, lvl = 0, host = 0, booted = false, seen = -1, timers = [], pi = -1, nid = 0;
  const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); }, enc = t => b64(new TextEncoder().encode(t));
  const swing = (b, s) => s && Math.abs(b % 1 - .5) < .01 ? b + .165 * s : b;
  /* la misma lógica de audio.js, pero escrita como lista de notas para todo el recorrido */
  function compile(Q, from) {
    const ev = [], pads = []; let prev = null, B = Q.blocks; const R = RH[Q.rh] || RH.sostenido, sw = Math.max(R.sw || 0, A.fx.sw / 100), g = gt(Q.snd) ? 15 : 4, sk = K[Q.snd] ?? 0;
    const put = (m, t, d, v, k, o = 0) => ev.push([R9(t), Math.max(20, R9(d)), Math.round(m), Math.max(1, Math.min(127, Math.round(v * 127))), k, o].join('.'));
    B.forEach((b, bi) => {
      const v = M.voice(b, prev), next = B[(bi + 1) % B.length], gv = gt(Q.snd) && M.guitar(b)[b.g || 0], top = gv ? M.guitarMidi(gv) : v.top; prev = v.top; pads.push((gv ? top : [v.bass, ...top]).join('.'));
      const hit = (L, t, d, ve, up) => (up ? [...L].reverse().slice(0, 4) : L).forEach((m, i) => put(m, t, d, ve * (i % 2 ? .93 : 1), sk, i * g));
      for (let o = 0; o < b.t; o += 4) {
        const T = x => b.at + swing(o + x, sw);
        for (const [x, w, d, ve] of R.p) if (o + x < b.t) { const du = Math.min(d, b.t - o - x) * .97; w === 'x' ? hit(top, T(x), .06, ve) : w === 'a' || w === 'u' ? hit(top, T(x), du, ve, w === 'u') : put(top[(gv && top.length > 4 ? w + 1 : w) % top.length], T(x), du, ve, sk); }
        if (Q.ba) for (const [x, w, d] of R.b) if (o + x < b.t) { let m = v.bass; const pc = M.pcs(b); if (w === 1 || w === 2) m = v.bass + M.mod((pc[w] ?? pc[0]) - v.bass); if (w === 3 || (R === RH.swing && o + x >= b.t - 1 && x > 0)) { const n = next.b ?? next.r; m = 36 + n + (n < 4 ? 12 : 0) - 1; } put(m, T(x), Math.min(d, b.t - o - x) * .97, .8, 7); }
        if (Q.dr) for (const [x, k, ve = 1] of R.d) if (o + x < b.t) put(60, T(x), .1, ve * .8, DR[k]);
      }
    });
    (Q.solo || []).forEach(n => put(n.m, swing(n.t, sw), n.d * .95, .9, Q.solosnd === 'piano' ? 0 : 8));
    const len = B.reduce((a, b) => a + b.t, 0), k = S.song.key, mask = M.SC[k.m].st.reduce((a, x) => a | 1 << M.mod(k.r + x), 0);
    return [Math.round(Q.bpm), R9(len), Q.loop ? 1 : 0, R9(from), sk, mask, pads.slice(0, 48).join(','), ev.join(',')].join('|');
  }
  const send = (Q, from = 0) => { if (!Q.blocks.length) return; const s = compile(Q, from); if (s !== last) { last = s; setState('seq', id + '|' + s); } };
  const idle = () => { if (cur || !booted) return; const s = S.song, l = S.dawall ? s.secs.flatMap(x => x.ch) : L(); if (l.length) send({ blocks: blocks(l), bpm: s.bpm, rh: s.rh, snd: s.snd, dr: s.dr, ba: s.ba, loop: true }); };
  const at0 = me => { let t = 0; const B = me.Q.blocks; for (let i = 0; i < me.from; i++) t += B[i]?.t || 0; return t; };
  const now = (L, cut = true) => { const e = L.map(([m, t, d, v, k, o = 0]) => [R9(t), R9(d), Math.round(m), Math.round(v * 127), k, Math.round(o)].join('.')), end = Math.max(...L.map(x => x[1] + x[2])); setState('now', [++nid, 110, R9(end), cut ? 0 : 1, 0, 0, 4095, '', e.join(',')].join('|')); };
  const quiet = () => setState('now', [++nid, 110, 960, 0, 0, 0, 4095, '', ''].join('|'));
  function halt(q) { timers.forEach(clearTimeout); timers = []; if (cur) { cur = null; setParameterValue(0, 0); } if (!q) { quiet(); A.onstop?.(); idle(); } }
  Object.assign(A, {
    init() { }, ready: () => 4, levels: () => [lvl, lvl], tap() { }, untap() { },
    set(k, v) { A.fx[k] = v; if (PAR[k] != null) setParameterValue(PAR[k], v); else last = ''; },
    play(get, { from = 0, on, end } = {}) { halt(true); const Q = get(); if (!Q.blocks.length) return; cur = { get, on, end, Q, from, i: -1, p: -1, t: Date.now() }; id++; last = ''; send(Q, at0(cur)); setParameterValue(0, 1); },
    stop(q) { if (cur || timers.length) halt(q); },
    chord(c, kind = 'piano', dur = 1.7, v) { const x = M.voice(c), g = gt(kind) && (v || M.guitar(c)[0]); now((g ? M.guitarMidi(g) : [x.bass, ...x.top]).map((m, i) => [m, .01, dur, .72, K[kind] ?? 0, i * (g ? 16 : 5)])); },
    seq(L, gap = .32, kind = 'piano', cb) { halt(true); now(L.flatMap((x, i) => x == null ? [] : (Array.isArray(x) ? x : [x]).map((m, j) => [m, .04 + i * gap, gap * 1.15, .75, K[kind] ?? 0, j * 12]))); L.forEach((x, i) => timers.push(setTimeout(() => cb?.(i), i * gap * 1000 + 70))); timers.push(setTimeout(() => { timers = []; A.onstop?.(); cb?.(-1); }, L.length * gap * 1000 + 320)); },
    one(m, kind = 'piano') { now([[m, 0, 1.1, .8, K[kind] ?? 0]], false); }
  });
  Object.defineProperty(A, 'on', { get: () => !!cur || timers.length > 0 });
  setInterval(() => { if (cur) { cur.Q = cur.get(); if (!cur.Q.blocks.length) return A.stop(); send(cur.Q, at0(cur)); } }, 140);
  const notesAt = (Q, i) => { let p = null, v; for (let j = 0; j <= i; j++) { v = M.voice(Q.blocks[j], p); p = v.top; } const b = Q.blocks[i], gv = gt(Q.snd) && M.guitar(b)[b.g || 0]; return [...(Q.ba || !gv ? [v.bass] : []), ...(gv ? M.guitarMidi(gv) : v.top)]; };
  function move(p) {
    pos = p; if (p < 0) { if (cur && cur.p >= 0 && !cur.Q.loop && Date.now() - cur.t > 400) { const e = cur.end; halt(); e?.(); } else if (!cur && pi >= 0) { pi = -1; A.onstop?.(); } return; }
    const Q = cur ? cur.Q : S.dawall ? { blocks: blocks(S.song.secs.flatMap(x => x.ch)) } : { blocks: blocks(L()) }, i = Q.blocks.findIndex(b => p >= b.at && p < b.at + b.t); if (i < 0) return; A.onpos?.(p);
    if (cur) { if (Q.solo) { const a = cur.p; Q.solo.forEach(n => { if (a < 0 ? n.t <= p && n.t > p - .3 : a <= p ? n.t > a && n.t <= p : n.t > a || n.t <= p) cur.on?.({ solo: n }); }); } cur.p = p; if (i !== cur.i) { cur.i = i; cur.on?.({ i, notes: notesAt(Q, i) }); } }
    else if (i !== pi && !S.dawall) { pi = i; onPad()({ i, notes: notesAt({ ...S.song, blocks: Q.blocks }, i) }); }
  }
  window.parameterChanged = (i, v) => { if (i === 8) move(v); else if (i === 9) lvl = Math.min(1, v / 1000); else if (i === 10) { host = v; document.body.classList.toggle('dawon', v > .5); } else { const k = Object.keys(PAR).find(k => PAR[k] === i); if (k && booted && Math.abs((A.fx[k] ?? 0) - v) > .6) { const s = A.set; A.set = (k, v) => { A.fx[k] = v; }; setKn(k, v); A.set = s; } } };
  let st; const save = () => { if (!booted) return; clearTimeout(st); st = setTimeout(() => setState('ui', enc(JSON.stringify(S))), 350); };
  const load = b => { try { start(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b), c => c.charCodeAt(0))))); } catch { toast('No se pudo leer lo guardado en el proyecto'); } };
  window.stateChanged = (k, v) => { if (k === 'ui' && booted && v) load(v); };
  window.desk = { drag: (n, d) => postMessage('host drag ' + enc(n) + ' ' + b64(d)) };
  addEventListener('click', e => { const a = e.target.closest?.('a[href^="https://"]'); if (a) { e.preventDefault(); postMessage('host open ' + a.href); } });
  addEventListener('contextmenu', e => { if (!e.defaultPrevented) e.preventDefault(); });
  return {
    boot(ui, par) { if (ui) load(ui); S.fx = { ...S.fx }; for (const k in PAR) { S.fx[k] = par[PAR[k]]; A.fx[k] = par[PAR[k]]; } A.fx.sw = S.fx.sw || 0; booted = true; draw(); save(); idle(); postMessage('host nota acordes en pantalla ' + $$('.pads .pad:not(.add)').length + ', letra ' + document.fonts.check('20px Familjen') + ', notas al motor ' + (last.split('|').pop().split(',').length)); },
    save() { save(); setTimeout(idle, 30); }, midi(n, d) { postMessage('host save ' + enc(n) + ' ' + b64(d)); }, open: u => postMessage('host open ' + u), dragged() { }, saved(ok) { toast(ok ? 'Guardado en Documentos, carpeta Acordario. Arrástralo a tu DAW' : 'No se pudo guardar el archivo'); },
    bar: () => `<label class="dawsel"><span>Al dar play en el DAW suena</span><select data-c="dawall" aria-label="Qué suena al dar play en el DAW">${opts({ 0: 'Esta parte', 1: 'La canción' }, S.dawall ? 1 : 0)}</select></label>`, get booted() { return booted; }, get daw() { return host > .5 && pos >= 0; }, compile
  };
})();
