# Change Uninstall Log Window Font

*Author: Afrow UK*

## Description

This changes the font of the text in the uninstaller LogWindow.

## Usage

```nsis
!include WinMessages.nsh
Section "Uninstall"
Call un.LogFont

### other uninstall stuff here ###
SectionEnd
```

## The Function

```nsis
Function un.LogFont
Push $R0
Push $R1

  FindWindow $R0 "#32770" "" $HWNDPARENT
  GetDlgItem $R0 $R0 1016
  CreateFont $R1 "Comic Sans Ms" "8" "700"
  SendMessage $R0 ${WM_SETFONT} $R1 0

Pop $R1
Pop $R0
FunctionEnd
```

Thanx Joel for writing this code.

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Change_Uninstall_Log_Window_Font) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Change_Uninstall_Log_Window_Font)
