# RecFind: Recursive FindFirst, FindNext, FindClose

*Author: Afrow UK*

## Links

[RecFind.nsh](../../../public/images/2/27/RecFind.nsh) (right-click, Save As)

## Description

I have made these simple set of instructions to simplify recursive finding of files or directories on a system (currently all the NSIS scripts are pretty hard to understand for the average NSIS newbie).

It's basically the same as the standard FindFirst, FindNext and FindClose except that there is also a FindOpen. You also have a variable for the current found directory and the current found file.

Save to Include folder, then !include RecFind.nsh in your scripts.

## Example of use

```nsis
${RecFindOpen} "C:\Program Files\NSIS\Projects" $R0 $R1
 DetailPrint "Dir: $R0"
${RecFindFirst}
 DetailPrint "File: $R0\$R1"
 StrCmp $R1 "a_file.txt" Found
${RecFindNext}
Found:
${RecFindClose}
```

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/RecFind:_Recursive_FindFirst,_FindNext,_FindClose) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/RecFind:_Recursive_FindFirst,_FindNext,_FindClose)
