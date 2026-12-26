# Change Log Window Font

*Author: Afrow UK*

## Description

Here is a function to change the installer LogWindow font.

## Usage (Modern UI)

```nsis
!include WinMessages.nsh
!define MUI_PAGE_CUSTOMFUNCTION_SHOW LogFont
```

## Usage (Normal)

```nsis
!include WinMessages.nsh
Page instfiles "" LogFont
```

## The Function

```nsis
Function LogFont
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

Thanks Joel for writing this final code.

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Change_Log_Window_Font) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Change_Log_Window_Font)
