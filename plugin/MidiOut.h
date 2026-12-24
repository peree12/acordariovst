#pragma once
#include <string>
#include <vector>
std::string saveMidi(const std::vector<unsigned char>& d, const std::string& name, bool temp);  // devuelve la ruta
void dragFile(const std::string& path);                                                          // arrastre del sistema hacia el DAW

void showFile(const std::string& path);
void openUrl(const std::string& url);
void noWeb();
