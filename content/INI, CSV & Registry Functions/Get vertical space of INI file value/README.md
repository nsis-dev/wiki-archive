# Get vertical space of INI file value

*Author: Afrow UK*

## Description

This function was written for Angus Leeming. It finds out how much vertical space in lines an INI file value takes up.

## Usage

```nsis
 ${GetValueVertSpace} $R0 "path\to\file.ini" "section_name" "key_name"
```

## Example

```nsis
 ${GetValueVertSpace} $R0 "$INSTDIR\temp.ini" "blah" "meh"
```

Value of *meh* is:

```nsis
ja
bah
he

teh
```

**$R0** is now *5* lines.

## Note

File can use [TrimNewLines](../../String%20Functions/StrTrimNewLines/README.md) if you `!define UseTrimNewLines` at the top of the Function. Otherwise, it will simply use **$\r$\n** as a new line.

## The Function

```nsis
#!define UseTrimNewLines
Function GetValueVertSpace
Exch $R0 ;key name
Exch
Exch $R1 ;section
Exch 2
Exch $R2 ;ini file
Exch 2
Push $R3
Push $R4

 FileOpen $R3 $R2 r

 FindSection:
 ClearErrors
 FileRead $R3 $R2
 IfErrors DoneRead

 !ifdef UseTrimNewLines
  Push $R2
   Call TrimnewLines
  Pop $R2
  StrCmp $R2 "[$R1]" 0 FindSection
  !undef UseTrimNewLines
 !else
  StrCmp $R2 "[$R1]$\r$\n" 0 FindSection
 !endif

  StrLen $R1 $R0
  IntOp $R1 $R1 + 1

  FindKey:
  ClearErrors
  FileRead $R3 $R2
  IfErrors DoneRead

   StrCpy $R2 $R2 $R1
   StrCmp $R2 "$R0=" 0 FindKey

   StrCpy $R0 1

   CountLines:
   ClearErrors
   FileRead $R3 $R2
   IfErrors DoneRead

    StrCpy $R1 -1
    IntOp $R1 $R1 + 1
    StrCpy $R4 $R2 1 $R1
    StrCmp $R4 "" 0 +3
     IntOp $R0 $R0 + 1
     Goto CountLines
    StrCmp $R4 = 0 -5

 DoneRead:

 FileClose $R3

Pop $R4
Pop $R3
Pop $R2
Pop $R1
Exch $R0
FunctionEnd
!macro GetValueVertSpace Var File Section Key
 Push "${File}"
 Push "${Section}"
 Push "${Key}"
  Call GetValueVertSpace
 Pop "${Var}"
!macroend
!define GetValueVertSpace "!insertmacro GetValueVertSpace"
```

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Get_vertical_space_of_INI_file_value) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_vertical_space_of_INI_file_value)
