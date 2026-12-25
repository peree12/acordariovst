#include "DistrhoUI.hpp"
#include "MidiOut.h"
#include <cstring>
#include <cstdio>
#include <cstdlib>
#include <string>
#include <vector>
#include <map>
START_NAMESPACE_DISTRHO
/* para las pruebas: si existe ACORDARIO_LOG, anota ahi que la ventana cargo */
static void note(const char* t) { if (const char* const f = std::getenv("ACORDARIO_LOG")) if (std::FILE* const h = std::fopen(f, "a")) { std::fprintf(h, "%s\n", t); std::fclose(h); } }
/* La ventana es la misma app web del programa. Aqui solo van los mensajes entre la app y el plugin. */
static std::vector<unsigned char> unb64(const char* s) { std::vector<unsigned char> o; unsigned v = 0; int n = 0; for (; *s; ++s) { const char c = *s; const int x = c >= 'A' && c <= 'Z' ? c - 'A' : c >= 'a' && c <= 'z' ? c - 'a' + 26 : c >= '0' && c <= '9' ? c - '0' + 52 : c == '+' ? 62 : c == '/' ? 63 : -1; if (x < 0) continue; v = v << 6 | (unsigned)x; if ((n += 6) >= 8) { n -= 8; o.push_back((unsigned char)(v >> n & 255)); } } return o; }
class AcordarioUI : public UI {
  std::string ui; float par[kCount] = {}; bool page = false, warned = false; std::string pend;
public:
  AcordarioUI() : UI(DISTRHO_UI_DEFAULT_WIDTH, DISTRHO_UI_DEFAULT_HEIGHT) { const double s = getScaleFactor(); setGeometryConstraints((uint)(760 * s), (uint)(520 * s)); }
protected:
  void parameterChanged(uint32_t i, float x) override { if (i < kCount) par[i] = x; UI::parameterChanged(i, x); }
  void stateChanged(const char* k, const char* x) override { if (std::strcmp(k, "ui")) return; ui = x; if (page) UI::stateChanged(k, x); }
  void uiIdle() override { if (!warned) { warned = true; if (!webReady()) { note("sin ventana"); if (!std::getenv("ACORDARIO_LOG")) noWeb(); } } if (!pend.empty()) { const std::string p = pend; pend.clear(); dragFile(p); evalJS("HOST.dragged()"); } }
  void webMessage(char* m) override {
    if (!std::strcmp(m, "ready")) { page = true; note("ventana lista"); std::string j = "HOST.boot('" + ui + "',["; for (int i = 0; i < kCount; ++i) { j += std::to_string((int)par[i]); j += ','; } j += "])"; evalJS(j.c_str()); return; }
    if (!std::strncmp(m, "nota ", 5)) { note(m + 5); return; }
    if (!std::strncmp(m, "open https://", 13)) { openUrl(m + 5); return; }
    const bool dr = !std::strncmp(m, "drag ", 5); if (!dr && std::strncmp(m, "save ", 5)) return;
    char* const name = m + 5; char* const sep = std::strchr(name, ' '); if (!sep) return; *sep = 0; std::vector<unsigned char> n = unb64(name), d = unb64(sep + 1); std::string f(n.begin(), n.end()), g; for (char c : f) if ((unsigned char)c > 31 && !std::strchr("\\/:*?\"<>|", c)) g += c; if (g.empty()) g = "Acordario"; if (g.size() > 80) g.resize(80); if (d.size() < 14) return;
    const std::string p = saveMidi(d, g + ".mid", dr); if (p.empty()) { evalJS("HOST.saved(0)"); return; } if (dr) pend = p; else { showFile(p); evalJS("HOST.saved(1)"); }
  }
  DISTRHO_DECLARE_NON_COPYABLE_WITH_LEAK_DETECTOR(AcordarioUI)
};
UI* createUI() { return new AcordarioUI(); }
END_NAMESPACE_DISTRHO
