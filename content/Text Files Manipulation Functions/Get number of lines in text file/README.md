# Get number of lines in text file

*Author: Afrow UK*

## Description

I used this to show % complete for reading stats from a file.

## Usage

```nsis
Push [filename] ;text file
 Call LineCount
Pop $R0
```

$R0 = lines in file

## The Function

```nsis
Function LineCount
Exch $R0
Push $R1
Push $R2
 FileOpen $R0 $R0 r
loop:
 ClearErrors
 FileRead $R0 $R1
 IfErrors +3
  IntOp $R2 $R2 + 1
Goto loop
 FileClose $R0
 StrCpy $R0 $R2
Pop $R2
Pop $R1
Exch $R0
FunctionEnd
```

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Get_number_of_lines_in_text_file) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_number_of_lines_in_text_file)
