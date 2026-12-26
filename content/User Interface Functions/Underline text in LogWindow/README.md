# Underline text in LogWindow

*Author: Afrow UK*

## Description

This function will underline text with a specified character (uses "=" as default) Use Fixedsys for the LogWindow font, so that each character is evenly spaced. (To set the LogWindow font to Fixedsys, use the function [Change Log Window Font](../Change%20Log%20Window%20Font/README.md))

## Usage

```nsis
  Push [string] ;string to underline
  Call UnderlineText
```

## The Function

```nsis
Function UnderlineText
  Exch $0
  Push $1
  Push $2
  Push $3

  DetailPrint "$0"

  StrLen $2 $0
  StrCpy $1 "=" #("=" is underline character)

  loop:
  StrCpy $1 "$1=" #underline text ("=" is underline character)
  StrLen $3 $1
  StrCmp $3 $2 done loop
  done:

  DetailPrint "$1"

  Pop $3
  Pop $2
  Pop $1
  Pop $0
FunctionEnd
```

Originally wrote for my D-Day Stats Logger v1.00

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Underline_text_in_LogWindow) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Underline_text_in_LogWindow)
