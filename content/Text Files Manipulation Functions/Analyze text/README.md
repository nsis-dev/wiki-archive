# Analyze text

*Author: Jan*

## Description

A function that analyzes every word from a sequence of words (i.e. a sentence). To give a scenario for using this, think of an InstallOptions page, where the user can specify extensions the installed application should be associated with. The example script below reads the file-types from a sequence of extensions seperated by spaces.

## The Script

```nsis
OutFile "AnalyzeWords.exe"
ShowInstDetails show

;Includes
  !include "WordFunc.nsh"
  !insertmacro WordFind
  !insertmacro WordFind2X

;Section
Section
  StrCpy $0 "EXE TXT BMP JPG" ;input
  DetailPrint "The input-string '$0' consists of:"

 Loop:
  Sleep 1000
  ${WordFind} $0 " " "+1" $1
  Detailprint "'$1'" ;replace with your function

  ${WordFind2X} $0 $1 " " "-1}}" $0
  StrCmp $0 $1 End Loop

 End:
SectionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Analyze_text) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Analyze_text)
