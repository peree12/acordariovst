#ifndef DISTRHO_PLUGIN_INFO_H_INCLUDED
#define DISTRHO_PLUGIN_INFO_H_INCLUDED

#define DISTRHO_PLUGIN_BRAND   "foco.andres"
#define DISTRHO_PLUGIN_NAME    "Acordario Ligero"
#define DISTRHO_PLUGIN_URI     "https://focoandres.cl/acordario"
#define DISTRHO_PLUGIN_CLAP_ID "cl.focoandres.acordario"
#define DISTRHO_PLUGIN_BRAND_ID  Foco
#define DISTRHO_PLUGIN_UNIQUE_ID Acrd
#define DISTRHO_PLUGIN_HAS_UI 1
#define DISTRHO_PLUGIN_IS_RT_SAFE 1
#define DISTRHO_PLUGIN_IS_SYNTH 1
#define DISTRHO_PLUGIN_NUM_INPUTS 0
#define DISTRHO_PLUGIN_NUM_OUTPUTS 2
#define DISTRHO_PLUGIN_WANT_MIDI_INPUT 1
#define DISTRHO_PLUGIN_WANT_MIDI_OUTPUT 1
#define DISTRHO_PLUGIN_WANT_TIMEPOS 1
#define DISTRHO_PLUGIN_VST3_CATEGORIES "Instrument|Synth"
#define DISTRHO_PLUGIN_CLAP_FEATURES "instrument", "synthesizer", "stereo"
#define DISTRHO_UI_USE_NANOVG 1
#define DISTRHO_UI_USER_RESIZABLE 1
#define DISTRHO_UI_DEFAULT_WIDTH 900
#define DISTRHO_UI_DEFAULT_HEIGHT 628
enum Par { kKey, kScale, kRich, kRhythm, kSound, kPlay, kFollow, kSafe, kVol, kS1, kS2, kS3, kS4, kHear, kEsp, kBri, kCue, kHum, kSw, kCur, kTrig, kLast, kLvl, kCount };
#endif
