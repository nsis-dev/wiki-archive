# Read from text file line number

*Author: Afrow UK*

## Description

This is a simple script that outputs whatever text is on the inputted line number.

## Usage

```nsis
Push 23 ;line number to read from
Push "$INSTDIR\file.txt" ;text file to read
 Call ReadFileLine
Pop $0 ;output string (read from file.txt)
```

## The Script

```nsis
Function ReadFileLine
Exch $0 ;file
Exch
Exch $1 ;line number
Push $2
Push $3

  FileOpen $2 $0 r
 StrCpy $3 0

Loop:
 IntOp $3 $3 + 1
  ClearErrors
  FileRead $2 $0
  IfErrors +2
 StrCmp $3 $1 0 loop
  FileClose $2

Pop $3
Pop $2
Pop $1
Exch $0
FunctionEnd
```

-Stu (Afrow UK)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Read_from_text_file_line_number) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Read_from_text_file_line_number)
