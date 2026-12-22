# Changing Title and Subtitle Fonts on MUI Pages

_Author: [Red Wine](https://nsis.sourceforge.io/User:Red_Wine)_

## Description

The following example on how to change the title and subtitle fonts under certain target's screen resolutions provived for the subject [at this forum thread](http://forums.winamp.com/showthread.php?s=f9514f23b6cf9fd97bf7b177f2f4a04e&postid=2083116).\
Affects the parent dialog of MUI standard pages.

## The Code

```nsis
!define APP_NAME "Test"

Name ${APP_NAME}
OutFile "${APP_NAME}.exe"
ShowInstDetails show
InstallDir "$PROGRAMFILES\${APP_NAME}"

!include "mui.nsh"

!insertmacro MUI_PAGE_WELCOME

!define MUI_PAGE_CUSTOMFUNCTION_PRE ChangeFonts
!insertmacro MUI_PAGE_LICENSE "${NSISDIR}\License.txt"

!insertmacro MUI_PAGE_COMPONENTS

!insertmacro MUI_PAGE_DIRECTORY

!insertmacro MUI_PAGE_INSTFILES

!insertmacro MUI_PAGE_FINISH

!insertmacro MUI_LANGUAGE "English"

Function ChangeFonts
	; Get users screen resolution and if is equal or less than 1024
	; do not change fonts, if greater then change fonts to 10.
	# #### uncomment the following 2 lines to get users screen res #####
	; System::Call 'user32::GetSystemMetrics(i 0) i .r0'
	; IntCmp $0 1024 end end 0
	CreateFont $0 "$(^Font)" "10" "700"
	SendMessage $mui.Header.Text ${WM_SETFONT} $0 0

	CreateFont $0 "Tahoma" "10" "500"
	SendMessage $mui.Header.SubText ${WM_SETFONT} $0 0

	end:
FunctionEnd

Section !Required Section
	SectionIn RO
SectionEnd

Section /o Optional

SectionEnd
```

## License

This code example is provided 'as-is', without any express or implied
warranty. In no event will the author be held liable for any damages
arising from the use of this code.

Permission is granted to anyone to use this code for any purpose,
including commercial applications, and to alter it and redistribute
it freely.

---

Source: [Changing Title and Subtitle Fonts on MUI Pages](https://nsis.sourceforge.io/Changing_Title_and_Subtitle_Fonts_on_MUI_Pages) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Changing_Title_and_Subtitle_Fonts_on_MUI_Pages))
