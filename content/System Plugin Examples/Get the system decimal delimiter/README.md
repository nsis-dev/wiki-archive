# Get the system decimal delimiter

*Author: Joel*

## The Script

```nsis
OutFile "Tester.exe"
Name "Tester"
Caption "Tester"
XPStyle "on"

!define LOCALE_SYSTEM_DEFAULT 0x400
!define LOCALE_USER_DEFAULT 0x800
!define LOCALE_SDECIMAL 0xE
!define MAX_PATH 260
  
Function ".onInit"
System::Call "kernel32::GetLocaleInfoA(i ${LOCALE_SYSTEM_DEFAULT}, i ${LOCALE_SDECIMAL}, t .r0, i ${MAX_PATH}) i r1"
MessageBox MB_OK|MB_ICONINFORMATION "This is your decimal delimiter -> $\"$0$\""
abort
FunctionEnd

Section "-boo"
;
SectionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Get_the_system_decimal_delimiter) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_the_system_decimal_delimiter)
