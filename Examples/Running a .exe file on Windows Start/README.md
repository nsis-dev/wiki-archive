# Running a .exe file on Windows Start

_Author: [Julio Chinchilla](https://nsis.sourceforge.io/User:Julio_Chinchilla)_

## Of Note

Technically, This method will execute immediately after the user login and will run using the security context of the user.

## The Script

```nsis
; Running a .exe file on Windows Start
!include "MUI.nsh"

Name "START WINDOWS"
OutFile "STRWIN.exe"

!insertmacro MUI_LANGUAGE "Spanish"

Section
	WriteRegStr HKEY_LOCAL_MACHINE "Software\Microsoft\Windows\CurrentVersion\Run" "Notepad" "$WINDIR\Notepad.exe"
	MessageBox MB_OK "The Notepad Running as Windows Start"
SectionEnd
```

---

Source: [Running a .exe file on Windows Start](https://nsis.sourceforge.io/Running_a_.exe_file_on_Windows_Start) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Running_a_.exe_file_on_Windows_Start))
