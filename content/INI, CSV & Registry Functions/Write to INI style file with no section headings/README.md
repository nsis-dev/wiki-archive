# Write to INI style file with no section headings

*Author: Afrow UK*

## Description

To go along with my [ReadINIStrNS](../Read%20from%20INI%20style%20file%20without%20section%20headers/README.md) function, I wrote this for shouman.

## Alternative solution

A macro called ConfigWrite has been introduced into the main distribution of NSIS. [NSIS Manual, Appendix E, ConfigWrite](http://nsis.sourceforge.net/Docs/AppendixE.html#E.2.11)

## Usage

```nsis
${WriteINIStrNS} $R0 "$INSTDIR\ini_file.ext" "key" "new_value"
```

## Notes

The "new_value" value will be written to all occurrences of the "key" key name.\
If the "key" key name is not found, the key name and value is written to the end of the file.

## The Function

```nsis
Function WriteINIStrNS
 Exch $R0 ; new value
 Exch
 Exch $R1 ; key
 Exch 2
 Exch $R2 ; ini file
 Exch 2
 Push $R3
 Push $R4
 Push $R5
 Push $R6
 Push $R7
 Push $R8
 Push $R9

  StrCpy $R9 0

  FileOpen $R3 $R2 r
  GetTempFileName $R4
  FileOpen $R5 $R4 w

  LoopRead:
   ClearErrors
   FileRead $R3 $R6
   IfErrors End

   StrCpy $R7 -1
   LoopGetVal:
    IntOp $R7 $R7 + 1
    StrCpy $R8 $R6 1 $R7
    StrCmp $R8 "" LoopRead
    StrCmp $R8 = 0 LoopGetVal

     StrCpy $R8 $R6 $R7
     StrCmp $R8 $R1 0 +4

      FileWrite $R5 "$R1=$R0$\r$\n"
      StrCpy $R9 1
      Goto LoopRead

    FileWrite $R5 $R6
    Goto LoopRead

  End:
   StrCmp $R9 1 +2
   FileWrite $R5 "$R1=$R0$\r$\n"

  FileClose $R5
  FileClose $R3

  SetDetailsPrint none
  Delete $R2
  Rename $R4 $R2
  SetDetailsPrint both

 Pop $R9
 Pop $R8

 Pop $R7
 Pop $R6
 Pop $R5
 Pop $R4
 Pop $R3
 Pop $R2
 Pop $R1
 Pop $R0
FunctionEnd

!define WriteINIStrNS "!insertmacro WriteINIStrNS"
!macro WriteINIStrNS Var File Key Value
 Push "${File}"
 Push "${Key}"
 Push "${Value}"
  Call WriteINIStrNS
 Pop "${Var}"
!macroend
```

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Write_to_INI_style_file_with_no_section_headings) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Write_to_INI_style_file_with_no_section_headings)
