#pragma once
#include <vector>
#include <cstdlib>
#include <cstdint>
#include <algorithm>
/* Lo que la app le pide tocar al motor. Texto: id|bpm|largo|repite|desde|sonido|escala|acordes|eventos
   acordes: "60.64.67,62.65.69"   eventos: "t.d.nota.fuerza.sonido.retraso,..." con t y d en 1/960 de tiempo y retraso en ms */
struct Ev { double t, d; int off, m; float v; int k; };
struct Seq {
  int id = 0, snd = 0, mask = 4095; double bpm = 110, len = 0, from = 0; bool loop = true; std::vector<std::vector<int>> pads; std::vector<Ev> ev;
  static Seq* parse(const char* s) {
    if (!s || !*s) return nullptr; Seq* q = new Seq; char* e = nullptr; const auto num = [&]() { const long x = std::strtol(s, &e, 10); if (e == s) return 0L; s = e; return x; }; const auto bar = [&]() { while (*s && *s != '|') ++s; if (*s) ++s; };
    q->id = (int)num(); bar(); q->bpm = std::max(20L, std::min(400L, num())); bar(); q->len = num() / 960.; bar(); q->loop = num() != 0; bar(); q->from = num() / 960.; bar(); q->snd = (int)std::max(0L, std::min(8L, num())); bar(); q->mask = (int)num() & 4095; bar();
    std::vector<int> p; while (*s && *s != '|') { const long n = num(); if (n >= 0 && n < 128 && p.size() < 12) p.push_back((int)n); if (*s == ',' || *s == '|' || !*s) { if (!p.empty() && q->pads.size() < 64) q->pads.push_back(p); p.clear(); } if (*s && *s != '|') ++s; } if (*s) ++s;
    while (*s && q->ev.size() < 60000) { long f[6] = {}; for (int i = 0; i < 6; ++i) { const char* const s0 = s; f[i] = num(); if (s == s0) break; if (*s == '.') ++s; else break; }
      Ev x; x.t = f[0] / 960.; x.d = f[1] / 960.; x.m = (int)f[2]; x.v = std::max(0L, std::min(127L, f[3])) / 127.f; x.k = (int)f[4]; x.off = (int)std::max(0L, std::min(500L, f[5])); if (x.m >= 0 && x.m < 128 && x.k >= 0 && x.k < 14 && x.t >= 0) q->ev.push_back(x); while (*s && *s != ',') ++s; if (*s) ++s; }
    std::stable_sort(q->ev.begin(), q->ev.end(), [](const Ev& a, const Ev& b) { return a.t < b.t; }); if (q->len < .25) q->len = .25; return q; }
};
/* entrega sin bloquear el audio: el hilo de sonido toma lo nuevo y devuelve lo viejo para que lo borre otro hilo */
#include <atomic>
struct Slot { std::atomic<Seq*> in{nullptr}, out{nullptr}; Seq* cur = nullptr; void push(Seq* s) { delete in.exchange(s); delete out.exchange(nullptr); } bool take() { if (!in.load(std::memory_order_relaxed) || out.load()) return false; Seq* const n = in.exchange(nullptr); if (!n) return false; out.store(cur); cur = n; return true; } ~Slot() { delete in.load(); delete out.load(); delete cur; } };
