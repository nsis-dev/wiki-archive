# Adding 3 Extra Text Lines on MUI Welcome-Finish Pages

_Author: [Red Wine](https://nsis.sourceforge.io/User:Red_Wine)_

## Description

The following example on how to add 3 lines extra text for the MUI Welcome-Finish pages provived for the subject [at this forum thread](http://forums.winamp.com/showthread.php?s=f9514f23b6cf9fd97bf7b177f2f4a04e&threadid=261299).

## The Code

```nsis
OutFile "3lines.exe"
InstallDir "$PROGRAMFILES\3Lines Test"

!define WELCOME_TITLE "Welcome to the extra 3 lines test setup wizard. This page has extra space for the welcome title!"

!define UNWELCOME_TITLE \
	"Welcome to the extra 3 lines test uninstall wizard. This page has extra space for the UN-welcome title!"

!define FINISH_TITLE "Finished the extra 3 lines test setup wizard. This page has extra space for the finish title!"

!define UNFINISH_TITLE \
	"Finished the extra 3 lines test uninstall wizard. This page has extra space for the UN-finish title!"

!include "MUI.nsh"

!define MUI_WELCOMEPAGE_TITLE "${WELCOME_TITLE}"
!define MUI_WELCOMEPAGE_TITLE_3LINES
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!define MUI_FINISHPAGE_TITLE "${FINISH_TITLE}"
!define MUI_FINISHPAGE_TITLE_3LINES
!insertmacro MUI_PAGE_FINISH

!define MUI_WELCOMEPAGE_TITLE "${UNWELCOME_TITLE}"
!define MUI_WELCOMEPAGE_TITLE_3LINES
!insertmacro MUI_UNPAGE_WELCOME
!insertmacro MUI_UNPAGE_INSTFILES
!define MUI_FINISHPAGE_TITLE "${UNFINISH_TITLE}"
!define MUI_FINISHPAGE_TITLE_3LINES
!insertmacro MUI_UNPAGE_FINISH

!insertmacro MUI_LANGUAGE "English"

Section -
	SetOutPath "$INSTDIR"
	WriteUninstaller "uninstall.exe"
SectionEnd

Section Uninstall
	Delete "$INSTDIR\uninstall.exe"
	RMDir "$INSTDIR"
SectionEnd
```

## License

This code example is provided 'as-is', without any express or implied
warranty. In no event will the author be held liable for any damages
arising from the use of this code.

Permission is granted to anyone to use this code example for any purpose,
including commercial applications, and to alter it and redistribute
it freely.

---

Source: [Adding 3 Extra Text Lines on MUI Welcome-Finish Pages](https://nsis.sourceforge.io/Adding_3_Extra_Text_Lines_on_MUI_Welcome-Finish_Pages) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Adding_3_Extra_Text_Lines_on_MUI_Welcome-Finish_Pages))
