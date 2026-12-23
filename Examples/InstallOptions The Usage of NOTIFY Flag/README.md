# InstallOptions The Usage of NOTIFY Flag

_Author: [Red Wine](https://nsis.sourceforge.io/User:Red_Wine)_

## Description

The following example on how to manage the NOTIFY flag of an InstallOptions Custom Page, provided as a starting point for the subject [at this forum thread](http://forums.winamp.com/showthread.php?s=&postid=2084204).

## The Code

```nsis
OutFile "CheckboxNotify.exe"
ShowInstDetails show
LicenseData "${NSISDIR}\License.txt"

!defin
!include WinMessages.nsh
!include LogicLib.nsh

Page license
Page custom CustomCreate CustomLeave
Page instfiles

Section -

SectionEnd

Function .onInit
	InitPluginsDir
	GetTempFileName $0
	Rename $0 "$PLUGINSDIR\custom.ini"
	Call WriteIni
FunctionEnd

Function CustomCreate
	Push $R1 ; park contains of $R1 to the stack
	InstallOptions::InitDialog /nounload "$PLUGINSDIR\custom.ini"
	Pop $R1 ; $R1 contains the dialog HWND
	GetDlgItem $R0 $HWNDPARENT 1
	EnableWindow $R0 0
	InstallOptions::Show "$PLUGINSDIR\custom.ini"
	Pop $R1 ; $R1 contains the pressed button
	Pop $R1 ; $R1 contains the the path to the custom.ini
	Pop $R1 ; $R1 got back the value from stack
FunctionEnd

Function CustomLeave
	ReadINIStr $0 "$PLUGINSDIR\custom.ini" "Settings" "State"

	${If} $0 == 1
		ReadINIStr $1 "$PLUGINSDIR\custom.ini" "Field 1" "Text"
		ReadINIStr $2 "$PLUGINSDIR\custom.ini" "Field 5" "HWND"
		ReadINIStr $3 "$PLUGINSDIR\custom.ini" "Field 1" "State"

		${If} $3 == 1
			SendMessage $2 ${WM_SETTEXT} 1 "STR:$1"
			GetDlgItem $R0 $HWNDPARENT 1
			EnableWindow $R0 1
		${Else}
			SendMessage $2 ${WM_SETTEXT} 1 "STR:${NOCHECKED_TEXT}"
			GetDlgItem $R0 $HWNDPARENT 1
			EnableWindow $R0 0
		${EndIf}

		ReadINIStr $2 "$PLUGINSDIR\custom.ini" "Field 2" "HWND"
		SendMessage $2 ${BM_SETCHECK} 0 0
		ReadINIStr $2 "$PLUGINSDIR\custom.ini" "Field 3" "HWND"
		SendMessage $2 ${BM_SETCHECK} 0 0
		Abort
	${ElseIf} $0 == 2
		ReadINIStr $1 "$PLUGINSDIR\custom.ini" "Field 2" "Text"
		ReadINIStr $2 "$PLUGINSDIR\custom.ini" "Field 5" "HWND"
		ReadINIStr $3 "$PLUGINSDIR\custom.ini" "Field 2" "State"

		${If} $3 == 1
			SendMessage $2 ${WM_SETTEXT} 1 "STR:$1"
			GetDlgItem $R0 $HWNDPARENT 1
			EnableWindow $R0 1
		${Else}
			SendMessage $2 ${WM_SETTEXT} 1 "STR:${NOCHECKED_TEXT}"
			GetDlgItem $R0 $HWNDPARENT 1
			EnableWindow $R0 0
		${EndIf}

		ReadINIStr $2 "$PLUGINSDIR\custom.ini" "Field 1" "HWND"
		SendMessage $2 ${BM_SETCHECK} 0 0
		ReadINIStr $2 "$PLUGINSDIR\custom.ini" "Field 3" "HWND"
		SendMessage $2 ${BM_SETCHECK} 0 0
		Abort
	${ElseIf} $0 == 3
		ReadINIStr $1 "$PLUGINSDIR\custom.ini" "Field 3" "Text"
		ReadINIStr $2 "$PLUGINSDIR\custom.ini" "Field 5" "HWND"
		ReadINIStr $3 "$PLUGINSDIR\custom.ini" "Field 3" "State"

		${If} $3 == 1
			SendMessage $2 ${WM_SETTEXT} 1 "STR:$1"
			GetDlgItem $R0 $HWNDPARENT 1
			EnableWindow $R0 1
		${Else}
			SendMessage $2 ${WM_SETTEXT} 1 "STR:${NOCHECKED_TEXT}"
			GetDlgItem $R0 $HWNDPARENT 1
			EnableWindow $R0 0
		${EndIf}

		ReadINIStr $2 "$PLUGINSDIR\custom.ini" "Field 1" "HWND"
		SendMessage $2 ${BM_SETCHECK} 0 0
		ReadINIStr $2 "$PLUGINSDIR\custom.ini" "Field 2" "HWND"
		SendMessage $2 ${BM_SETCHECK} 0 0
		Abort
	${EndIf}
FunctionEnd

Function WriteIni
	WriteINIStr "$PLUGINSDIR\custom.ini" "Settings" "NumFields" "5"

	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 1" "Type" "Checkbox"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 1" "Left" "2"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 1" "Top" "2"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 1" "Right" "100"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 1" "Bottom" "14"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 1" "Text" "Checkbox one"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 1" "State" "0"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 1" "Flags" "NOTIFY"

	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 2" "Type" "Checkbox"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 2" "Left" "2"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 2" "Top" "18"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 2" "Right" "100"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 2" "Bottom" "32"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 2" "Text" "Checkbox two"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 2" "State" "0"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 2" "Flags" "NOTIFY"

	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 3" "Type" "Checkbox"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 3" "Left" "2"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 3" "Top" "36"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 3" "Right" "100"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 3" "Bottom" "50"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 3" "Text" "Checkbox three"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 3" "State" "0"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 3" "Flags" "NOTIFY"

	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 4" "Type" "GroupBox"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 4" "Left" "30"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 4" "Top" "70"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 4" "Right" "-31"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 4" "Bottom" "120"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 4" "Text" "Select Checkbox"

	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 5" "Type" "Text"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 5" "Left" "40"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 5" "Top" "90"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 5" "Right" "-41"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 5" "Bottom" "105"
	WriteINIStr "$PLUGINSDIR\custom.ini" "Field 5" "State" "${NOCHECKED_TEXT}"
FunctionEnd
```

## License

This script is provided 'as-is', without any express or implied
warranty. In no event will the author be held liable for any damages
arising from the use of this code.

Permission is granted to anyone to use this script for any purpose,
including commercial applications, and to alter it and redistribute
it freely, subject to the following restrictions:

1. The origin of this script must not be misrepresented; you must not claim that you wrote the original code. If you use this script in a product, an acknowledgment in the product documentation would be appreciated but is not required.
2. Altered versions must be plainly marked as such, and must not be misrepresented as being the original script.
3. This notice may not be removed or altered from any distribution.

---

Source: [InstallOptions The Usage of NOTIFY Flag](https://nsis.sourceforge.io/InstallOptions_The_Usage_of_NOTIFY_Flag) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/InstallOptions_The_Usage_of_NOTIFY_Flag))
