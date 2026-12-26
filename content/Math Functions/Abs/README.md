# Abs

*Author: Lloigor*

A very simple macro to get an integer's absolute value.

```nsis
!define Abs "!insertmacro _Abs"
!macro _Abs _RetVal_ _Value_
   IntOp ${_RetVal_} ${_Value_} & 0x7FFFFFFFFFFFFFFF
!macroend
```

Usage:

```nsis
StrCpy $0 -40
${ABS} $0 $0  ; $0 = 40
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Abs) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Abs)
