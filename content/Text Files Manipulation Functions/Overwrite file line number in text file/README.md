# Overwrite file line number in text file

*Author: Afrow UK*

## Description

This function overwrites an existing line in a text file with a specified string.

## Usage

```nsis
Push hello
Push 24
Push "$INSTDIR\file.txt"
Call WriteToFileLine2
```

## The Function

```nsis
Function WriteToFileLine2
Exch $0 ;file
Exch
Exch $1 ;line number
Exch 2
Exch $2 ;string to write
Exch 2
Push $3
Push $4
Push $5
Push $6
Push $7

 GetTempFileName $7
 FileOpen $4 $0 r
 FileOpen $5 $7 w
 StrCpy $3 0

Loop:
ClearErrors
FileRead $4 $6
IfErrors Exit
 IntOp $3 $3 + 1
 StrCmp $3 $1 0 +3
FileWrite $5 "$2$\r$\n"
Goto Loop
FileWrite $5 $6
Goto Loop
Exit:

 FileClose $5
 FileClose $4

SetDetailsPrint none
Delete $0
Rename $7 $0
SetDetailsPrint both

Pop $7
Pop $6
Pop $5
Pop $4
Pop $3
Pop $2
Pop $1
Pop $0
FunctionEnd
```

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Overwrite_file_line_number_in_text_file) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Overwrite_file_line_number_in_text_file)
