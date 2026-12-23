# Demonstrating Page's Custom Functions Pre Show Leave

_Author: [Red Wine](https://nsis.sourceforge.io/User:Red_Wine)_

## Description

The following script example demonstrates several but not all possible usages of the custom functions PRE SHOW LEAVE that could be used to manage installer pages.

## The Code

```nsis
!define APP_NAME "Test"
Name ${APP_NAME}
OutFile "${APP_NAME}.exe"
ShowInstDetails show
InstallDir "$PROGRAMFILES\${APP_NAME}"

!include "mui.nsh"

!define MUI_PAGE_CUSTOMFUNCTION_PRE wel_pre
!define MUI_PAGE_CUSTOMFUNCTION_SHOW wel_show
!insertmacro MUI_PAGE_WELCOME

!define MUI_PAGE_CUSTOMFUNCTION_SHOW lic_show
!define MUI_PAGE_CUSTOMFUNCTION_LEAVE lic_leave
!insertmacro MUI_PAGE_LICENSE "${NSISDIR}\Docs\Modern UI\License.txt"

!define MUI_PAGE_CUSTOMFUNCTION_PRE dir_pre
!define MUI_PAGE_CUSTOMFUNCTION_LEAVE dir_leave
!insertmacro MUI_PAGE_DIRECTORY

!define MUI_PAGE_CUSTOMFUNCTION_PRE comp_pre
!insertmacro MUI_PAGE_COMPONENTS

!insertmacro MUI_PAGE_INSTFILES

!insertmacro MUI_LANGUAGE "English"

Function wel_pre
	StrCmp "$0" "1" noabort
	MessageBox MB_YESNO|MB_DEFBUTTON2|MB_ICONQUESTION "Skip Welcome page?" IDNO noabort
	StrCpy $0 2
	Abort

	noabort:
	StrCpy $0 1
FunctionEnd

Function wel_show
	; FindWindow $1 "#32770" "" $HWNDPARENT
	; Cannot use FindWindow here because it finds the wrong
	; dialog handle when pressing the back button!
	!if "${MUI_SYSVERSION}" >= 2.0
		StrCpy $1 $mui.WelcomePage
	!else
		StrCpy $1 $MUI_HWND
	!endif

	SetCtlColors $1 "" "0x000000"

	GetDlgItem $2 $1 1201
	SetCtlColors $2 "0x00FF00" "0x000000"

	GetDlgItem $2 $1 1202
	SetCtlColors $2 "0xFFFF00" "0x000000"
	CreateFont $1 "$(^Font)" "10" ""
	SendMessage $2 ${WM_SETFONT} $1 0
FunctionEnd

Function lic_show
	StrCmp $R1 "0" btncheck

	FindWindow $1 "#32770" "" $HWNDPARENT
	GetDlgItem $1 $1 1000
	CreateFont $2 "Comic Sans MS" "10" "700"
	SendMessage $1 ${WM_SETFONT} $2 0

	btncheck:
	StrCmp "$0" "2" 0 end
	GetDlgItem $1 $HWNDPARENT 3
	EnableWindow $1 0

	end:
FunctionEnd

Function lic_leave
	IntCmp "$R1" "1" next 0 next
	ShowWindow $HWNDPARENT "${SW_HIDE}"
	MessageBox MB_OK|MB_ICONEXCLAMATION \
		"You have pressed button I Agree, did you? Well, you have to press it one more time!"

	FindWindow $1 "#32770" "" $HWNDPARENT
	GetDlgItem $1 $1 1000
	CreateFont $2 "$(^Font)" "8" "700"
	SendMessage $1 ${WM_SETFONT} $2 0

	IntOp $R1 $R1 + 1
	ShowWindow $HWNDPARENT "${SW_RESTORE}"
	Abort

	next:
	StrCmp $R1 "2" end
	MessageBox MB_OK|MB_ICONINFORMATION "Alright! Now you may step ahead!"

	end:
	Call read_red
FunctionEnd

Function read_red
	StrCmp $R1 "2" end
	ShowWindow $HWNDPARENT "${SW_HIDE}"
	IntOp $R1 $R1 + 1
	MessageBox MB_OK|MB_ICONSTOP "Oops you haven't read the whole sheet. You have to read it prior to agree!"

	GetDlgItem $1 $HWNDPARENT 1037
	CreateFont $2 "$(^Font)" "10" "700"
	SendMessage $1 ${WM_SETFONT} $2 0
	SetCtlColors $1 "0xFF0000" "0xFFFFFF"

	GetDlgItem $1 $HWNDPARENT 1038
	CreateFont $2 "Tahoma" "9" ""
	SendMessage $1 ${WM_SETFONT} $2 0
	SetCtlColors $1 "0xFF0000" "0xFFFFFF"

	ShowWindow $HWNDPARENT "${SW_RESTORE}"
	SendMessage $HWNDPARENT "0x408" "0" "0"
	Abort

	end:
FunctionEnd

Function dir_pre
	GetDlgItem $1 $HWNDPARENT 1037
	CreateFont $2 "$(^Font)" "8" "700"
	SendMessage $1 ${WM_SETFONT} $2 0
	SetCtlColors $1 "0x000000" "0xFFFFFF"

	GetDlgItem $1 $HWNDPARENT 1038
	CreateFont $2 "$(^Font)" "8" ""
	SendMessage $1 ${WM_SETFONT} $2 0
	SetCtlColors $1 "0x000000" "0xFFFFFF"
FunctionEnd

Function dir_leave
	ShowWindow $HWNDPARENT "${SW_HIDE}"
	MessageBox MB_YESNO|MB_ICONQUESTION "Skip components?" IDNO end
	Push "skip components"

	end:
FunctionEnd

Function comp_pre
	Pop $R0
	StrCmp "$R0" "skip components" 0 end
	MessageBox MB_OK|MB_ICONINFORMATION "you choose skip components!"
	ShowWindow $HWNDPARENT "${SW_RESTORE}"
	Abort

	end:
	ShowWindow $HWNDPARENT "${SW_RESTORE}"
FunctionEnd

Function .onInit
	StrCpy $0 0
	StrCpy $R1 0
FunctionEnd

Section "boo"
	Sleep 5000
SectionEnd
```

## License

This demonstration is provided 'as-is', without any express or implied
warranty. In no event will the author be held liable for any damages
arising from the use of this code.

Permission is granted to anyone to use this demonstration for any purpose,
including commercial applications, and to alter it and redistribute
it freely.

---

Source: [Demonstrating Page's Custom Functions Pre Show Leave](https://nsis.sourceforge.io/Demonstrating_Page%27s_Custom_Functions_Pre_Show_Leave) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Demonstrating_Page%27s_Custom_Functions_Pre_Show_Leave))
