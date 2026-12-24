/* Sonido. Piano, guitarras y bajo son grabaciones reales (carpeta samples, créditos en Ayuda). Piano eléctrico y batería se generan aquí. */
window.A = (() => {
  const fx = { vol: 70, esp: 30, bri: 100, cue: 50, hum: 20, sw: 0 }; let an, body, tone, rg, wet; let ctx, out, rev, bus, drive, delay, amp, shoe; const buf = {};
  const SM = {"piano": {"sec": 4.6, "mid": [36, 39, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 81, 84]}, "acustica": {"sec": 3.6, "mid": [40, 43, 46, 49, 52, 55, 58, 61, 64, 67, 70, 74]}, "electrica": {"sec": 3.2, "mid": [40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78]}, "bajo": {"sec": 2.4, "mid": [28.07, 31, 34, 37, 40, 43, 46, 49]}}, FILE = { piano: 'piano', guitarra: 'acustica', guitarra2: 'electrica', guitarra3: 'electrica', guitarra4: 'electrica', bajo: 'bajo' }, raw = {}, bank = {};
  if (!window.__vst) for (const k in SM) raw[k] = fetch('samples/' + k + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).catch(() => null);
  function decode() { for (const k in SM) raw[k].then(b => b && ctx.decodeAudioData(b.slice(0))).then(a => { if (!a) return; const n = SM[k].mid.length, seg = SM[k].sec * a.sampleRate, d = a.getChannelData(0); bank[k] = SM[k].mid.map((m, i) => { let s = Math.floor(i * seg), e = Math.min(d.length, s + Math.floor(seg)); const lim = s + a.sampleRate * .08; while (s < lim && Math.abs(d[s]) < .012) s++; const o = ctx.createBuffer(1, Math.max(1, e - s - 1300), a.sampleRate); o.copyToChannel(d.subarray(s, e - 1300), 0); return { m, b: o }; }); }).catch(() => { }); }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function init() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume(); return ctx; }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; const sp = ctx.createChannelSplitter(2); comp.connect(ctx.destination); comp.connect(sp); an = [0, 1].map(i => { const a = ctx.createAnalyser(); a.fftSize = 512; sp.connect(a, i); return a; });
    body = ctx.createBiquadFilter(); body.type = 'lowshelf'; body.frequency.value = 190; tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.Q.value = .4; tone.connect(body).connect(comp);
    out = ctx.createGain(); out.connect(tone);
    const n = ctx.sampleRate * 1.8 | 0, ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { let lpz = 0; const d = ir.getChannelData(c); for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; lpz += (w - lpz) * (.75 - .62 * i / n); d[i] = lpz * (1 - i / n) ** 2.8 * (i < 500 ? i / 500 : 1); } }
    rev = ctx.createConvolver(); rev.buffer = ir; rg = ctx.createGain(); rev.connect(rg).connect(out);
    drive = ctx.createWaveShaper(); const k = new Float32Array(1024); for (let i = 0; i < 1024; i++) k[i] = Math.tanh((i / 512 - 1) * 5) * .5; drive.curve = k; drive.oversample = '2x';
    const lp = ctx.createBiquadFilter(); lp.frequency.value = 3400; drive.connect(lp); lp.connect(out); lp.connect(rev);
    delay = ctx.createDelay(1); delay.delayTime.value = .32; const fb = ctx.createGain(); fb.gain.value = .28; lp.connect(delay); delay.connect(fb).connect(delay); const dg = ctx.createGain(); dg.gain.value = .25; delay.connect(dg).connect(out);
    /* amplificador con distorsión, y cadena shoegaze: fuzz, vibrato y reverb larga */
    const sat = (k, g) => { const w = ctx.createWaveShaper(), c = new Float32Array(2048); for (let i = 0; i < 2048; i++) { const x = i / 1024 - 1; c[i] = Math.tanh(x * k) * g; } w.curve = c; w.oversample = '4x'; return w; }, fl = (t, f, q = .7) => { const b = ctx.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; return b; }, gn = v => { const g = ctx.createGain(); g.gain.value = v; return g; };
    amp = gn(1.5); const a1 = fl('highpass', 110), a2 = sat(9, .5), a3 = fl('lowpass', 3900, .9), a4 = gn(.42); amp.connect(a1).connect(a2).connect(a3).connect(a4); a4.connect(out); const a5 = gn(.35); a4.connect(a5).connect(rev);
    shoe = gn(1.3); const s1 = fl('highpass', 130), s2 = sat(7, .5), s3 = fl('lowpass', 4300), mix = gn(1); shoe.connect(s1).connect(s2).connect(s3);
    [[.013, .34, .0035, -.7], [.021, .47, .0045, .7]].forEach(([d, hz, dp, pan]) => { const x = ctx.createDelay(.1); x.delayTime.value = d; const o = ctx.createOscillator(); o.frequency.value = hz; const og = gn(dp); o.connect(og).connect(x.delayTime); o.start(); const p = ctx.createStereoPanner ? ctx.createStereoPanner() : gn(1); if (p.pan) p.pan.value = pan; s3.connect(x).connect(p).connect(mix); });
    const L2 = ctx.sampleRate * 4.5 | 0, i2 = ctx.createBuffer(2, L2, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = i2.getChannelData(c); let z = 0; for (let i = 0; i < L2; i++) { z += (Math.random() * 2 - 1 - z) * (.6 - .5 * i / L2); d[i] = z * (1 - i / L2) ** 2.2 * Math.min(1, i / 2500); } } const r2 = ctx.createConvolver(); r2.buffer = i2; { const q = gn(.24); mix.connect(q); q.connect(out); } wet = gn(.5); mix.connect(r2); r2.connect(wet).connect(out);
    Object.keys(fx).forEach(k => set(k, fx[k])); bus = newBus(); ctx.resume(); decode(); return ctx;
  }
  /* perillas */
  function set(k, v) {
    fx[k] = v; if (!ctx) return; const go = (p, x) => p.setTargetAtTime(x, ctx.currentTime, .025);
    if (k === 'vol') go(out.gain, .8 * (v / 70) ** 1.6); if (k === 'esp') { go(rg.gain, .3 * (v / 30) ** 1.2); go(wet.gain, .5 * (.35 + .65 * v / 30)); } if (k === 'bri') go(tone.frequency, 420 * 2 ** (v / 100 * 5.55)); if (k === 'cue') go(body.gain, (v - 50) / 50 * 10);
  }
  const lvl = new Float32Array(512), levels = () => an ? an.map(a => { a.getFloatTimeDomainData(lvl); let m = 0; for (const x of lvl) m = Math.max(m, Math.abs(x)); return m; }) : [0, 0];
  const newBus = () => { const g = ctx.createGain(); g.connect(out); g.connect(rev); g.d = ctx.createGain(); g.d.connect(amp); g.s = ctx.createGain(); g.s.connect(shoe); return g; };
  function render(kind, m) {
    const sr = ctx.sampleRate, f = hz(m), len = (kind === 'bajo' ? 1.6 : 2.8) * sr | 0, b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0);
    if (kind === 'guitarra' || kind === 'bajo') {
      const N = Math.max(2, Math.round(sr / f)), r = new Float32Array(N); let p = 0;
      for (let i = 0; i < N; i++) { p += ((Math.random() * 2 - 1) - p) * (kind === 'bajo' ? .22 : .55); r[i] = p; }
      const pk = N * .18 | 0, r2 = r.map((x, i) => x - r[(i + pk) % N] * .8), dec = kind === 'bajo' ? .994 : m > 64 ? .9985 : .997; let j = 0;
      for (let i = 0; i < len; i++) { const n = (j + 1) % N; d[i] = r2[j]; r2[j] = (r2[j] * .5 + r2[n] * .5) * dec; j = n; }
      b.tune = f / (sr / (N + .5));
    } else {
      const ep = kind === 'electrico', H = ep ? [[1, 1, 1.1], [2, .18, 2], [4, .09, 5], [14, .05, 14]] : Array.from({ length: Math.min(14, 9000 / f | 0) }, (_, i) => [(i + 1) * Math.sqrt(1 + .0004 * (i + 1) ** 2), 1 / (i + 1) ** (1.15 + (m - 40) / 90), .9 + i * .42 + (m - 48) / 30]);
      for (const [h, a, dc] of H) { const w = 2 * Math.PI * f * h / sr, c = 2 * Math.cos(w); let y1 = 0, y2 = -Math.sin(w), e = a; const k = Math.exp(-dc / sr); for (let i = 0; i < len; i++) { const y = c * y1 - y2; y2 = y1; y1 = y; d[i] += y * e; e *= k; } }
      if (!ep) for (let i = 0; i < 400; i++) d[i] += (Math.random() - .5) * .1 * (1 - i / 400);
    }
    let mx = 0; for (let i = 0; i < len; i++) mx = Math.max(mx, Math.abs(d[i])); const at = kind === 'electrico' ? 200 : 60;
    for (let i = 0; i < len; i++) d[i] *= .9 / mx * Math.min(1, i / at) * Math.min(1, (len - i) / 3000);
    return b;
  }
  const gt = k => /^guitarra/.test(k);
  function note(m, t, dur, vel = .7, kind = 'piano', dest) {
    const lead = kind === 'solo'; if (lead) kind = 'guitarra2';
    const S = bank[FILE[kind]], g = ctx.createGain(), s = ctx.createBufferSource(); let gain;
    if (S) { const x = S.reduce((a, b) => Math.abs(b.m - m) < Math.abs(a.m - m) ? b : a); s.buffer = x.b; s.playbackRate.value = 2 ** ((m - x.m + (Math.random() - .5) * .05) / 12); gain = { piano: .62, guitarra: .66, guitarra2: .6, guitarra3: .5, guitarra4: .5, bajo: .8 }[kind]; }
    else { const k = gt(kind) ? 'guitarra' : kind, base = Math.round(m / 3) * 3, b = buf[k + base] ||= render(k, base); s.buffer = b; s.playbackRate.value = 2 ** ((m - base) / 12) * (b.tune || 1); gain = { piano: .34, electrico: .34, guitarra: .36, bajo: .6 }[k]; }
    const v = gain * vel ** 1.3, rel = kind === 'piano' ? .13 : gt(kind) ? .09 : .07; g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + dur); g.gain.setTargetAtTime(0, t + dur, lead ? .05 : rel);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .3; f.frequency.value = kind === 'bajo' ? 2200 : 1800 + 12000 * vel * vel; const p = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain(); if (p.pan) p.pan.value = kind === 'bajo' ? 0 : Math.max(-.45, Math.min(.45, (m - 62) / 48)) * (gt(kind) ? .6 : 1);
    s.connect(f).connect(p).connect(g); if (lead) { const x = ctx.createGain(); x.gain.value = 1.1; g.connect(x).connect(drive); const y = ctx.createGain(); y.gain.value = .45; g.connect(y).connect(dest || bus); } else { const B = dest || bus; g.connect(kind === 'guitarra3' ? B.s : kind === 'guitarra4' ? B.d : B); }
    s.start(t); s.stop(t + dur + .9);
  }
  let nb; const noise = () => { if (!nb) { nb = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const s = ctx.createBufferSource(); s.buffer = nb; return s; };
  function drum(k, t, v = 1) {
    const g = ctx.createGain(); g.connect(bus);
    if (k === 'k') { const o = ctx.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(44, t + .11); g.gain.setValueAtTime(.75 * v, t); g.gain.exponentialRampToValueAtTime(.001, t + .3); o.connect(g); o.start(t); o.stop(t + .32); return; }
    const s = noise(), f = ctx.createBiquadFilter(), L = { s: [.16, 1700, .3], r: [.05, 1900, .22], h: [.045, 7500, .13], o: [.22, 6800, .1] }[k];
    f.type = k === 'h' || k === 'o' ? 'highpass' : 'bandpass'; f.frequency.value = L[1]; f.Q.value = .7; g.gain.setValueAtTime(L[2] * v, t); g.gain.exponentialRampToValueAtTime(.001, t + L[0]); s.connect(f).connect(g); s.start(t); s.stop(t + L[0] + .02);
  }
  /* patrones de 4 tiempos: [tiempo, qué, duración, fuerza]  qué: a todo, u rasgueo hacia arriba, 0-3 una nota */
  const E8 = [0, .5, 1, 1.5, 2, 2.5, 3, 3.5], RH = {
    sostenido: { n: 'Largo', p: [[0, 'a', 4, .7]], b: [[0, 0, 3.8]], d: [[0, 'k'], [2, 's'], [1, 'h'], [3, 'h'], [0, 'h'], [2, 'h']] },
    pulso: { n: 'Pulso', p: [0, 1, 2, 3].flatMap(i => [[i, 'a', .42, .72], [i + .5, 'a', .4, .45]]), b: [0, .5, 1, 1.5, 2, 2.5, 3, 3.5].map(i => [i, 0, .45]), d: [[0, 'k'], [2, 'k'], [2.5, 'k', .7], [1, 's'], [3, 's'], ...[0, .5, 1, 1.5, 2, 2.5, 3, 3.5].map(i => [i, 'h'])] },
    arpegio: { n: 'Arpegio', p: [0, 1, 2, 3, 2, 1, 2, 3].map((n, i) => [i / 2, n, 1.2, i % 4 ? .5 : .7]), b: [[0, 0, 1.9], [2, 0, 1.9]], d: [[0, 'k'], [1, 'r'], [3, 'r'], [2.5, 'k', .7], ...[0, 1, 2, 3].map(i => [i, 'h'])] },
    rasgueo: { n: 'Rasgueo', p: [[0, 'a', .95, .78], [1, 'a', .5, .6], [1.5, 'u', .9, .5], [2.5, 'u', .5, .55], [3, 'a', .5, .66], [3.5, 'u', .5, .5]], b: [[0, 0, 1.4], [1.5, 0, .9], [2.5, 0, .5], [3, 0, .9]], d: [[0, 'k'], [1.5, 'k', .7], [2.5, 'k'], [1, 's'], [3, 's'], ...[0, .5, 1, 1.5, 2, 2.5, 3].map(i => [i, 'h']), [3.5, 'o']] },
    swing: { n: 'Swing', sw: 1, p: [[0, 'a', .9, .6], [1.5, 'a', .45, .55], [3.5, 'a', .4, .4]], b: [[0, 0, .9], [1, 1, .9], [2, 2, .9], [3, 3, .9]], d: [[0, 'o', .8], [1, 'o'], [1.5, 'o', .6], [2, 'o', .8], [3, 'o'], [3.5, 'o', .6], [1, 'h', 1.4], [3, 'h', 1.4], [0, 'k', .3]] },
    bossa: { n: 'Bossa', p: [[0, 'a', .7, .6], [1, 'a', .4, .5], [1.5, 'a', .9, .55], [3, 'a', .4, .5], [3.5, 'a', .4, .45]], b: [[0, 0, 1.4], [1.5, 2, .5], [2, 2, 1.4], [3.5, 0, .5]], d: [[0, 'k', .6], [1.5, 'k', .4], [2, 'k', .6], [3.5, 'k', .4], [0, 'r'], [1.5, 'r'], [3, 'r'], ...[0, .5, 1, 1.5, 2, 2.5, 3, 3.5].map(i => [i, 'h', .6])] },
    jangle: { n: 'Jangle', p: [[0, 0, 1.4, .8], [.5, 2, 1.1, .6], [1, 3, 1.1, .66], [1.5, 1, 1.1, .56], [2, 'a', .9, .55], [2.5, 3, 1, .62], [3, 2, .9, .58], [3.5, 1, .6, .56]], b: E8.map(i => [i, i === 3.5 ? 2 : 0, .45]), d: [[0, 'k'], [1.5, 'k', .7], [2, 'k', .9], [1, 's'], [3, 's'], ...E8.map(i => [i, 'h', .9])] },
    balada: { n: 'Balada', p: [[0, 'a', 1.9, .66], [1.5, 'u', .5, .4], [2, 'a', 1.4, .58], [3.5, 'u', .45, .42]], b: [[0, 0, 1.4], [1.5, 0, .4], [2, 2, 1.8]], d: [[0, 'k'], [2.5, 'k', .7], [1, 'r', .8], [3, 'r', .8], ...E8.map(i => [i, 'h', .6])] },
    movido: { n: 'Indie movido', p: [[0, 'a', .45, .84], [.5, 'a', .22, .46], [.75, 'u', .22, .66], [1, 'a', .45, .8], [1.5, 'a', .22, .46], [1.75, 'u', .22, .66], [2, 'a', .45, .82], [2.5, 'a', .22, .46], [2.75, 'u', .22, .66], [3, 'x', .2, .5], [3.5, 'a', .22, .46], [3.75, 'u', .22, .68]], b: [[0, 0, .45], [.5, 0, .45], [1, 0, .45], [1.5, 2, .45], [2, 0, .45], [2.5, 0, .45], [3, 1, .45], [3.5, 2, .45]], d: [[0, 'k'], [.75, 'k', .6], [2, 'k'], [2.5, 'k', .85], [1, 's'], [3, 's'], ...E8.map(i => [i, i === 3.5 ? 'o' : 'h', i % 1 ? .7 : 1])] },
    baile: { n: 'Indie para bailar', p: [[0, 'a', .45, .8], [.5, 'a', .2, .46], [.75, 'u', .22, .68], [1, 'x', .2, .5], [1.5, 'a', .2, .46], [1.75, 'u', .22, .68], [2, 'a', .45, .8], [2.5, 'a', .2, .46], [2.75, 'u', .22, .68], [3, 'x', .2, .5], [3.5, 'u', .22, .5], [3.75, 'u', .22, .66]], b: [[0, 0, .4], [.75, 0, .22], [1.5, 2, .4], [2, 0, .4], [2.75, 0, .22], [3.5, 2, .4]], d: [[0, 'k'], [1, 'k'], [2, 'k'], [3, 'k'], [1, 's'], [3, 's'], ...[.5, 1.5, 2.5, 3.5].map(i => [i, 'o', .8]), ...[0, 1, 2, 3].map(i => [i, 'h', .7])] },
    surf: { n: 'Surf', p: [[0, 'a', .45, .82], [.5, 'u', .4, .62], [1, 'x', .2, .5], [1.5, 'u', .22, .7], [1.75, 'u', .2, .46], [2, 'a', .45, .8], [2.5, 'u', .4, .62], [3, 'x', .2, .5], [3.5, 'u', .22, .7], [3.75, 'u', .2, .46]], b: [[0, 0, .9], [1, 2, .45], [1.5, 1, .45], [2, 0, .9], [3, 2, .45], [3.5, 1, .45]], d: [[0, 'k'], [1.5, 'k', .7], [2, 'k'], [1, 's'], [2.5, 's', .7], [3, 's'], ...E8.map(i => [i, 'h', .9])] },
    medio: { n: 'Medio tiempo', p: [[0, 'a', .9, .84], [1, 'x', .2, .5], [1.5, 'a', .22, .46], [1.75, 'u', .45, .7], [2.25, 'u', .22, .66], [2.5, 'a', .22, .46], [2.75, 'u', .22, .66], [3, 'x', .2, .5], [3.5, 'a', .22, .46], [3.75, 'u', .22, .66]], b: [[0, 0, 1.4], [1.75, 0, .4], [2.25, 2, .6], [3.5, 1, .4]], d: [[0, 'k'], [1.75, 'k', .7], [2.25, 'k', .8], [2, 's', 1.1], [3.75, 'r', .6], ...E8.map(i => [i, 'h', .8])] },
    propio: { n: 'Mi rasgueo', p: [], b: [], d: [] },
    muro: { n: 'Muro de guitarras', p: [[0, 'a', 1.1, .85], [1, 'a', .6, .7], [1.5, 'u', .6, .65], [2, 'a', 1.1, .8], [3, 'a', .6, .7], [3.5, 'u', .55, .65]], b: E8.map(i => [i, 0, .48]), d: [[0, 'k'], [1.5, 'k', .8], [2, 'k'], [1, 's', 1.2], [3, 's', 1.2], ...[0, 1, 2, 3].map(i => [i, 'o'])] },
    punk: { n: 'Corcheas rápidas', p: E8.map(i => [i, 'a', .47, i % 1 ? .66 : .82]), b: E8.map(i => [i, 0, .47]), d: [[0, 'k'], [1.5, 'k'], [2, 'k'], [1, 's'], [3, 's'], ...E8.map(i => [i, 'h'])] },
    house: { n: 'House', p: [[0, 'a', .4, .7], [.75, 'a', .4, .6], [1.5, 'a', .6, .65], [2.5, 'a', .4, .6], [3.25, 'a', .5, .62]], b: [.5, 1.5, 2.5, 3.5].map(i => [i, 0, .4]), d: [[0, 'k'], [1, 'k'], [2, 'k'], [3, 'k'], [1, 's', .7], [3, 's', .7], ...[.5, 1.5, 2.5, 3.5].map(i => [i, 'o', .7])] },
    disco: { n: 'Disco y funk', p: [[0, 'a', .22, .7], [.5, 'a', .2, .45], [.75, 'u', .2, .5], [1.5, 'a', .22, .65], [2, 'a', .2, .55], [2.75, 'u', .2, .5], [3.5, 'a', .3, .62]], b: [[0, 0, .4], [.5, 0, .2], [1, 0, .4], [1.75, 2, .22], [2.5, 0, .4], [3, 0, .4], [3.5, 2, .4]], d: [[0, 'k'], [1, 'k'], [2, 'k'], [3, 'k'], [1, 's'], [3, 's'], ...E8.map(i => [i, i % 1 ? 'o' : 'h', .6])] },
    trap: { n: 'Trap', p: [[0, 'a', 3.8, .7]], b: [[0, 0, 1.4], [1.75, 0, .5], [2.5, 0, 1.3]], d: [[0, 'k'], [1.75, 'k', .8], [2.5, 'k'], [2, 's', 1.1], ...[0, .5, 1, 1.5, 1.75, 2, 2.5, 3, 3.25, 3.5, 3.625, 3.75].map(i => [i, 'h', .8])] },
    dembow: { n: 'Dembow', p: [[0, 'a', .7, .7], [.75, 'a', .6, .55], [1.5, 'a', .4, .6], [2, 'a', .7, .65], [2.75, 'a', .6, .55], [3.5, 'a', .4, .6]], b: [[0, 0, .7], [1.5, 0, .4], [2, 0, .7], [3.5, 2, .4]], d: [[0, 'k'], [1, 'k'], [2, 'k'], [3, 'k'], ...[.75, 1.5, 2.75, 3.5].map(i => [i, 's', .8])] },
    dnb: { n: 'Drum and bass', p: [[0, 'a', 3.8, .62]], b: [[0, 0, 1.4], [2.5, 0, 1.2]], d: [[0, 'k'], [2.5, 'k'], [1, 's'], [3, 's'], ...E8.map(i => [i, 'h', .9]), [1.75, 'r', .7], [2.25, 'r', .7]] },
    reggae: { n: 'Contratiempo', p: [[.5, 'a', .22, .7], [1.5, 'a', .22, .7], [2.5, 'a', .22, .7], [3.5, 'a', .22, .7]], b: [[0, 0, .9], [1.5, 2, .4], [2, 0, .9], [3.5, 1, .4]], d: [[2, 'k'], [2, 'r'], ...E8.map(i => [i, 'h', .7])] },
    cumbia: { n: 'Cumbia', p: [[1, 'a', .4, .7], [1.5, 'u', .3, .5], [3, 'a', .4, .7], [3.5, 'u', .3, .5]], b: [[0, 0, .9], [1, 1, .45], [1.5, 2, .45], [2, 0, .9], [3, 1, .45], [3.5, 2, .45]], d: [[0, 'k'], [2, 'k'], [1, 'r'], [3, 'r'], ...[0, 1, 1.5, 2, 3, 3.5].map(i => [i, 'h', 1.1])] },
    shuffle: { n: 'Shuffle', sw: 1, p: [0, 1, 2, 3].flatMap(i => [[i, 'a', .55, .72], [i + .5, 'a', .28, .45]]), b: [[0, 0, .9], [1, 1, .9], [2, 2, .9], [3, 1, .9]], d: [[0, 'k'], [2, 'k'], [1, 's'], [3, 's'], ...E8.map(i => [i, 'h'])] },
    seis: { n: 'Seis octavos', p: [[0, 'a', .9, .72], [2 / 3, 2, .6, .5], [4 / 3, 3, .6, .5], [2, 'a', .9, .64], [8 / 3, 2, .6, .5], [10 / 3, 3, .6, .5]], b: [[0, 0, 1.8], [2, 2, 1.8]], d: [[0, 'k'], [2, 's', .7], ...[0, 1, 2, 3, 4, 5].map(i => [i * 2 / 3, 'h', .8])] },
    lofi: { n: 'Lo-fi', sw: .6, p: [[0, 'a', 1.8, .62], [2.5, 'a', 1.2, .45]], b: [[0, 0, 1.4], [1.5, 0, .4], [2.5, 0, 1.2]], d: [[0, 'k'], [1.5, 'k', .6], [2.5, 'k', .8], [1, 's', .7], [3, 's', .7], ...[0, .5, 1, 1.5, 2, 2.5, 3, 3.5].map((i, j) => [i, 'h', j % 2 ? .5 : .9])] }
  };
  /* rasgueo propio: 16 casillas. D abajo, U arriba, d y u suaves, x golpe apagado, - nada. Batería y bajo quedan del ritmo base */
  function strum(str, base) { const s = [...str.padEnd(16, '-')].slice(0, 16), B = RH[base] && base !== 'propio' ? RH[base] : RH.rasgueo, at = s.map((c, i) => c === '-' ? -1 : i).filter(i => i >= 0); Object.assign(RH.propio, { b: B.b, d: B.d, sw: B.sw, p: at.map((i, k) => { const c = s[i], n = at[k + 1] ?? 16; return [i / 4, c === 'x' ? 'x' : /u/i.test(c) ? 'u' : 'a', Math.min(4, (n - i) / 4) * .98, c === 'D' ? .84 : c === 'U' ? .7 : c === 'x' ? .5 : .46]; }) }); }
  const swing = (b, s) => { const f = b % 1; return s && Math.abs(f - .5) < .01 ? b + .165 * s : b; };
  function hit(notes, t, dur, vel, kind, up) { const H = fx.hum / 100; t += Math.random() * .03 * H; vel *= 1 - Math.random() * .3 * H; const L = up ? [...notes].reverse().slice(0, 4) : notes, g = gt(kind) ? .013 + Math.random() * .008 : .005; L.forEach((m, i) => note(m, t + i * g, Math.max(.1, dur - i * g), vel * (.86 + .14 * Math.random()), kind)); }
  let run = null;
  /* get() devuelve {blocks:[{c,t,...}], bpm, rh, snd, dr, ba, loop, solo} y se vuelve a leer en cada acorde: se puede editar mientras suena */
  function play(get, { from = 0, on, end } = {}) {
    init(); stop(true); const me = run = { i: from, t: ctx.currentTime + .08, prev: null, timers: [] };
    const tick = () => {
      if (run !== me) return;
      while (me.t < ctx.currentTime + .35) {
        const S = get(); if (!S.blocks.length) return stop();
        if (me.i >= S.blocks.length) { if (!S.loop) { me.timers.push(setTimeout(() => { if (run === me) { stop(); end?.(); } }, (me.t - ctx.currentTime) * 1000 + 150)); return; } me.i = 0; }
        const b = S.blocks[me.i], sp = 60 / S.bpm, R = RH[S.rh] || RH.sostenido, v = M.voice(b, me.prev), next = S.blocks[(me.i + 1) % S.blocks.length]; me.prev = v.top;
        const gv = gt(S.snd) && M.guitar(b)[b.g || 0], top = gv ? M.guitarMidi(gv) : v.top, T = x => me.t + swing(x, Math.max(R.sw || 0, fx.sw / 100)) * sp;
        for (let o = 0; o < b.t; o += 4) {
          for (const [x, w, d, ve] of R.p) if (o + x < b.t) { const du = Math.min(d, b.t - o - x) * sp * .97; w === 'x' ? hit(top, T(o + x), .035, ve, S.snd) : w === 'a' || w === 'u' ? hit(top, T(o + x), du, ve, S.snd, w === 'u') : note(top[(gv && top.length > 4 ? w + 1 : w) % top.length], T(o + x), du, ve, S.snd); }
          if (S.ba) for (const [x, w, d] of R.b) if (o + x < b.t) { let m = v.bass; const pc = M.pcs(b); if (w === 1) m = v.bass + M.mod((pc[1] ?? pc[0]) - v.bass); if (w === 2) m = v.bass + M.mod((pc[2] ?? pc[0]) - v.bass); if (w === 3 || (R === RH.swing && o + x >= b.t - 1 && x > 0)) { const n = next.b ?? next.r; m = 36 + n + (n < 4 ? 12 : 0) - 1; } note(m, T(o + x), Math.min(d, b.t - o - x) * sp, .8, 'bajo'); }
          if (S.dr) for (const [x, k, ve = 1] of R.d) if (o + x < b.t) drum(k, T(o + x), ve);
        }
        if (S.solo) { const a = b.at, z = a + b.t; S.solo.filter(n => n.t >= a - 1e-6 && n.t < z - 1e-6).forEach(n => { const t = T(n.t - a); note(n.m, t, n.d * sp * .95, .95, S.solosnd); me.timers.push(setTimeout(() => run === me && on?.({ solo: n }), (t - ctx.currentTime) * 1000)); }); }
        const i = me.i, all = [...(S.ba || !gv ? [v.bass] : []), ...top]; me.timers.push(setTimeout(() => run === me && (A.onpos?.(b.at || 0), on?.({ i, notes: all })), Math.max(0, (me.t - ctx.currentTime) * 1000)));
        me.t += b.t * sp; me.i++;
      }
      me.timers.push(setTimeout(tick, 90));
    }; tick();
  }
  function stop(q) { if (run) { run.timers.forEach(clearTimeout); run = null; [bus, bus.d, bus.s].forEach(b => b.gain.setTargetAtTime(0, ctx.currentTime, .03)); bus = newBus(); if (!q) A.onstop?.(); } }
  const chord = (c, kind = 'piano', dur = 1.7, v) => { init(); const t = ctx.currentTime + .02, x = M.voice(c), g = gt(kind) && (v || M.guitar(c)[0]); hit(g ? M.guitarMidi(g) : [x.bass, ...x.top], t, dur, .7, kind); };
  const seq = (L, gap = .32, kind = 'piano', cb) => { init(); stop(true); const me = run = { timers: [] }, t = ctx.currentTime + .06; L.forEach((x, i) => { if (x == null) return; (Array.isArray(x) ? x : [x]).forEach((m, j) => note(m, t + i * gap + j * .012, gap * 1.15, .75, kind)); me.timers.push(setTimeout(() => cb?.(i), i * gap * 1000 + 60)); }); me.timers.push(setTimeout(() => { if (run === me) { run = null; A.onstop?.(); } cb?.(-1); }, L.length * gap * 1000 + 300)); };
  const one = (m, kind = 'piano') => { init(); note(m, ctx.currentTime + .01, 1.1, .8, kind); };
  return { fx, set, levels, strum, tap: n => out.connect(n), untap: n => out.disconnect(n), ready: () => Object.keys(bank).length, init, play, stop, chord, seq, one, RH, get on() { return !!run; } };
})();
