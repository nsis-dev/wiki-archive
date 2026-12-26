# Get "My Documents" folder path

*Author: Joel*

## Description

**Superseded by:** NSIS RC1 - $DOCUMENTS variable.

This script detects the user's "My Documents" folder path.

## The Script

```nsis
; This Function will display "My Documents" Folder path.
; Now it suppose to work with multiple users.
; Created by Joel

Name "Get My Documents Path"
OutFile "GetMyDocPath.exe"

Function "GetMyDocs"
  ReadRegStr $0 HKCU \
             "SOFTWARE\Microsoft\Windows\CurrentVersion\Explorer\Shell Folders" \
             Personal
FunctionEnd

Function .onInit
  Call "GetMyDocs"
  MessageBox MB_OK|MB_ICONINFORMATION $0
  Quit
FunctionEnd

Section -Ghost
  ; Nothing here, :p
Sectionend
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Get_%22My_Documents%22_folder_path) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_%22My_Documents%22_folder_path)
