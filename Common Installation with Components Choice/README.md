# Common Installation with Components Choice

_Author: [Red Wine](https://nsis.sourceforge.io/User:Red_Wine)_

## Description

The following example on how to create a common installation with components choice provided for the subject [at this forum thread](http://forums.winamp.com/showthread.php?s=f9514f23b6cf9fd97bf7b177f2f4a04e&threadid=261054).

## The Code

```nsis
Name "sections test"
OutFile "sectest.exe"

!include "Sections.nsh"

InstType "/CUSTOMSTRING=Please make your choice"
InstType "English Interface"
InstType "French Interface"

Page components
Page instfiles

Section "Common Files (Required)"
	SectionIn RO
	# common files here
SectionEnd

Section "English Language Files" SEC_ENG
	SectionIn 1
	# ENG files here
SectionEnd

Section /o "French Language Files" SEC_FRA
	SectionIn 2
	# FRA files here
SectionEnd

Function .onInit
	StrCpy $1 ${SEC_ENG}
FunctionEnd

Function .onSelChange
	!insertmacro StartRadioButtons $1
	!insertmacro RadioButton ${SEC_ENG}
	!insertmacro RadioButton ${SEC_FRA}
	!insertmacro EndRadioButtons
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

Source: [Common Installation with Components Choice](https://nsis.sourceforge.io/Common_Installation_with_Components_Choice) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Common_Installation_with_Components_Choice))
