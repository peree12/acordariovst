#include "MidiOut.h"
#include <cstdio>
#ifdef _WIN32
#include <windows.h>
#include <shlobj.h>
#include <ole2.h>
#include <cstring>
static std::wstring W(const std::string& s) { const int n = MultiByteToWideChar(CP_UTF8, 0, s.c_str(), -1, nullptr, 0); std::wstring w(n ? n - 1 : 0, 0); if (n) MultiByteToWideChar(CP_UTF8, 0, s.c_str(), -1, &w[0], n); return w; }
static std::string U(const std::wstring& w) { const int n = WideCharToMultiByte(CP_UTF8, 0, w.c_str(), -1, nullptr, 0, nullptr, nullptr); std::string s(n ? n - 1 : 0, 0); if (n) WideCharToMultiByte(CP_UTF8, 0, w.c_str(), -1, &s[0], n, nullptr, nullptr); return s; }
std::string saveMidi(const std::vector<unsigned char>& d, const std::string& name, bool temp) {
  wchar_t b[MAX_PATH + 2] = {}; if (temp) { if (!GetTempPathW(MAX_PATH, b)) return ""; } else { if (FAILED(SHGetFolderPathW(nullptr, CSIDL_PERSONAL, nullptr, 0, b))) return ""; wcscat(b, L"\\"); }
  std::wstring p = std::wstring(b) + L"Acordario"; CreateDirectoryW(p.c_str(), nullptr); p += L"\\" + W(name);
  FILE* f = _wfopen(p.c_str(), L"wb"); if (!f) return ""; const bool ok = fwrite(d.data(), 1, d.size(), f) == d.size(); fclose(f); return ok ? U(p) : ""; }
struct Source : IDropSource { LONG n = 1;
  HRESULT STDMETHODCALLTYPE QueryInterface(REFIID i, void** o) override { if (IsEqualIID(i, IID_IUnknown) || IsEqualIID(i, IID_IDropSource)) { *o = this; AddRef(); return S_OK; } *o = nullptr; return E_NOINTERFACE; }
  ULONG STDMETHODCALLTYPE AddRef() override { return InterlockedIncrement(&n); } ULONG STDMETHODCALLTYPE Release() override { const LONG r = InterlockedDecrement(&n); if (!r) delete this; return r; } virtual ~Source() {}
  HRESULT STDMETHODCALLTYPE QueryContinueDrag(BOOL esc, DWORD k) override { return esc ? DRAGDROP_S_CANCEL : !(GetAsyncKeyState(VK_LBUTTON) & 0x8000) ? DRAGDROP_S_DROP : S_OK; } HRESULT STDMETHODCALLTYPE GiveFeedback(DWORD) override { return DRAGDROP_S_USEDEFAULTCURSORS; } };
struct Data : IDataObject { LONG n = 1; std::wstring p; explicit Data(const std::wstring& s) : p(s) {} virtual ~Data() {}
  static bool ok(const FORMATETC* f) { return f->cfFormat == CF_HDROP && (f->tymed & TYMED_HGLOBAL) && f->dwAspect == DVASPECT_CONTENT; }
  HRESULT STDMETHODCALLTYPE QueryInterface(REFIID i, void** o) override { if (IsEqualIID(i, IID_IUnknown) || IsEqualIID(i, IID_IDataObject)) { *o = this; AddRef(); return S_OK; } *o = nullptr; return E_NOINTERFACE; }
  ULONG STDMETHODCALLTYPE AddRef() override { return InterlockedIncrement(&n); } ULONG STDMETHODCALLTYPE Release() override { const LONG r = InterlockedDecrement(&n); if (!r) delete this; return r; }
  HRESULT STDMETHODCALLTYPE GetData(FORMATETC* f, STGMEDIUM* m) override { if (!ok(f)) return DV_E_FORMATETC; const size_t by = sizeof(DROPFILES) + (p.size() + 2) * sizeof(wchar_t); HGLOBAL h = GlobalAlloc(GHND, by); if (!h) return E_OUTOFMEMORY; DROPFILES* d = (DROPFILES*)GlobalLock(h); d->pFiles = sizeof(DROPFILES); d->fWide = TRUE; memcpy(d + 1, p.c_str(), p.size() * sizeof(wchar_t)); GlobalUnlock(h); m->tymed = TYMED_HGLOBAL; m->hGlobal = h; m->pUnkForRelease = nullptr; return S_OK; }
  HRESULT STDMETHODCALLTYPE GetDataHere(FORMATETC*, STGMEDIUM*) override { return DATA_E_FORMATETC; } HRESULT STDMETHODCALLTYPE QueryGetData(FORMATETC* f) override { return ok(f) ? S_OK : DV_E_FORMATETC; }
  HRESULT STDMETHODCALLTYPE GetCanonicalFormatEtc(FORMATETC*, FORMATETC* o) override { o->ptd = nullptr; return DATA_S_SAMEFORMATETC; } HRESULT STDMETHODCALLTYPE SetData(FORMATETC*, STGMEDIUM*, BOOL) override { return E_NOTIMPL; }
  HRESULT STDMETHODCALLTYPE EnumFormatEtc(DWORD d, IEnumFORMATETC** o) override { if (d != DATADIR_GET) return E_NOTIMPL; FORMATETC f = {CF_HDROP, nullptr, DVASPECT_CONTENT, -1, TYMED_HGLOBAL}; return SHCreateStdEnumFmtEtc(1, &f, o); }
  HRESULT STDMETHODCALLTYPE DAdvise(FORMATETC*, DWORD, IAdviseSink*, DWORD*) override { return OLE_E_ADVISENOTSUPPORTED; } HRESULT STDMETHODCALLTYPE DUnadvise(DWORD) override { return OLE_E_ADVISENOTSUPPORTED; } HRESULT STDMETHODCALLTYPE EnumDAdvise(IEnumSTATDATA**) override { return OLE_E_ADVISENOTSUPPORTED; } };
