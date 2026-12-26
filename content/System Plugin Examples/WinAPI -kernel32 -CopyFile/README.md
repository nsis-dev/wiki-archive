# WinAPI:kernel32:CopyFile

*Author: sag47*

## CopyFile Function

Reference: <http://msdn2.microsoft.com/en-us/library/aa363851.aspx>

```nsis
  StrCpy $0 "copy_from" ;Path of copy file from
  StrCpy $1 "copy_to"   ;Path of copy file to
  StrCpy $2 1 ; only 0 or 1, set 0 to overwrite file if it already exists
  System::Call 'kernel32::CopyFile(t r0, t r1, b r2) ?e'
  Pop $0 ; pops a bool.  if overwrite is off and there is a file then error will be 1
```

Replace *copy_from* with the windows path (C:\myfile.txt) and replace *copy_to* with the windows path (C:\mynewfile.txt).

[WinAPI:kernel32](../../Pages/WinAPI%20-kernel32/README.md)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/WinAPI:kernel32:CopyFile) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/WinAPI:kernel32:CopyFile)
