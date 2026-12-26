# Asc

*Author: nechai*

## Description

Returns an Integer representing the character code corresponding to the first letter in a string.

## Syntax

`${Asc} "String"`\
\
`"String"   ; string argument`\
\
`Stack 1    ; Ascii code`

## Usage

```nsis
 ${Asc} "a" $0 ; returns 97 in $0
 ${Asc} "AA" $0 ; returns 65 in $0
```

## The Function

```nsis
!macro Asc _STRING _RETURN
   Push ${_STRING}
   Call Asc        
   Pop ${_RETURN}
!macroend

!define Asc "!insertmacro Asc"

Function Asc
; Returns an Integer representing the character code corresponding to the first letter in a string.
; 
; Syntax:
; ${Asc} "String" "Return"
; 
; "String"   ; string argument
; "Return"   ; Variable where the ASCII code is returned.
; 
; e.g.
; ${Asc} "a" $0 ; returns 97 in $0
; ${Asc} "AA" $0 ; returns 65 in $0
;

    ; get parameter
    Exch $0 ; CHAR
    Push $1

    System::Call "*(&t1 r0)i.r1"
    System::Call "*$1(&i1 .r0)"
    System::Free $1

    Pop $1
    Exch $0
FunctionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Asc) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Asc)
