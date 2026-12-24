Unicode true
SetCompressor /SOLID lzma
!include MUI2.nsh
!include x64.nsh
Name "Acordario 1.5"
!define V "1.5"
OutFile "Acordario-${V}-instalar.exe"
InstallDir "$PROGRAMFILES64\Acordario"
RequestExecutionLevel admin
BrandingText "foco.andrés"
VIProductVersion 1.5.0.0
VIAddVersionKey ProductName "Acordario"
VIAddVersionKey CompanyName "foco.andrés"
VIAddVersionKey FileDescription "Instalador de Acordario"
VIAddVersionKey FileVersion "1.5.0"
VIAddVersionKey LegalCopyright "foco.andrés"
!define MUI_ICON acordario.ico
!define MUI_UNICON acordario.ico
!define MUI_WELCOMEPAGE_TITLE "Instalar Acordario 1.5"
!define MUI_WELCOMEPAGE_TEXT "Acordes, progresiones, letras y solos para tus canciones.$\r$\n$\r$\nSi ya tienes Acordario, esto lo actualiza y tus canciones se quedan.$\r$\nCierra tu DAW antes de seguir.$\r$\n$\r$\nHecho por foco.andrés, focoandres.cl"
!define MUI_FINISHPAGE_RUN
!define MUI_FINISHPAGE_RUN_FUNCTION Abrir
!define MUI_FINISHPAGE_RUN_TEXT "Abrir Acordario"
!define MUI_FINISHPAGE_TEXT "Para el plugin: abre tu DAW, busca plugins nuevos y carga Acordario como instrumento."
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_COMPONENTS
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE Spanish
!define UK "Software\Microsoft\Windows\CurrentVersion\Uninstall\Acordario"
Function .onInit
  ${IfNot} ${RunningX64}
    MessageBox MB_ICONSTOP "Acordario necesita Windows de 64 bits."
    Abort
  ${EndIf}
  SetRegView 64
FunctionEnd
Function un.onInit
  SetRegView 64
FunctionEnd
Function Abrir
  Exec '"$WINDIR\explorer.exe" "$INSTDIR\Acordario.exe"'
FunctionEnd
Section "-base"
  SetShellVarContext all
  SetOutPath $INSTDIR
  nsExec::Exec 'taskkill /IM Acordario.exe'
  Pop $0
  Sleep 1200
  File LEEME.txt LICENCIA-DPF.txt acordario.ico
  WriteUninstaller "$INSTDIR\Desinstalar.exe"
  WriteRegStr HKLM "${UK}" DisplayName "Acordario"
  WriteRegStr HKLM "${UK}" DisplayIcon "$INSTDIR\acordario.ico"
  WriteRegStr HKLM "${UK}" DisplayVersion "1.5"
  WriteRegStr HKLM "${UK}" Publisher "foco.andrés"
  WriteRegStr HKLM "${UK}" UninstallString '"$INSTDIR\Desinstalar.exe"'
SectionEnd
Section "Programa para el PC" S1
  SetShellVarContext all
  SetOutPath $INSTDIR
  RMDir /r "$INSTDIR\resources\app"
  File /r programa/*
  CreateShortcut "$SMPROGRAMS\Acordario.lnk" "$INSTDIR\Acordario.exe" "" "$INSTDIR\acordario.ico"
  CreateShortcut "$DESKTOP\Acordario.lnk" "$INSTDIR\Acordario.exe" "" "$INSTDIR\acordario.ico"
SectionEnd
Section "Plugin VST3 para tu DAW" S2
  RMDir /r "$COMMONFILES64\VST3\Acordario.vst3"
  SetOutPath "$COMMONFILES64\VST3"
  File /r Acordario.vst3
  ; la ventana del plugin usa WebView2, que ya viene en Windows 11 y casi todos los Windows 10
  SetRegView 32
  ReadRegStr $0 HKLM "SOFTWARE\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}" "pv"
  ${If} $0 == ""
    ReadRegStr $0 HKCU "Software\Microsoft\EdgeUpdate\Clients\{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}" "pv"
  ${EndIf}
  SetRegView 64
  ${If} $0 == ""
    MessageBox MB_YESNO|MB_ICONINFORMATION "Para ver la ventana del plugin falta WebView2, un componente gratis de Microsoft. ¿Abrir la página para descargarlo?" /SD IDNO IDNO +2
    ExecShell "open" "https://developer.microsoft.com/microsoft-edge/webview2/"
  ${EndIf}
SectionEnd
Section "Plugin Ligero, más liviano" S3
  RMDir /r "$COMMONFILES64\VST3\Acordario Ligero.vst3"
  SetOutPath "$COMMONFILES64\VST3"
  File /r "Acordario Ligero.vst3"
SectionEnd
LangString D1 ${LANG_SPANISH} "La app completa. Funciona sin internet."
LangString D3 ${LANG_SPANISH} "El plugin de la versión 1.0. Abre tus proyectos viejos y sirve en computadores lentos."
LangString D2 ${LANG_SPANISH} "La misma app completa dentro de tu DAW. Para FL Studio, Ableton Live, Reaper, Cubase, Studio One y otros DAW con VST3."
!insertmacro MUI_FUNCTION_DESCRIPTION_BEGIN
  !insertmacro MUI_DESCRIPTION_TEXT ${S1} $(D1)
  !insertmacro MUI_DESCRIPTION_TEXT ${S2} $(D2)
  !insertmacro MUI_DESCRIPTION_TEXT ${S3} $(D3)
!insertmacro MUI_FUNCTION_DESCRIPTION_END
Section Uninstall
  SetShellVarContext all
  RMDir /r "$COMMONFILES64\VST3\Acordario.vst3"
  RMDir /r "$COMMONFILES64\VST3\Acordario Ligero.vst3"
  Delete "$SMPROGRAMS\Acordario.lnk"
  Delete "$DESKTOP\Acordario.lnk"
  RMDir /r "$INSTDIR\resources"
  RMDir /r "$INSTDIR\locales"
  Delete "$INSTDIR\*.pak"
  Delete "$INSTDIR\*.dll"
  Delete "$INSTDIR\*.bin"
  Delete "$INSTDIR\*.dat"
  Delete "$INSTDIR\*.json"
  Delete "$INSTDIR\Acordario.exe"
  Delete "$INSTDIR\LICENSE*"
  Delete "$INSTDIR\LICENCIA-DPF.txt"
  Delete "$INSTDIR\LEEME.txt"
  Delete "$INSTDIR\version"
  Delete "$INSTDIR\acordario.ico"
  Delete "$INSTDIR\Desinstalar.exe"
  RMDir "$INSTDIR"
  DeleteRegKey HKLM "${UK}"
SectionEnd