void dragFile(const std::string& path) { const HRESULT h = OleInitialize(nullptr); ReleaseCapture(); Data* d = new Data(W(path)); Source* s = new Source; DWORD e = 0; DoDragDrop(d, s, DROPEFFECT_COPY, &e); d->Release(); s->Release(); if (SUCCEEDED(h)) OleUninitialize(); }
void showFile(const std::string& path) { ShellExecuteW(nullptr, L"open", L"explorer.exe", (L"/select,\"" + W(path) + L"\"").c_str(), nullptr, SW_SHOWNORMAL); }
void openUrl(const std::string& u) { ShellExecuteW(nullptr, L"open", W(u).c_str(), nullptr, nullptr, SW_SHOWNORMAL); }
/* distingue entre "no esta instalado" y "esta, pero Windows tardo demasiado" */
static bool hasWeb() { wchar_t v[64]; for (const HKEY h : {HKEY_LOCAL_MACHINE, HKEY_CURRENT_USER}) for (const wchar_t* const p : {L"SOFTWARE\\WOW6432Node\\Microsoft\\EdgeUpdate\\Clients\\{F3017226-FE2A-4495-8BDF-00C3A9A7E4C5}", L"SOFTWARE\\Microsoft\\EdgeUpdate\\Clients\\{F3017226-FE2A-4495-8BDF-00C3A9A7E4C5}"}) { DWORD n = sizeof(v); if (RegGetValueW(h, p, L"pv", RRF_RT_REG_SZ, nullptr, v, &n) == ERROR_SUCCESS && v[0] && wcscmp(v, L"0.0.0.0")) return true; } return false; }
void noWeb() { if (hasWeb()) { MessageBoxW(nullptr, L"La ventana de Acordario tard\u00f3 demasiado en abrir. Ci\u00e9rrala y vuelve a abrirla. Tu progresi\u00f3n sigue guardada en el proyecto.", L"Acordario", MB_ICONINFORMATION); return; } MessageBoxW(nullptr, L"Acordario necesita WebView2 de Microsoft para mostrar su ventana. Casi todos los Windows ya lo traen. Se abrir\u00e1 la p\u00e1gina de Microsoft: descarga \u201cEvergreen Bootstrapper\u201d, inst\u00e1lalo y vuelve a abrir el plugin.\n\nMientras tanto puedes usar Acordario Ligero.", L"Acordario", MB_ICONINFORMATION); openUrl("https://developer.microsoft.com/microsoft-edge/webview2/"); }
#else
#include <cstdlib>
std::string saveMidi(const std::vector<unsigned char>& d, const std::string& name, bool temp) { const char* h = temp ? "/tmp" : std::getenv("HOME"); std::string p = std::string(h ? h : "/tmp") + "/" + name; FILE* f = std::fopen(p.c_str(), "wb"); if (!f) return ""; std::fwrite(d.data(), 1, d.size(), f); std::fclose(f); return p; }
void dragFile(const std::string&) {}
void showFile(const std::string&) {}
void openUrl(const std::string& u) { std::fprintf(stderr, "abrir %s\n", u.c_str()); }
void noWeb() {}
#endif
