# Display Windows OS Name in a string

*Author: Joel*

## The Script

```nsis
; This Function will display the Name of your OS installed.
; Created by Joel

Name "Windows OS Name"
OutFile "OSName.exe"

Function "GetWIN"
ReadRegStr $0 HKLM "SOFTWARE\Microsoft\Windows\CurrentVersion" ProductName
StrCmp $0 "" +1 +2
ReadRegStr $0 HKLM "SOFTWARE\Microsoft\Windows NT\CurrentVersion" ProductName
FunctionEnd

Function .onInit
Call "GetWin"
MessageBox MB_OK|MB_ICONINFORMATION $0
Quit
FunctionEnd

Section -Ghost
; Hide Me
Sectionend
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Display_Windows_OS_Name_in_a_string) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Display_Windows_OS_Name_in_a_string)
