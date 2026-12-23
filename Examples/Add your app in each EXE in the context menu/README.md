# Add your app in each EXE in the context menu

_Author: [Joel](https://nsis.sourceforge.io/User:Joel)_

## The Script

```nsis
; This example will add the item "UPX" to each .exe file
; context menu. The item will then run the program
; with upx.exe if it's selected.

; ....
!define NameStr "UPX" ; The string that the context menu will display

Section "ADDME"
	SetOutPath "$INSTDIR"
	WriteRegStr HKCR "exefile\shell\${NameStr}\command" "" '$INSTDIR\upx.exe -9 "%1"'
	File "upx.exe"
SectionEnd
```

---

Source: [Add your app in each EXE in the context menu](https://nsis.sourceforge.io/Add_your_app_in_each_EXE_in_the_context_menu) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Add_your_app_in_each_EXE_in_the_context_menu))
