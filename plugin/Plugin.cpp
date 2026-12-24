#include "DistrhoPlugin.hpp"
#include "Seq.h"
#include <cstring>
#include <cmath>
#include <mutex>
#include <string>
extern "C" { extern const int16_t smp_piano[], smp_acustica[], smp_electrica[], smp_bajo[]; }
START_NAMESPACE_DISTRHO
/* sonidos: 0 piano, 1 acustica, 2 electrica, 3 distorsion, 4 shoegaze, 5 piano electrico, 6 pad, 7 bajo, 8 solo, 9 bombo, 10 caja, 11 aro, 12 plato, 13 plato abierto */
struct Bank { const int16_t* d; int len, n; float mid[17]; };
static const Bank BK[4] = {{smp_piano, 147200, 17, {36,39,42,45,48,51,54,57,60,63,66,69,72,75,78,81,84}}, {smp_acustica, 115200, 12, {40,43,46,49,52,55,58,61,64,67,70,74}}, {smp_electrica, 102400, 14, {40,42,45,48,51,54,57,60,63,66,69,72,75,78}}, {smp_bajo, 72000, 8, {28.07f,31,34,37,40,43,46,49}}};
static inline int md(int a, int m) { return ((a % m) + m) % m; }
class Acordario : public Plugin {
  struct Voice { bool on = false; int midi = 0, kind = 0, delay = 0, left = 0, group = -1, age = 0; float vel = 0, env = 0, rel = 1, p1 = 0, p2 = 0, p3 = 0, lp = 0, f = 0, pan = 0; int i = 0, N = 0; const int16_t* sd = nullptr; double pos = 0, inc = 1; float cut = 1, z = 0; };
  static const int NV = 64; Voice v[NV]; float par[kCount]; double sr; int counter = 0; float t1[2] = {}, t2[2] = {}, bz[2] = {}, sEsp = .3f, sCue = 0; double inner = 0; float vol = .8f; bool was = false; int lastId = -1; bool done = false;
  float fx[2][8192] = {}, h1[2] = {}, l1[2] = {}, l2[2] = {}, cd[8192] = {}, lfo = 0, shoe = 0; int cw = 0; float cb[4][8192] = {}; int ci[4] = {}; uint32_t seed = 12345;
  struct Off { int frames, note, ch; } offs[256]; int no = 0; MidiEvent mo[512]; int nm = 0;
  int held[128][12], heldN[128]; Slot seq, now; double nowPos = -1; std::mutex mx; std::string stSeq, stUi;
  double hT = -1; int hOff = 0; float hVel = 1;
  float rnd() { seed = seed * 1664525u + 1013904223u; return (float)(seed >> 8) / 8388608.f - 1.f; }
public:
  Acordario() : Plugin(kCount, 0, 3), sr(getSampleRate()) { const float d[kCount] = {0,1,1,70,30,100,50,20,-1,0,0}; std::memcpy(par, d, sizeof d); std::memset(heldN, 0, sizeof heldN); }
protected:
  const char* getLabel() const override { return "Acordario"; }
  const char* getDescription() const override { return "Acordes, progresiones, letras y solos sin saber teoria"; }
  const char* getMaker() const override { return "foco.andres"; }
  const char* getHomePage() const override { return "https://focoandres.cl"; }
  const char* getLicense() const override { return "Propietaria"; }
  uint32_t getVersion() const override { return d_version(1, 5, 0); }
  void initParameter(uint32_t i, Parameter& p) override {
    static const char* const N[] = {"Tocar","Seguir al DAW","Melodia segura","Volumen","Espacio","Brillo","Cuerpo","Humano","Posicion","Nivel","DAW tocando"};
    static const char* const S[] = {"play","follow","safe","vol","space","tone","body","human","pos","level","host"};
    static const float hi[] = {1,1,1,100,100,100,100,100,100000,1000,1};
    p.name = N[i]; p.symbol = S[i]; p.hints = kParameterIsAutomatable; if (i <= kSafe) p.hints |= kParameterIsBoolean | kParameterIsInteger; if (i >= kPos) p.hints = kParameterIsOutput; p.ranges.min = i == kPos ? -1 : 0; p.ranges.max = hi[i]; p.ranges.def = par[i];
  }
  float getParameterValue(uint32_t i) const override { return par[i]; }
  void setParameterValue(uint32_t i, float x) override { par[i] = x; }
  void initState(uint32_t i, State& s) override { static const char* const K[] = {"seq", "now", "ui"}; s.key = K[i]; s.label = K[i]; s.defaultValue = ""; s.hints = i < 2 ? kStateIsOnlyForDSP : kStateIsOnlyForUI; }
  void setState(const char* k, const char* x) override { if (!std::strcmp(k, "seq")) { if (Seq* const q = Seq::parse(x)) { seq.push(q); const std::lock_guard<std::mutex> g(mx); stSeq = x; } } else if (!std::strcmp(k, "now")) { if (Seq* const q = Seq::parse(x)) now.push(q); } else if (!std::strcmp(k, "ui")) { const std::lock_guard<std::mutex> g(mx); stUi = x; } }
  String getState(const char* k) const override { Acordario* const me = const_cast<Acordario*>(this); const std::lock_guard<std::mutex> g(me->mx); return String(!std::strcmp(k, "seq") ? stSeq.c_str() : !std::strcmp(k, "ui") ? stUi.c_str() : ""); }
  void sampleRateChanged(double s) override { sr = s; }
  void activate() override { for (auto& x : v) x.on = false; no = 0; was = false; std::memset(heldN, 0, sizeof heldN); std::memset(cb, 0, sizeof cb); std::memset(cd, 0, sizeof cd); for (int k = 0; k < 2; ++k) h1[k] = l1[k] = l2[k] = t1[k] = t2[k] = bz[k] = 0; }
  int P(int i) const { return (int)std::lround(par[i]); }
  void midi(int frame, uint8_t st, uint8_t n, uint8_t ve) { if (nm < 512) { MidiEvent& e = mo[nm++]; e.frame = frame; e.size = 3; e.data[0] = st; e.data[1] = n; e.data[2] = ve; e.data[3] = 0; e.dataExt = nullptr; } }
  void start(int kind, int m, float vel, int delay, int dur, int group, int frames) {
    Voice* b = &v[0]; for (auto& x : v) { if (!x.on) { b = &x; break; } if (x.age < b->age) b = &x; }
    b->on = true; b->midi = m; b->kind = kind; b->delay = delay; b->left = dur; b->group = group; b->age = ++counter; b->vel = vel; b->env = 0; b->rel = 1; b->p1 = b->p2 = b->p3 = b->lp = 0; b->f = 440.f * std::pow(2.f, (m - 69) / 12.f); b->pan = kind == 7 || kind >= 9 ? 0 : std::max(-.6f, std::min(.6f, (m - 62) / 40.f)); b->i = 0; b->z = 0;
    if (kind < 5 || kind == 7 || kind == 8) { const Bank& K = BK[kind == 7 ? 3 : kind == 8 ? 2 : std::min(kind, 2)]; int q = 0; for (int k = 1; k < K.n; ++k) if (std::fabs(K.mid[k] - m) < std::fabs(K.mid[q] - m)) q = k; b->sd = K.d + (size_t)q * K.len; b->N = K.len - 1; b->pos = 0; b->inc = std::pow(2., (m - K.mid[q] + rnd() * .03) / 12.) * 32000. / sr; b->cut = std::min(1.f, (float)(1.0 - std::exp(-6.2831853 * (kind == 7 ? 2200. : 1600. + 12500. * vel * vel) / sr))); }
    if (delay < frames || dur >= 0) { static const int DM[] = {36, 38, 37, 42, 46}; const int ch = kind >= 9 ? 9 : kind == 7 ? 1 : kind == 8 ? 2 : 0, n = kind >= 9 ? DM[kind - 9] : m; midi(std::min(delay, frames - 1), 0x90 | ch, n, (uint8_t)std::max(1.f, std::min(127.f, vel * 118))); if (dur >= 0 && no < 256) offs[no++] = {delay + dur, n, ch}; }
  }
  void hit(const Ev& e, int at, double spb, int F) { const float hu = par[kHum] / 100.f; if (e.t != hT) { hT = e.t; hOff = (int)(std::fabs(rnd()) * .03f * hu * sr); hVel = 1.f - std::fabs(rnd()) * .3f * hu; } const bool dr = e.k >= 9; start(e.k, e.m, e.v * (dr ? 1.f : hVel), at + (dr ? 0 : hOff) + (int)(e.off * .001 * sr), std::max(64, (int)(e.d * spb)), -1, F); }
  void release(int group, int frame) { for (auto& x : v) if (x.on && x.group == group && x.left < 0) x.left = std::max(0, frame - x.delay); }
  void cut(int F) { for (auto& x : v) if (x.on && x.group < 1000) { if (x.delay > 0) x.on = false; else x.left = 0; } for (int i = 0; i < no; ++i) midi(F - 1, 0x80 | offs[i].ch, offs[i].note, 0); no = 0; }
  /* toca los eventos entre b0 y b1 (en tiempos, sin limite) de una vuelta de largo len */
  void span(const Seq& q, double b0, double b1, double spb, int F, double limit) { for (int n = (int)std::floor(b0 / q.len); n * q.len < b1; ++n) { if (n < 0) continue; const double o = n * q.len; if (o >= limit) break; auto it = std::lower_bound(q.ev.begin(), q.ev.end(), b0 - o - 1e-7, [](const Ev& e, double x) { return e.t < x; }); for (; it != q.ev.end() && it->t + o < b1 - 1e-7; ++it) if (it->t < q.len - 1e-6) hit(*it, std::max(0, std::min(F - 1, (int)((it->t + o - b0) * spb))), spb, F); } }
  void run(const float**, float** out, uint32_t fr, const MidiEvent* ev, uint32_t ne) override {
    const int F = (int)fr; if (!F) return; nm = 0; float *L = out[0], *R = out[1];
    { int k = 0; for (int i = 0; i < no; ++i) { if (offs[i].frames < F) midi(std::max(0, offs[i].frames), 0x80 | offs[i].ch, offs[i].note, 0); else { offs[i].frames -= F; offs[k++] = offs[i]; } } no = k; }
    const int had = no; seq.take(); const Seq* const q = seq.cur;
    if (now.take()) { cut(F); nowPos = now.cur->ev.empty() ? -1 : 0; hT = -1; }
    for (uint32_t e = 0; e < ne; ++e) { if (ev[e].size < 3) continue; const int st = ev[e].data[0] & 0xF0, n = ev[e].data[1] & 127, ve = ev[e].data[2] & 127, at = std::min((int)ev[e].frame, F - 1), sn = q ? q->snd : 0;
      if (st == 0x90 || st == 0x80) { if (heldN[n]) { release(1000 + n, at); for (int i = 0; i < heldN[n]; ++i) midi(at, 0x80, held[n][i], 0); heldN[n] = 0; } }
      if (st == 0x90 && ve) {
        if (n < 60) { static const int WK[12] = {0,0,1,1,2,3,3,4,4,5,5,6}; if (q && !q->pads.empty()) { const int w = (n / 12 - 3) * 7 + WK[n % 12]; const auto& p = q->pads[md(w, (int)q->pads.size())]; const int g = (int)(sr * (sn >= 1 && sn <= 4 ? .013 : .004)); for (size_t i = 0; i < p.size(); ++i) { start(sn, p[i], ve / 127.f, at + g * (int)i, -1, 1000 + n, F); held[n][heldN[n]++] = p[i]; } } }
        else { int m = n; if (P(kSafe) && q && q->mask) for (int d = 0; d < 12; ++d) { if (q->mask >> md(n - d, 12) & 1) { m = n - d; break; } if (q->mask >> md(n + d, 12) & 1) { m = n + d; break; } } m = std::min(127, m); start(sn, m, ve / 127.f, at, -1, 1000 + n, F); held[n][0] = m; heldN[n] = 1; } } }
    const TimePosition& t = getTimePosition(); const bool host = P(kFollow) && t.playing && t.bbt.valid; double bpm = t.bbt.valid && t.bbt.beatsPerMinute > 20 && (host || P(kFollow)) ? t.bbt.beatsPerMinute : q ? q->bpm : 110; par[kHost] = host;
    if (!host && q) bpm = q->bpm;
    if (q && q->id != lastId) { lastId = q->id; inner = q->from; done = false; hT = -1; if (!host) cut(F); }
    const bool go = q && (host || (P(kPlay) && !done)); if (!P(kPlay)) { done = false; if (q) inner = q->from; }
    if (was && !go) cut(F); was = go;
    if (go) { const double spb = 60. * sr / bpm, d = F / spb, b0 = host ? (t.bbt.bar - 1) * (double)t.bbt.beatsPerBar + (t.bbt.beat - 1) + t.bbt.tick / t.bbt.ticksPerBeat : inner, lim = host || q->loop ? 1e12 : q->len; span(*q, b0, b0 + d, spb, F, lim); inner = b0 + d; if (inner >= lim) { done = true; par[kPos] = -1; } else par[kPos] = (float)(inner < 0 ? 0 : std::fmod(inner, q->len)); }
    else par[kPos] = -1;
    if (nowPos >= 0 && now.cur) { const Seq& w = *now.cur; const double spb = sr, b1 = nowPos + F / spb; hT = -1; for (const Ev& e : w.ev) if (e.t >= nowPos - 1e-9 && e.t < b1 - 1e-9) start(e.k, e.m, e.v, std::max(0, std::min(F - 1, (int)((e.t - nowPos) * spb))) + (int)(e.off * .001 * sr), std::max(64, (int)(e.d * spb)), 900, F); nowPos = b1 > w.len + 1 ? -1 : b1; }
    for (int i = had; i < no;) { if (offs[i].frames < F) { midi(offs[i].frames, 0x80 | offs[i].ch, offs[i].note, 0); offs[i] = offs[--no]; } else { offs[i].frames -= F; ++i; } }
    std::memset(L, 0, sizeof(float) * F); std::memset(R, 0, sizeof(float) * F);
    std::memset(fx, 0, sizeof fx);
    const float isr = 1.f / (float)sr, tp = 6.2831853f; bool sho = false; for (const auto& x : v) sho = sho || (x.on && x.kind == 4);
    for (auto& x : v) { if (!x.on) continue; const float w = x.f * isr, gl = std::sqrt(.5f * (1 - x.pan)), gr = std::sqrt(.5f * (1 + x.pan)); float dec = std::exp(-isr * (x.kind == 5 ? 1.1f + (x.midi - 48) * .02f : 0.f)), rk = std::exp(-isr / (x.kind == 6 ? .45f : x.kind == 0 ? .16f : x.kind >= 9 ? .4f : .1f)), a = 0; if (x.env == 0) x.env = 1e-4f;
      for (int i = 0; i < F; ++i) { if (x.delay > 0) { --x.delay; continue; } float s = 0;
        if (x.kind == 5) { x.p1 += w; if (x.p1 >= 1) x.p1 -= 1; x.p2 += w * 14; x.p2 -= std::floor(x.p2); const float age = (float)x.i++ * isr, e = std::min(1.f, age * 300.f); x.lp = x.i == 1 ? 1.f : x.lp * dec; s = std::sin(tp * x.p1 + (1.1f * x.vel * x.lp * std::sin(tp * x.p1)) + .35f * x.vel * std::exp(-age * 14.f) * std::sin(tp * x.p2)) * e * x.lp * .5f; if (x.lp < 1e-3f) x.on = false; }
        else if (x.kind == 9) { const float age = (float)x.i++ * isr, hz = 44.f + 90.f * std::exp(-age * 26.f); x.p1 += hz * isr; s = std::sin(tp * x.p1) * std::exp(-age * 14.f) * 3.2f; if (age > .4f) x.on = false; }
        else if (x.kind >= 10) { static const float DR[4][4] = {{.16f, 1700, 1.5f, 0}, {.05f, 1900, 1.1f, 0}, {.045f, 7500, .62f, 1}, {.22f, 6800, .5f, 1}}; const float* const D0 = DR[x.kind - 10]; const float age = (float)x.i++ * isr, n0 = rnd(), c0 = std::min(.95f, 1 - std::exp(-tp * D0[1] * isr)); x.z += (n0 - x.z) * c0; const float hpv = n0 - x.z; if (D0[3] > 0) s = hpv; else { x.lp += (x.z - x.lp) * std::min(.9f, 1 - std::exp(-tp * D0[1] * .45f * isr)); s = (x.z - x.lp) * 1.6f; if (x.kind == 10) { x.p1 += 185.f * isr; s += std::sin(tp * x.p1) * .5f * std::exp(-age * 22.f); } } s *= D0[2] * std::exp(-age * 6.2f / D0[0]); if (age > D0[0] * 1.4f) x.on = false; }
        else if (x.kind < 5 || x.kind == 7 || x.kind == 8) { const int q = (int)x.pos; if (q >= x.N) { x.on = false; break; } const float fr1 = (float)(x.pos - q), y = (x.sd[q] + (x.sd[q + 1] - x.sd[q]) * fr1) / 32768.f; x.z += (y - x.z) * x.cut; s = x.z * (x.kind == 0 ? 2.3f : x.kind == 7 ? 3.f : 2.1f); x.pos += x.inc; }
        else { x.p1 += w * .997f; x.p2 += w * 1.003f; x.p3 += w * .5f; if (x.p1 >= 1) x.p1 -= 1; if (x.p2 >= 1) x.p2 -= 1; if (x.p3 >= 1) x.p3 -= 1; x.env += (1.f - x.env) * isr * 5.f; const float o = (x.p1 * 2 - 1) + (x.p2 * 2 - 1) + .6f * std::sin(tp * x.p3); x.lp += (o - x.lp) * std::min(.9f, tp * isr * (500.f + 1300.f * x.env)); s = x.lp * x.env * .24f; }
        if (x.left == 0) { x.rel *= rk; if (x.rel < 1e-3f) { x.on = false; } } else if (x.left > 0) --x.left;
        a = s * x.vel * x.rel * .34f; if (x.kind == 3) fx[0][i & 8191] += a; else if (x.kind == 4) fx[1][i & 8191] += a; else if (x.kind == 8) { fx[0][i & 8191] += a * .5f; L[i] += a * .5f; R[i] += a * .5f; } else { L[i] += a * gl; R[i] += a * gr; } if (!x.on) break; } }
    const float tgt = par[kVol] / 100.f; const int D[4] = {(int)std::min(8000., sr * .0297), (int)std::min(8100., sr * .0371), (int)std::min(8150., sr * .0411), (int)std::min(8190., sr * .0437)};
    // distorsion (ampli) y shoegaze: fuzz, vibrato en dos lineas y mucha reverb
    { const float hp = 1 - std::exp(-tp * 120 * isr), lp = 1 - std::exp(-tp * 3900 * isr); const int M = 8191; shoe += ((sho ? 1.f : 0.f) - shoe) * .1f;
      for (int i = 0; i < F && i < 8192; ++i) { for (int k = 0; k < 2; ++k) { float x = fx[k][i]; h1[k] += (x - h1[k]) * hp; x = std::tanh((x - h1[k]) * (k ? 9.f : 13.f)) * .42f; l1[k] += (x - l1[k]) * lp; l2[k] += (l1[k] - l2[k]) * lp; }
        L[i] += l2[0] * .62f; R[i] += l2[0] * .62f; cd[cw] = l2[1]; lfo += tp * .42f * isr; if (lfo > tp) lfo -= tp;
        const auto rd = [&](float ms) { const float d = std::min(4000.f, ms * .001f * (float)sr); const int q = (int)d; const float z = d - q; return cd[(cw - q) & M] * (1 - z) + cd[(cw - q - 1) & M] * z; };
        L[i] += .5f * rd(13.f + 3.4f * std::sin(lfo)) + .16f * l2[1]; R[i] += .5f * rd(19.f + 4.2f * std::sin(lfo + 1.7f)) + .16f * l2[1]; cw = (cw + 1) & M; } }
    sEsp += (par[kEsp] / 30.f - sEsp) * .2f; const float fb = .78f + .15f * shoe, wt = (.16f + .16f * shoe) * sEsp; const float tc = par[kBri] > 99.f ? 1.f : 1 - std::exp(-tp * std::min(.45f * (float)sr, 420.f * std::pow(2.f, par[kBri] / 100.f * 5.55f)) * isr), bc = 1 - std::exp(-tp * 190 * isr), bg = std::pow(10.f, (par[kCue] - 50) / 100.f) - 1.f; float pk = 0;
    for (int i = 0; i < F; ++i) { vol += (tgt - vol) * .002f; const float in = (L[i] + R[i]) * .35f; float o[4]; for (int k = 0; k < 4; ++k) { float& z = cb[k][ci[k]]; o[k] = z; z = in + z * fb; if (++ci[k] >= D[k]) ci[k] = 0; }
      const float wl = (o[0] - o[1] + o[2]) * wt, wr = (o[1] - o[2] + o[3]) * wt; float y[2] = {L[i] + wl, R[i] + wr}; for (int c = 0; c < 2; ++c) { bz[c] += (y[c] - bz[c]) * bc; y[c] += bz[c] * bg; t1[c] += (y[c] - t1[c]) * tc; t2[c] += (t1[c] - t2[c]) * tc; y[c] = t2[c]; } L[i] = std::tanh(y[0] * vol * 1.6f); R[i] = std::tanh(y[1] * vol * 1.6f); pk = std::max(pk, std::max(std::fabs(L[i]), std::fabs(R[i]))); }
    { const float dn = std::exp(-(float)F * isr * 6.f), z = std::max(pk * 1000.f, par[kLvl] * dn); par[kLvl] = z < 2 ? 0 : std::floor(z); }
    std::stable_sort(mo, mo + nm, [](const MidiEvent& a, const MidiEvent& b) { return a.frame < b.frame; }); for (int i = 0; i < nm; ++i) if (!writeMidiEvent(mo[i])) break;
  }
  DISTRHO_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR(Acordario)
};
Plugin* createPlugin() { return new Acordario(); }
END_NAMESPACE_DISTRHO
