# Fifa 2004 Language Detection

*Author: VegetaSan*

## The Script

```nsis
; Made By VegetaSan :)
; Don't forget...  fire.prohosting.com/vesan
; If it doens't work then you don't have Fifa 2004 on your computer

OutFile "Fifa 2004 Language.exe"
Name "Fifa 2004 Language"
Caption "Fifa 2004 Language"
XPStyle "on"

Function .onInit
ReadRegStr $0 HKLM "SOFTWARE\EA SPORTS\FIFA 2004" "Language"
StrCpy $1 $0 4 3
MessageBox MB_OK "Fifa 2004 Language : $0" 
Quit
FunctionEnd

Section "-boo"
;
SectionEnd

;rest of script
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Fifa_2004_Language_Detection) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Fifa_2004_Language_Detection)
