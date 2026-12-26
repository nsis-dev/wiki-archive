# Get number of subdirs in dir path

*Author: Afrow UK*

## Description

This script gets the number of sub dirs in a directory path (string) This is useful in conjunction with the [UninstallDirs](../../Pages/Uninstall%20all%20dirs%20and%20subdirs%20created%20by%20your%20installer/README.md) function.

## Usage

```nsis
Push $INSTDIR #input
 Call SubdirsAmount
Pop $R0 ;number of subdirs in $INSTDIR
```

## The Function

```nsis
Function SubdirsAmount
Exch $R0 ;input string
Push $R1
Push $R2
Push $R3
Push $R4
 StrCpy $R1 0
 StrLen $R2 $R0
loop:
 IntOp $R1 $R1 + 1
  StrCpy $R3 $R0 1 -$R1
 StrCmp $R1 $R2 exit
 StrCmp $R3 "\" 0 loop
  IntOp $R4 $R4 + 1
Goto loop
exit:
StrCpy $R0 $R4
Pop $R4
Pop $R3
Pop $R2
Pop $R1
Exch $R0 ;output
FunctionEnd
```

Created for tderouin after [this](http://forums.winamp.com/showthread.php?s=&postid=1019517) topic on the NSIS Forums.

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Get_number_of_subdirs_in_dir_path) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_number_of_subdirs_in_dir_path)
