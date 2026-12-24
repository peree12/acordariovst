#ifndef DISTRHO_PLUGIN_INFO_H_INCLUDED
#define DISTRHO_PLUGIN_INFO_H_INCLUDED
#define ACORDARIO_VERSION "1.5.0"
#define DISTRHO_PLUGIN_BRAND   "foco.andres"
#define DISTRHO_PLUGIN_NAME    "Acordario"
#define DISTRHO_PLUGIN_URI     "https://focoandres.cl/acordario/completo"
#define DISTRHO_PLUGIN_CLAP_ID "cl.focoandres.acordario.completo"
#define DISTRHO_PLUGIN_BRAND_ID  Foco
#define DISTRHO_PLUGIN_UNIQUE_ID Acr2
#define DISTRHO_PLUGIN_HAS_UI 1
#define DISTRHO_PLUGIN_IS_RT_SAFE 1
#define DISTRHO_PLUGIN_IS_SYNTH 1
#define DISTRHO_PLUGIN_NUM_INPUTS 0
#define DISTRHO_PLUGIN_NUM_OUTPUTS 2
#define DISTRHO_PLUGIN_WANT_MIDI_INPUT 1
#define DISTRHO_PLUGIN_WANT_MIDI_OUTPUT 1
#define DISTRHO_PLUGIN_WANT_TIMEPOS 1
#define DISTRHO_PLUGIN_WANT_STATE 1
#define DISTRHO_PLUGIN_WANT_FULL_STATE 1
#define DISTRHO_PLUGIN_VST3_CATEGORIES "Instrument|Synth"
#define DISTRHO_UI_FILE_BROWSER 0
#define DISTRHO_UI_USE_WEB_VIEW 1
#define DISTRHO_UI_USER_RESIZABLE 1
#define DISTRHO_UI_DEFAULT_WIDTH 1240
#define DISTRHO_UI_DEFAULT_HEIGHT 780
/* el orden no se cambia: los proyectos guardados dependen de el */
enum Par { kPlay, kFollow, kSafe, kVol, kEsp, kBri, kCue, kHum, kPos, kLvl, kHost, kCount };
#endif
