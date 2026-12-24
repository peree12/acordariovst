#pragma once
#include <cstdio>
#include <cstring>
#include <cmath>
#include <algorithm>
// Teoria compartida por el sonido y la pantalla.
namespace T {
static const int ST[4][7] = {{0,2,4,5,7,9,11},{0,2,3,5,7,8,10},{0,2,3,5,7,9,10},{0,2,4,5,7,9,10}};
static const char* const SCN[4] = {"Mayor","Menor","D\xc3\xb3rica","Mixolidia"};
static const char* const RICH[4] = {"Simples","maj7, m7, 7","Novenas","add9 y sus"};
static const char* const RHY[11] = {"Largo","Pulso","Arpegio","Rasgueo","Bossa","Lo-fi","Muro","Punk","House","Contratiempo","Dembow"};
static const char* const SND[7] = {"Piano","Guitarra","G. el\xc3\xa9""ctrica","Distorsi\xc3\xb3n","Shoegaze","P. el\xc3\xa9""ctrico","Pad"};
enum { FAM = 7, ALL = 12, EMPTY = 12 };
struct Hit { float at; int what; float dur, vel; };   // what: -1 todo, -2 rasgueo arriba, 0..3 una nota
struct Chord { int root, n, iv[5], fun; char name[24]; };   // fun: 0 casa 1 paseo 2 tension 3 color
inline int md(int a, int m = 12) { return ((a % m) + m) % m; }
struct Col { int r; int k; };                                // k: 0 mayor 1 menor 2 dominante 3 disminuido
static const Col CM[5] = {{5,1},{10,0},{4,2},{8,0},{2,2}}, Cm[5] = {{7,2},{5,0},{1,0},{0,0},{11,3}};
inline bool flats(int key, int sc) { static const int off[4] = {0,3,10,5}; const int m = md(key + off[sc]); return m == 5 || m == 10 || m == 3 || m == 8 || m == 1; }
inline const char* note(int pc, bool f) { static const char* const S[] = {"C","C#","D","D#","E","F","F#","G","G#","A","A#","B"}, * const F[] = {"C","Db","D","Eb","E","F","Gb","G","Ab","A","Bb","B"}; return f ? F[md(pc)] : S[md(pc)]; }
// tipos propios de un acorde: valor = grado + 16 * tipo (0 = el que mande el ajuste general)
struct Ty { const char* s; int n, iv[5]; };
static const Ty TY[23] = {{"",0,{}},{"",3,{0,4,7}},{"maj7",4,{0,4,7,11}},{"add9",4,{0,4,7,14}},{"maj9",5,{0,4,7,11,14}},{"6",4,{0,4,7,9}},{"sus2",3,{0,2,7}},{"sus4",3,{0,5,7}},{"m",3,{0,3,7}},{"m7",4,{0,3,7,10}},{"madd9",4,{0,3,7,14}},{"m9",5,{0,3,7,10,14}},{"m6",4,{0,3,7,9}},{"m11",5,{0,3,7,10,17}},{"7",4,{0,4,7,10}},{"9",5,{0,4,7,10,14}},{"13",5,{0,4,10,14,21}},{"7sus4",4,{0,5,7,10}},{"7b9",5,{0,4,7,10,13}},{"dim",3,{0,3,6}},{"m7b5",4,{0,3,6,10}},{"dim7",4,{0,3,6,9}},{"6/9",5,{0,4,7,9,14}}};
static const int TL[4][8] = {{2,4,3,5,22,6,7,1},{9,11,10,13,12,6,7,8},{14,15,16,17,18,3,7,1},{20,21,19,0,0,0,0,0}};
inline Chord make(int key, int sc, int rich0, int val) {
  const int idx = val & 15, ty = val >> 4;
  const bool air = rich0 == 3; const int rich = air ? 0 : rich0;
  Chord c; const int* st = ST[sc]; const bool mi = st[2] == 3; bool f = flats(key, sc);
  if (idx < FAM) {
    const int r = st[idx]; c.root = md(key + r); c.n = 0;
    for (int k = 0; k < 3 + rich; ++k) { const int d = idx + k * 2, v = st[d % 7] + 12 * (d / 7) - r; if (k == 4 && v == 13) break; c.iv[c.n++] = v; }
    static const int M[7] = {0,1,0,1,2,0,2}, N[7] = {0,1,0,1,2,1,2}; c.fun = (mi ? N : M)[idx]; if (sc == 3 && idx == 6) c.fun = 1;
  } else {
    const Col k = (mi ? Cm : CM)[idx - FAM]; c.root = md(key + k.r); c.fun = (mi && idx == FAM) ? 2 : 3;
    static const int B[4][5] = {{0,4,7,11,14},{0,3,7,9,14},{0,4,7,10,14},{0,3,6,9,0}};
    c.n = k.k == 3 ? 3 + (rich > 0) : k.k == 2 ? 4 + (rich > 1 && !mi) : 3 + rich;
    for (int i = 0; i < c.n; ++i) c.iv[i] = B[k.k][i];
    if (k.k == 0 && (k.r == 10 || k.r == 8 || k.r == 1)) f = true;
  }
  if (air && c.iv[2] == 7) { if (c.fun == 2 && c.iv[1] == 4) { c.iv[1] = 5; c.iv[3] = 10; c.n = 4; } else if (c.n == 3) { bool ok = idx >= FAM; for (int k = 0; k < 7; ++k) if (md(key + st[k]) == md(c.root + 2)) ok = true; if (ok) { c.iv[3] = 14; c.n = 4; } else { c.iv[3] = c.iv[1] == 3 ? 10 : 11; c.n = 4; } } }
  const int t = c.iv[1], q = c.iv[2], s = c.n > 3 ? c.iv[3] : 0; const bool n9 = c.n > 4; const char* x = "";
  if (t == 5) x = s == 10 ? "7sus4" : "sus4"; else if (s == 14) x = t == 3 ? "madd9" : "add9"; else
if (t == 4) x = q == 8 ? "+" : s == 11 ? (n9 ? "maj9" : "maj7") : s == 10 ? (n9 ? "9" : "7") : "";
  else x = q == 6 ? (s == 9 ? "dim7" : s == 10 ? "m7b5" : "dim") : s == 10 ? (n9 ? "m9" : "m7") : s == 9 ? (n9 ? "m6/9" : "m6") : "m";
  if (ty > 0 && ty < 23) { c.n = TY[ty].n; for (int i = 0; i < c.n; ++i) c.iv[i] = TY[ty].iv[i]; x = TY[ty].s; }
  std::snprintf(c.name, sizeof c.name, "%s%s", note(c.root, f), x); return c;
}
inline int family4(int key, int sc, int val) { const Chord c = make(key, sc, 0, val & 15); return c.iv[2] == 6 ? 3 : c.iv[1] == 3 ? 1 : c.fun == 2 || ((val & 15) >= FAM && (val & 15) != 8 && (val & 15) != 10 && make(key, sc, 1, val & 15).iv[3] == 10) ? 2 : 0; }
// bajo + mano derecha en posicion cercana. Devuelve cantidad de notas; out[0] es el bajo.
inline int voice(const Chord& c, int* out) {
  out[0] = 36 + c.root + (c.root < 4 ? 12 : 0); int p[5], n = 0; for (int i = c.n > 4 ? 1 : 0; i < c.n; ++i) p[n++] = md(c.root + c.iv[i]);
  std::sort(p, p + n); float best = 1e9f;
  for (int k = 0; k < n; ++k) for (int o = 48; o <= 60; o += 12) { int v[5], last = -1, sum = 0; for (int i = 0; i < n; ++i) { int m = o + p[(k + i) % n]; while (m <= last) m += 12; v[i] = last = m; sum += m; } const float d = std::fabs((float)sum / n - 64.f); if (d < best) { best = d; for (int i = 0; i < n; ++i) out[1 + i] = v[i]; } }
  return n + 1;
}
static const Hit R0[] = {{0,-1,4,.8f}}, R1[] = {{0,-1,.42f,.85f},{.5f,-1,.4f,.5f},{1,-1,.42f,.75f},{1.5f,-1,.4f,.5f},{2,-1,.42f,.85f},{2.5f,-1,.4f,.5f},{3,-1,.42f,.75f},{3.5f,-1,.4f,.5f}},
  R2[] = {{0,0,1.2f,.8f},{.5f,1,1.2f,.6f},{1,2,1.2f,.6f},{1.5f,3,1.2f,.65f},{2,2,1.2f,.75f},{2.5f,1,1.2f,.6f},{3,2,1.2f,.6f},{3.5f,3,1.2f,.6f}},
  R3[] = {{0,-1,.95f,.88f},{1,-1,.5f,.7f},{1.5f,-2,.9f,.6f},{2.5f,-2,.5f,.65f},{3,-1,.5f,.75f},{3.5f,-2,.5f,.6f}}, R4[] = {{0,-1,.7f,.7f},{1,-1,.4f,.6f},{1.5f,-1,.9f,.65f},{3,-1,.4f,.6f},{3.5f,-1,.4f,.55f}}, R5[] = {{0,-1,1.8f,.75f},{2.6f,-1,1.2f,.55f}};
static const Hit R6[] = {{0,-1,1.1f,.95f},{1,-1,.6f,.8f},{1.5f,-2,.6f,.72f},{2,-1,1.1f,.9f},{3,-1,.6f,.8f},{3.5f,-2,.55f,.72f}}, R7[] = {{0,-1,.47f,.95f},{.5f,-1,.47f,.75f},{1,-1,.47f,.9f},{1.5f,-1,.47f,.75f},{2,-1,.47f,.95f},{2.5f,-1,.47f,.75f},{3,-1,.47f,.9f},{3.5f,-1,.47f,.75f}},
  R8[] = {{0,-1,.4f,.8f},{.75f,-1,.4f,.7f},{1.5f,-1,.6f,.75f},{2.5f,-1,.4f,.7f},{3.25f,-1,.5f,.72f}}, R9[] = {{.5f,-1,.22f,.8f},{1.5f,-1,.22f,.8f},{2.5f,-1,.22f,.8f},{3.5f,-1,.22f,.8f}}, R10[] = {{0,-1,.7f,.8f},{.75f,-1,.6f,.65f},{1.5f,-1,.4f,.7f},{2,-1,.7f,.75f},{2.75f,-1,.6f,.65f},{3.5f,-1,.4f,.7f}};
static const struct { const Hit* h; int n; } RH[11] = {{R0,1},{R1,8},{R2,8},{R3,6},{R4,5},{R5,2},{R6,6},{R7,8},{R8,5},{R9,4},{R10,6}};

// posicion de guitarra: raiz en la cuerda 6 o 5 y notas del acorde dentro de cuatro trastes
inline int gvoice(const Chord& c, int* out) {
  static const int S[6] = {40,45,50,55,59,64}; int s0 = 0, p = md(c.root - 40); if (p > 7) { s0 = 1; p = md(c.root - 45); } bool have[12] = {}, is[12] = {}; for (int i = 0; i < c.n; ++i) is[md(c.root + c.iv[i])] = true;
  int n = 0; out[n++] = S[s0] + p; have[c.root] = true;
  for (int s = s0 + 1; s < 6; ++s) { int best = -1, bs = 99; for (int f = p > 0 ? p - 1 : 0; f <= p + 3; ++f) { const int pc = md(S[s] + f); if (!is[pc]) continue; const int sc = (have[pc] ? 6 : 0) + std::abs(f - p) + (f < p ? 2 : 0); if (sc < bs) { bs = sc; best = f; } } if (best >= 0) { out[n++] = S[s] + best; have[md(S[s] + best)] = true; } }
  return n;
}
inline int notes(const Chord& c, int snd, int* out) { return snd >= 1 && snd <= 4 ? gvoice(c, out) : voice(c, out); }
// generos: escala, tipo de acordes, ritmo, sonido y dos progresiones (0-6 familia, 7-11 color)
struct Genre { const char* n; int sc, rich, rh, snd; int p[2][4]; };
static const Genre GEN[30] = {{"Shoegaze",0,3,6,4,{{0,3,5,4},{3,0,2,7}}},{"Dream pop",0,1,0,4,{{0,5,3,4},{0,3,0,7}}},{"Blackgaze",1,1,7,4,{{0,5,2,6},{5,6,0,4}}},{"Slowcore",0,3,0,2,{{0,3,5,3},{5,3,0,4}}},{"Post-rock",0,3,2,4,{{0,5,3,4},{3,0,5,4}}},{"Indie rock",0,3,3,2,{{0,5,3,4},{0,2,3,7}}},
  {"Indie triste",1,1,2,1,{{0,3,5,4},{0,5,2,6}}},{"Indie folk",0,3,2,1,{{0,3,5,4},{0,5,3,0}}},{"Midwest emo",0,2,2,2,{{0,3,5,4},{3,4,2,5}}},{"Bedroom pop",0,1,5,2,{{3,2,1,0},{0,9,5,7}}},{"Jangle pop",0,3,2,2,{{0,5,3,4},{3,4,5,0}}},{"Post-punk",1,0,1,2,{{0,2,6,3},{0,5,3,4}}},
  {"Grunge",1,0,3,3,{{0,3,2,5},{0,2,6,3}}},{"Punk",0,0,7,3,{{0,3,4,3},{0,4,5,3}}},{"Metal",1,0,7,3,{{0,5,6,0},{0,9,0,6}}},{"Pop",0,1,1,0,{{0,4,5,3},{5,3,0,4}}},{"Synthpop",1,1,8,5,{{0,5,2,6},{5,6,0,0}}},{"City pop",0,2,8,5,{{3,9,5,0},{3,4,2,5}}},
  {"Jazz",0,2,4,0,{{1,4,0,5},{0,5,1,4}}},{"Jazz menor",1,2,4,0,{{1,7,0,0},{0,3,1,7}}},{"Bossa nova",0,2,4,1,{{0,11,1,4},{0,7,0,5}}},{"Neo-soul",1,2,5,5,{{5,7,0,3},{3,8,2,5}}},{"R&B",1,2,5,5,{{5,4,0,3},{3,4,5,0}}},{"Funk",2,2,8,2,{{0,3,0,3},{0,3,2,3}}},
  {"Lo-fi hip hop",1,2,5,5,{{3,6,2,5},{0,5,3,7}}},{"House",1,1,8,0,{{0,2,3,6},{3,0,5,6}}},{"Reggaet\xc3\xb3n",1,1,10,5,{{0,5,2,6},{0,3,5,7}}},{"Reggae",0,0,9,2,{{0,3,0,4},{0,5,3,4}}},{"Bolero",1,1,4,1,{{0,3,7,0},{0,6,5,7}}},{"Ambient",0,2,0,6,{{0,2,3,0},{3,0,5,3}}}};
// tecla de la mitad izquierda -> acorde. Blancas: familia. Negras: color.
inline int keyToChord(int note) { static const int M[12] = {0,7,1,8,2,3,9,4,10,5,11,6}; return M[md(note)]; }
inline int chordToKey(int idx) { for (int i = 0; i < 12; ++i) if (keyToChord(i) == idx) return 48 + i; return 48; }
inline int snap(int note, int key, int sc) { for (int d = 0; d < 3; ++d) for (int s = -1; s <= 1; s += 2) for (int i = 0; i < 7; ++i) if (md(note + s * d - key) == ST[sc][i]) return note + s * d; return note; }
}
