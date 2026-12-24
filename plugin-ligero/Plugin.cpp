#include "DistrhoPlugin.hpp"
#include "Theory.h"
#include <cstdint>
extern "C" { extern const int16_t smp_piano[], smp_acustica[], smp_electrica[]; }
START_NAMESPACE_DISTRHO
using T::RH;
struct Bank { const int16_t* d; int len, n; float mid[17]; };
static const Bank BK[3] = {{smp_piano, 147200, 17, {36,39,42,45,48,51,54,57,60,63,66,69,72,75,78,81,84}}, {smp_acustica, 115200, 12, {40,43,46,49,52,55,58,61,64,67,70,74}}, {smp_electrica, 102400, 14, {40,42,45,48,51,54,57,60,63,66,69,72,75,78}}};
class Acordario : public Plugin {
  struct Voice { bool on = false; int midi = 0, kind = 0, delay = 0, left = 0, group = -1, age = 0; float vel = 0, env = 0, rel = 1, p1 = 0, p2 = 0, p3 = 0, lp = 0, f = 0, pan = 0; int i = 0, N = 0; const int16_t* sd = nullptr; double pos = 0, inc = 1; float cut = 1, z = 0; };
  static const int NV = 32; Voice v[NV]; float par[kCount]; double sr; int counter = 0; float t1[2] = {}, t2[2] = {}, bz[2] = {}, sEsp = .3f, sBri = 1, sCue = 0; double inner = 0, lastEnd = -1; float vol = .8f;
  float fx[2][8192] = {}, h1[2] = {}, l1[2] = {}, l2[2] = {}, cd[8192] = {}, lfo = 0, shoe = 0; int cw = 0; float cb[4][8192] = {}; int ci[4] = {}; float ap[2][2048] = {}; int ai[2] = {}; uint32_t seed = 12345;
  struct Off { int frames, note; } offs[128]; int no = 0; MidiEvent mo[256]; int nm = 0;
  int held[128][7], heldN[128], hh[7], hhN = 0, lastHear = 0;
  float rnd() { seed = seed * 1664525u + 1013904223u; return (float)(seed >> 8) / 8388608.f - 1.f; }
public:
  Acordario() : Plugin(kCount, 0, 0), sr(getSampleRate()) { const float d[kCount] = {0,0,3,6,4,0,1,1,80,0,3,5,4,0,30,100,50,20,0,-1,0,0,0}; std::memcpy(par, d, sizeof d); std::memset(heldN, 0, sizeof heldN); }
protected:
  const char* getLabel() const override { return "Acordario"; }
  const char* getDescription() const override { return "Acordes y progresiones sin saber teoria"; }
  const char* getMaker() const override { return "foco.andres"; }
  const char* getHomePage() const override { return "https://focoandres.cl"; }
  const char* getLicense() const override { return "Propietaria"; }
  uint32_t getVersion() const override { return d_version(1, 5, 0); }
  void initParameter(uint32_t i, Parameter& p) override {
    static const char* const N[] = {"Tono","Escala","Acordes","Ritmo","Sonido","Tocar","Seguir al DAW","Melodia segura","Volumen","Acorde 1","Acorde 2","Acorde 3","Acorde 4","Probar","Espacio","Brillo","Cuerpo","Humano","Swing","Actual","Disparo","Ultimo","Nivel"};
    static const char* const S[] = {"key","scale","rich","rhythm","sound","play","follow","safe","vol","s1","s2","s3","s4","hear","space","tone","body","human","swing","cur","trig","last","level"};
    static const float mx[] = {11,3,3,10,6,1,1,1,100,383,383,383,383,384,100,100,100,100,100,3,1000,383,1000};
    p.name = N[i]; p.symbol = S[i]; p.hints = kParameterIsAutomatable | kParameterIsInteger; if (i >= kPlay && i <= kSafe) p.hints |= kParameterIsBoolean; if (i == kHear) p.hints = kParameterIsInteger | kParameterIsHidden; if (i >= kCur) p.hints = kParameterIsOutput | kParameterIsInteger;
    p.ranges.min = i == kCur ? -1 : 0; p.ranges.max = mx[i]; p.ranges.def = par[i];
    const auto en = [&p](const char* const* L, int n) { ParameterEnumerationValue* e = new ParameterEnumerationValue[n]; for (int k = 0; k < n; ++k) { e[k].value = k; e[k].label = L[k]; } p.enumValues.values = e; p.enumValues.count = n; p.enumValues.restrictedMode = true; };
    static const char* const K[] = {"C","Db","D","Eb","E","F","F#","G","Ab","A","Bb","B"};
    if (i == kKey) en(K, 12); if (i == kScale) en(T::SCN, 4); if (i == kRich) en(T::RICH, 4); if (i == kRhythm) en(T::RHY, 11); if (i == kSound) en(T::SND, 7);
  }
  float getParameterValue(uint32_t i) const override { return par[i]; }
  void setParameterValue(uint32_t i, float x) override { par[i] = x; }
  void sampleRateChanged(double s) override { sr = s; }
  void activate() override { for (auto& x : v) x.on = false; no = 0; std::memset(heldN, 0, sizeof heldN); std::memset(cb, 0, sizeof cb); std::memset(ap, 0, sizeof ap); }
  int P(int i) const { return (int)std::lround(par[i]); }
  void midi(int frame, uint8_t st, uint8_t n, uint8_t ve) { if (nm < 256) { MidiEvent& e = mo[nm++]; e.frame = frame; e.size = 3; e.data[0] = st; e.data[1] = n; e.data[2] = ve; e.data[3] = 0; e.dataExt = nullptr; } }
  void start(int m, float vel, int delay, int dur, int group, int frames) {
    Voice* b = &v[0]; for (auto& x : v) { if (!x.on) { b = &x; break; } if (x.age < b->age) b = &x; }
    b->on = true; b->midi = m; b->kind = P(kSound); b->delay = delay; b->left = dur; b->group = group; b->age = ++counter; b->vel = vel; b->env = 0; b->rel = 1; b->p1 = b->p2 = b->p3 = b->lp = 0; b->f = 440.f * std::pow(2.f, (m - 69) / 12.f); b->pan = std::max(-.6f, std::min(.6f, (m - 62) / 40.f)); b->i = 0;
    if (b->kind < 5) { const Bank& K = BK[std::min(b->kind, 2)]; int q = 0; for (int k = 1; k < K.n; ++k) if (std::fabs(K.mid[k] - m) < std::fabs(K.mid[q] - m)) q = k; b->sd = K.d + (size_t)q * K.len; b->N = K.len - 1; b->pos = 0; b->inc = std::pow(2., (m - K.mid[q] + rnd() * .03) / 12.) * 32000. / sr; b->z = 0; b->cut = std::min(1.f, (float)(1.0 - std::exp(-6.2831853 * (1600. + 12500. * vel * vel) / sr))); }
    midi(std::min(delay, frames - 1), 0x90, m, (uint8_t)std::max(1.f, std::min(127.f, vel * 110))); if (dur >= 0 && no < 128) offs[no++] = {delay + dur, m};
  }
  void chord(int idx, float vel, int delay, int dur, int group, int what, int frames, int* store = nullptr, int* storeN = nullptr) {
    const T::Chord c = T::make(P(kKey), P(kScale), P(kRich), idx); int n[7]; const int k = T::notes(c, P(kSound), n); const bool gt = P(kSound) >= 1 && P(kSound) <= 4; const int g = (int)(sr * (gt ? .015 : .004));
    if (what >= 0) { start(n[1 + what % (k - 1)], vel, delay, dur, group, frames); if (what == 0) start(n[0], vel, delay, dur * 2, group, frames); }
    else for (int i = 0; i < k; ++i) { if (what == -2 && i == 0) continue; const int j = what == -2 ? k - i : i; start(n[j], vel * (j ? .85f : 1.f), delay + g * i, dur < 0 ? -1 : std::max(200, dur - g * i), group, frames); }
    if (store) { for (int i = 0; i < k; ++i) store[i] = n[i]; *storeN = k; }
    par[kLast] = idx; par[kTrig] = (float)(((int)par[kTrig] + 1) % 1000);
  }
  void release(int group, int frame, int frames) { for (auto& x : v) if (x.on && x.group == group && x.left < 0) { x.left = std::max(0, frame - x.delay); } (void)frames; }
  void run(const float**, float** out, uint32_t fr, const MidiEvent* ev, uint32_t ne) override {
    const int F = (int)fr; if (!F) return; nm = 0; float *L = out[0], *R = out[1];
    { int k = 0; for (int i = 0; i < no; ++i) { if (offs[i].frames < F) midi(std::max(0, offs[i].frames), 0x80, offs[i].note, 0); else { offs[i].frames -= F; offs[k++] = offs[i]; } } no = k; }
    const int had = no;
    if (P(kHear) != lastHear) { lastHear = P(kHear); if (hhN) { release(900, 0, F); for (int i = 0; i < hhN; ++i) midi(0, 0x80, hh[i], 0); hhN = 0; } if (lastHear > 0 && ((lastHear - 1) & 15) < T::EMPTY) chord(lastHear - 1, .76f, 0, -1, 900, -1, F, hh, &hhN); }
    for (uint32_t e = 0; e < ne; ++e) { if (ev[e].size < 3) continue; const int st = ev[e].data[0] & 0xF0, n = ev[e].data[1] & 127, ve = ev[e].data[2] & 127, at = std::min((int)ev[e].frame, F - 1);
      if (st == 0x90 && ve) { if (heldN[n]) { release(1000 + n, at, F); for (int i = 0; i < heldN[n]; ++i) midi(at, 0x80, held[n][i], 0); heldN[n] = 0; }
        if (n < 60) chord(T::keyToChord(n), ve / 127.f, at, -1, 1000 + n, -1, F, held[n], &heldN[n]);
        else { const int m = P(kSafe) ? T::snap(n, P(kKey), P(kScale)) : n; start(m, ve / 127.f, at, -1, 1000 + n, F); held[n][0] = m; heldN[n] = 1; } }
      else if (st == 0x80 || st == 0x90) { release(1000 + n, at, F); for (int i = 0; i < heldN[n]; ++i) midi(at, 0x80, held[n][i], 0); heldN[n] = 0; } }
    const TimePosition& t = getTimePosition(); const bool host = P(kFollow) && t.playing && t.bbt.valid; double bpm = t.bbt.valid && t.bbt.beatsPerMinute > 20 ? t.bbt.beatsPerMinute : 108, b0 = 0; bool go = false;
    if (host) { b0 = (t.bbt.bar - 1) * (double)t.bbt.beatsPerBar + (t.bbt.beat - 1) + t.bbt.tick / t.bbt.ticksPerBeat; go = true; } else if (P(kPlay)) { b0 = inner; go = true; } else inner = 0;
    if (go) { const double d = F * bpm / 60. / sr, b1 = b0 + d; inner = b1; const int r = P(kRhythm);
      for (int bar = (int)std::floor(b0 / 4.) - 0; bar <= (int)std::floor(b1 / 4.); ++bar) for (int h = 0; h < RH[r].n; ++h) { const double ha = RH[r].h[h].at, fr0 = ha - std::floor(ha), at = bar * 4. + ha + (std::fabs(fr0 - .5) < .01 ? .165 * par[kSw] / 100. : 0.); if (at < b0 - 1e-7 || at >= b1 - 1e-7) continue; const int s = T::md(bar, 4);
        par[kCur] = (float)s; if (P(kS1 + s) != T::EMPTY) { const float hu = par[kHum] / 100.f; const int late = (int)(std::fabs(rnd()) * .022f * hu * sr); chord(P(kS1 + s), RH[r].h[h].vel * (1.f - std::fabs(rnd()) * .28f * hu), std::max(0, std::min(F - 1, (int)((at - b0) / d * F))) + late, (int)(RH[r].h[h].dur * .97 * 60. / bpm * sr), -1, RH[r].h[h].what, F); } } }
    else par[kCur] = -1;
    for (int i = had; i < no;) { if (offs[i].frames < F) { midi(offs[i].frames, 0x80, offs[i].note, 0); offs[i] = offs[--no]; } else { offs[i].frames -= F; ++i; } }
    std::memset(L, 0, sizeof(float) * F); std::memset(R, 0, sizeof(float) * F);
    std::memset(fx, 0, sizeof fx);
    const float isr = 1.f / (float)sr, tp = 6.2831853f;
    for (auto& x : v) { if (!x.on) continue; const float w = x.f * isr, gl = std::sqrt(.5f * (1 - x.pan)), gr = std::sqrt(.5f * (1 + x.pan)); float dec = std::exp(-isr * (x.kind == 5 ? 1.1f + (x.midi - 48) * .02f : 0.f)), rk = std::exp(-isr / (x.kind == 6 ? .45f : x.kind == 0 ? .16f : .1f)), a = 0; if (x.env == 0) x.env = 1e-4f;
      for (int i = 0; i < F; ++i) { if (x.delay > 0) { --x.delay; continue; } float s = 0;
        if (x.kind == 5) { x.p1 += w; if (x.p1 >= 1) x.p1 -= 1; x.p2 += w * 14; x.p2 -= std::floor(x.p2); const float age = (float)x.i++ * isr, e = std::min(1.f, age * 300.f); x.lp = x.i == 1 ? 1.f : x.lp * dec; s = std::sin(tp * x.p1 + (1.1f * x.vel * x.lp * std::sin(tp * x.p1)) + .35f * x.vel * std::exp(-age * 14.f) * std::sin(tp * x.p2)) * e * x.lp * .5f; if (x.lp < 1e-3f) x.on = false; }
        else if (x.kind < 5) { const int q = (int)x.pos; if (q >= x.N) { x.on = false; break; } const float fr1 = (float)(x.pos - q), y = (x.sd[q] + (x.sd[q + 1] - x.sd[q]) * fr1) / 32768.f; x.z += (y - x.z) * x.cut; s = x.z * (x.kind == 0 ? 2.3f : 2.1f); x.pos += x.inc; }
        else { x.p1 += w * .997f; x.p2 += w * 1.003f; x.p3 += w * .5f; if (x.p1 >= 1) x.p1 -= 1; if (x.p2 >= 1) x.p2 -= 1; if (x.p3 >= 1) x.p3 -= 1; x.env += (1.f - x.env) * isr * 5.f; const float o = (x.p1 * 2 - 1) + (x.p2 * 2 - 1) + .6f * std::sin(tp * x.p3); x.lp += (o - x.lp) * std::min(.9f, tp * isr * (500.f + 1300.f * x.env)); s = x.lp * x.env * .24f; }
        if (x.left == 0) { x.rel *= rk; if (x.rel < 1e-3f) { x.on = false; } } else if (x.left > 0) --x.left;
        a = s * x.vel * x.rel * .34f; if (x.kind == 3) fx[0][i & 8191] += a; else if (x.kind == 4) fx[1][i & 8191] += a; else { L[i] += a * gl; R[i] += a * gr; } if (!x.on) break; } }
    const float tgt = par[kVol] / 100.f; const int D[4] = {(int)std::min(8000., sr * .0297), (int)std::min(8100., sr * .0371), (int)std::min(8150., sr * .0411), (int)std::min(8190., sr * .0437)};
    // distorsion (ampli) y shoegaze: fuzz, vibrato en dos lineas y mucha reverb
    { const float hp = 1 - std::exp(-tp * 120 * isr), lp = 1 - std::exp(-tp * 3900 * isr); const int M = 8191; shoe += ((P(kSound) == 4 ? 1.f : 0.f) - shoe) * .1f;
      for (int i = 0; i < F && i < 8192; ++i) { for (int k = 0; k < 2; ++k) { float x = fx[k][i]; h1[k] += (x - h1[k]) * hp; x = std::tanh((x - h1[k]) * (k ? 9.f : 13.f)) * .42f; l1[k] += (x - l1[k]) * lp; l2[k] += (l1[k] - l2[k]) * lp; }
        L[i] += l2[0] * .62f; R[i] += l2[0] * .62f; cd[cw] = l2[1]; lfo += tp * .42f * isr; if (lfo > tp) lfo -= tp;
        const auto rd = [&](float ms) { const float d = std::min(4000.f, ms * .001f * (float)sr); const int q = (int)d; const float z = d - q; return cd[(cw - q) & M] * (1 - z) + cd[(cw - q - 1) & M] * z; };
        L[i] += .5f * rd(13.f + 3.4f * std::sin(lfo)) + .16f * l2[1]; R[i] += .5f * rd(19.f + 4.2f * std::sin(lfo + 1.7f)) + .16f * l2[1]; cw = (cw + 1) & M; } }
    sEsp += (par[kEsp] / 30.f - sEsp) * .2f; const float fb = .78f + .15f * shoe, wt = (.16f + .16f * shoe) * sEsp; const float tc = par[kBri] > 99.f ? 1.f : 1 - std::exp(-tp * std::min(.45f * (float)sr, 420.f * std::pow(2.f, par[kBri] / 100.f * 5.55f)) * isr), bc = 1 - std::exp(-tp * 190 * isr), bg = std::pow(10.f, (par[kCue] - 50) / 100.f) - 1.f; float pk = 0;
    for (int i = 0; i < F; ++i) { vol += (tgt - vol) * .002f; const float in = (L[i] + R[i]) * .35f; float o[4]; for (int k = 0; k < 4; ++k) { float& z = cb[k][ci[k]]; o[k] = z; z = in + z * fb; if (++ci[k] >= D[k]) ci[k] = 0; }
      const float wl = (o[0] - o[1] + o[2]) * wt, wr = (o[1] - o[2] + o[3]) * wt; float y[2] = {L[i] + wl, R[i] + wr}; for (int c = 0; c < 2; ++c) { bz[c] += (y[c] - bz[c]) * bc; y[c] += bz[c] * bg; t1[c] += (y[c] - t1[c]) * tc; t2[c] += (t1[c] - t2[c]) * tc; y[c] = t2[c]; } L[i] = std::tanh(y[0] * vol * 1.6f); R[i] = std::tanh(y[1] * vol * 1.6f); pk = std::max(pk, std::max(std::fabs(L[i]), std::fabs(R[i]))); }
    { const float dn = std::exp(-(float)F * isr * 6.f), q = std::max(pk * 1000.f, par[kLvl] * dn); par[kLvl] = q < 2 ? 0 : std::floor(q); }
    std::stable_sort(mo, mo + nm, [](const MidiEvent& a, const MidiEvent& b) { return a.frame < b.frame; }); for (int i = 0; i < nm; ++i) if (!writeMidiEvent(mo[i])) break;
  }
  DISTRHO_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR(Acordario)
};
Plugin* createPlugin() { return new Acordario(); }
END_NAMESPACE_DISTRHO
