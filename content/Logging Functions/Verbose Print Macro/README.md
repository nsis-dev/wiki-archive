# Verbose Print Macro

*Author: Zinthose*

## Description

Very simple macro to "[DetailPrint](http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.14.3)" if "VERBOSE" is defined. You could also easily modify this perform debugging if "DEBUG" is defined.

## Usage

### Example

```nsis
!define VERBOSE

!include VerbosePrint.nsh

OutFile VerboseTest.exe
ShowInstDetails show

Section -Test
   ${VerbosePrint} 'This message will only print if VERBOSE is defined.'
SectionEnd
```

## Macro Source

I wrapped it in an NSH file but you can easily copy and paste it into your scripts.

```nsis
; -----------------------------
;       VerbosePrint.nsh
; -----------------------------
;
; Very simple macro to "DetailPrint" if "VERBOSE" is defined.
;
; Useage:
/*
    !define VERBOSE

    !include VerbosePrint.nsh

    OutFile VerboseTest.exe
    ShowInstDetails show

    Section -Test
        ${VerbosePrint} 'This message will only print if VERBOSE is defined.'
    SectionEnd
*/


!ifndef VerbosePrint
    !define VerbosePrint "!insertmacro VerbosePrint"
    !ifmacrondef VerbosePrint
        !Macro VerbosePrint MESSAGE
            !ifdef VERBOSE
                   DetailPrint `${MESSAGE}`
            !endif
        !macroend
    !endif
!endif ; VerbosePrint
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Verbose_Print_Macro) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Verbose_Print_Macro)
