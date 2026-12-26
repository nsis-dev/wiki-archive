# Trim quotes

*Author: Afrow UK*

## Description

Trims single leading and trailing double quotes (").

## The Function

```nsis
Function TrimQuotes
Exch $R0
Push $R1

  StrCpy $R1 $R0 1
  StrCmp $R1 `"` 0 +2
    StrCpy $R0 $R0 `` 1
  StrCpy $R1 $R0 1 -1
  StrCmp $R1 `"` 0 +2
    StrCpy $R0 $R0 -1

Pop $R1
Exch $R0
FunctionEnd

!macro _TrimQuotes Input Output
  Push `${Input}`
  Call TrimQuotes
  Pop ${Output}
!macroend
!define TrimQuotes `!insertmacro _TrimQuotes`
```

## Usage

```nsis
StrCpy $0 `"blah"`
${TrimQuotes} $0 $0
DetailPrint $0
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Trim_quotes) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Trim_quotes)
