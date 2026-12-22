# Reading and Writing the Registry - NSIS makes it easy

_Author: [Red Wine](https://nsis.sourceforge.io/User:Red_Wine)_

## Description

The following script example demonstrates several but not all possible ways to manage windows registry within NSIS.

## The Code

```nsis
!ifndef UserDetails
	!define UserDetails "!insertmacro _UserDetailsRetrieve"

	!macro _UserDetailsRetrieve RegOwner RegOrg
		Push $1
		StrCmp $SYSDIR "$WINDIR\System" 0 +2
		Push "Windows"
		StrCmp $SYSDIR "$WINDIR\System32" 0 +2
		Push "Windows NT"
		Pop $1
		ReadRegStr ${RegOwner} HKLM "SOFTWARE\Microsoft\$1\CurrentVersion" "RegisteredOwner"
		ReadRegStr ${RegOrg} HKLM "SOFTWARE\Microsoft\$1\CurrentVersion" "RegisteredOrganization"
		Pop $1
	!macroend

!endif

!define APP_NAME "My Application"
!define CUST_INI "$PLUGINSDIR\custom.ini"

LoadLanguageFile "${NSISDIR}\Contrib\Language files\English.nlf"

LangString MsgUsrField ${LANG_ENGLISH} "plz enter user name in 1st text field"
LangString MsgOrgField ${LANG_ENGLISH} "plz enter company name in 2nd text field"

!macro _ValidateMsg _message _language _field
	LangString ${_message} ${_language} "Serial number syntax error.\r\n Type 4 digits (0 - 9) in ${_field}"
!macroend

!define ValidateMsg "!insertmacro _ValidateMsg"

Name "${APP_NAME}"
OutFile "${APP_NAME}.exe"
ShowInstDetails show
LicenseData "${NSISDIR}\License.txt"

Page license
Page custom CustomCreate CustomLeave
Page instfiles

Section -
	; ;;;;;;;;;;;;;
SectionEnd

Function .onInit
	InitPluginsDir
	GetTempFileName $0
	Rename $0 "${CUST_INI}"
	Call WriteIni
	${UserDetails} "$R0" "$R1"
	WriteINIStr "${CUST_INI}" "Field 2" "State" "$R0"
	WriteINIStr "${CUST_INI}" "Field 3" "State" "$R1"
FunctionEnd

${ValidateMsg} "MsgPwdField1" "${LANG_ENGLISH}" "first field."
${ValidateMsg} "MsgPwdField2" "${LANG_ENGLISH}" "second field."
${ValidateMsg} "MsgPwdField3" "${LANG_ENGLISH}" "third field."
${ValidateMsg} "MsgPwdField4" "${LANG_ENGLISH}" "fourth field."

Function CustomCreate
	WriteINIStr "${CUST_INI}" "Field 2" "ValidateText" "$(MsgUsrField)"
	WriteINIStr "${CUST_INI}" "Field 3" "ValidateText" "$(MsgOrgField)"

	WriteINIStr "${CUST_INI}" "Field 5" "ValidateText" "$(MsgPwdField1)"
	WriteINIStr "${CUST_INI}" "Field 6" "ValidateText" "$(MsgPwdField2)"
	WriteINIStr "${CUST_INI}" "Field 7" "ValidateText" "$(MsgPwdField3)"
	WriteINIStr "${CUST_INI}" "Field 8" "ValidateText" "$(MsgPwdField4)"

	Push $1
	InstallOptions::Dialog "${CUST_INI}"
	Pop $1
	Pop $1
FunctionEnd

Function CustomLeave
	Push $8
	Push $7
	Push $6
	Push $5
	Push $4
	Push $3
	Push $2
	Push $1
	Push $0

	ReadINIStr $2 "${CUST_INI}" "Field 2" "State"
	ReadINIStr $3 "${CUST_INI}" "Field 3" "State"
	ReadINIStr $5 "${CUST_INI}" "Field 5" "State"
	ReadINIStr $6 "${CUST_INI}" "Field 6" "State"
	ReadINIStr $7 "${CUST_INI}" "Field 7" "State"
	ReadINIStr $8 "${CUST_INI}" "Field 8" "State"

	MessageBox MB_YESNO|MB_ICONINFORMATION \
		"You have entered $\r$\n$\r$\nUser Name: $2$\r$\nCompany Name: $3$\r$\nSerial Number: $5 - $6 - $7 - $8$\r$\n$\r$\nDo you want to add these informations to the registry?" \
		IDNO end

	ClearErrors
	WriteRegStr HKCU "SOFTWARE\${APP_NAME}" "User Name" "$2"
	WriteRegStr HKCU "SOFTWARE\${APP_NAME}" "Company Name" "$3"
	WriteRegStr HKCU "SOFTWARE\${APP_NAME}" "Serial Number" "$5 - $6 - $7 - $8"

	IfErrors 0 +2
	MessageBox MB_ICONEXCLAMATION|MB_OK "Unable to write to the registry" IDOK end

	MessageBox MB_YESNO|MB_ICONINFORMATION \
		"Informations successfully added to the registry.$\r$\n$\r$\nDo you wish to read them now?" IDNO end

	ClearErrors
	ReadRegStr $0 HKCU "SOFTWARE\${APP_NAME}" "User Name"
	ReadRegStr $1 HKCU "SOFTWARE\${APP_NAME}" "Company Name"
	ReadRegStr $2 HKCU "SOFTWARE\${APP_NAME}" "Serial Number"

	IfErrors 0 +2
	MessageBox MB_ICONEXCLAMATION|MB_OK "Unable to read from the registry" IDOK end

	MessageBox MB_YESNO|MB_ICONINFORMATION \
		"This is what we got from the registry.$\r$\n$\r$\n$$0 == $0$\r$\n$$1 == $1$\r$\n$$2 == $2$\r$\n$\r$\nDo you wish to Delete these registry records now?" \
		IDNO end

	StrCpy $0 0

	loop:
	EnumRegValue $1 HKCU "SOFTWARE\${APP_NAME}" $0
	StrCmp $1 "" done
	IntOp $0 $0 + 1

	ReadRegStr $2 HKCU "SOFTWARE\${APP_NAME}" $1

	MessageBox MB_YESNO|MB_ICONQUESTION "Value Name: $1 $\r$\nValue Data: $2$\n$\nClear value data?" IDNO loop

	WriteRegStr HKCU "SOFTWARE\${APP_NAME}" "$1" ""
	ReadRegStr $2 HKCU "SOFTWARE\${APP_NAME}" "$1"

	MessageBox MB_YESNO|MB_ICONQUESTION "Value Name: $1 $\r$\nDelete value?" IDNO loop

	DeleteRegValue HKCU "SOFTWARE\${APP_NAME}" "$1"
	IntOp $0 $0 - 1
	Goto loop

	done:
	StrCpy $0 0
	EnumRegValue $1 HKCU "SOFTWARE\${APP_NAME}" $0
	StrCmp $1 "" empty
	StrCpy $0 0
	StrCpy $3 ""

	start:
	EnumRegValue $1 HKCU "SOFTWARE\${APP_NAME}" $0
	StrCmp $1 "" values
	IntOp $0 $0 + 1
	ReadRegStr $2 HKCU "SOFTWARE\${APP_NAME}" $1
	StrCpy $3 "$3$1=$2$\r$\n" ${NSIS_MAX_STRLEN}
	Goto start

	values:
	MessageBox MB_YESNO|MB_ICONEXCLAMATION "Remaining values:$\r$\n$3 $\r$\nDelete registry key anyway?" IDNO end
	DeleteRegKey HKCU "SOFTWARE\${APP_NAME}"
	Goto end

	empty:
	MessageBox MB_YESNO|MB_ICONEXCLAMATION "Registry Key is empty$\r$\nDelete the key now?" IDNO end
	DeleteRegKey HKCU "SOFTWARE\${APP_NAME}"

	end:
	Pop $0
	Pop $1
	Pop $2
	Pop $3
	Pop $4
	Pop $5
	Pop $6
	Pop $7
	Pop $8
FunctionEnd

# ################################################################################
# This function builds the custom.ini at runtime rather than to
# add it as file at compile time and then extract it at runtime.
# ################################################################################
Function WriteIni
	WriteINIStr "${CUST_INI}" "Settings" "NumFields" "8"

	WriteINIStr "${CUST_INI}" "Field 1" "Type" "GroupBox"
	WriteINIStr "${CUST_INI}" "Field 1" "Left" "20"
	WriteINIStr "${CUST_INI}" "Field 1" "Top" "10"
	WriteINIStr "${CUST_INI}" "Field 1" "Right" "-21"
	WriteINIStr "${CUST_INI}" "Field 1" "Bottom" "-18"
	WriteINIStr "${CUST_INI}" "Field 1" "Text" "User Details"

	WriteINIStr "${CUST_INI}" "Field 2" "Type" "Text"
	WriteINIStr "${CUST_INI}" "Field 2" "Left" "60"
	WriteINIStr "${CUST_INI}" "Field 2" "Top" "26"
	WriteINIStr "${CUST_INI}" "Field 2" "Right" "-61"
	WriteINIStr "${CUST_INI}" "Field 2" "Bottom" "40"
	WriteINIStr "${CUST_INI}" "Field 2" "State" "user name here"
	WriteINIStr "${CUST_INI}" "Field 2" "Minlen" "2"
	WriteINIStr "${CUST_INI}" "Field 2" "ValidateText" ""

	WriteINIStr "${CUST_INI}" "Field 3" "Type" "Text"
	WriteINIStr "${CUST_INI}" "Field 3" "Left" "60"
	WriteINIStr "${CUST_INI}" "Field 3" "Top" "50"
	WriteINIStr "${CUST_INI}" "Field 3" "Right" "-61"
	WriteINIStr "${CUST_INI}" "Field 3" "Bottom" "64"
	WriteINIStr "${CUST_INI}" "Field 3" "State" "company name here"
	WriteINIStr "${CUST_INI}" "Field 3" "Minlen" "2"
	WriteINIStr "${CUST_INI}" "Field 3" "ValidateText" ""

	WriteINIStr "${CUST_INI}" "Field 4" "Type" "Label"
	WriteINIStr "${CUST_INI}" "Field 4" "Left" "58"
	WriteINIStr "${CUST_INI}" "Field 4" "Top" "76"
	WriteINIStr "${CUST_INI}" "Field 4" "Right" "-25"
	WriteINIStr "${CUST_INI}" "Field 4" "Bottom" "88"
	WriteINIStr "${CUST_INI}" "Field 4" "Text" "plz enter your serial number in the boxes below."

	WriteINIStr "${CUST_INI}" "Field 5" "Type" "Password"
	WriteINIStr "${CUST_INI}" "Field 5" "Left" "80"
	WriteINIStr "${CUST_INI}" "Field 5" "Top" "88"
	WriteINIStr "${CUST_INI}" "Field 5" "Right" "104"
	WriteINIStr "${CUST_INI}" "Field 5" "Bottom" "100"
	WriteINIStr "${CUST_INI}" "Field 5" "State" ""
	WriteINIStr "${CUST_INI}" "Field 5" "MaxLen" "4"
	WriteINIStr "${CUST_INI}" "Field 5" "MinLen" "4"
	WriteINIStr "${CUST_INI}" "Field 5" "Flags" "GROUP|ONLY_NUMBERS"
	WriteINIStr "${CUST_INI}" "Field 5" "ValidateText" ""

	WriteINIStr "${CUST_INI}" "Field 6" "Type" "Password"
	WriteINIStr "${CUST_INI}" "Field 6" "Left" "108"
	WriteINIStr "${CUST_INI}" "Field 6" "Top" "88"
	WriteINIStr "${CUST_INI}" "Field 6" "Right" "132"
	WriteINIStr "${CUST_INI}" "Field 6" "Bottom" "100"
	WriteINIStr "${CUST_INI}" "Field 6" "State" ""
	WriteINIStr "${CUST_INI}" "Field 6" "MaxLen" "4"
	WriteINIStr "${CUST_INI}" "Field 6" "MinLen" "4"
	WriteINIStr "${CUST_INI}" "Field 6" "Flags" "ONLY_NUMBERS"
	WriteINIStr "${CUST_INI}" "Field 6" "ValidateText" ""

	WriteINIStr "${CUST_INI}" "Field 7" "Type" "Password"
	WriteINIStr "${CUST_INI}" "Field 7" "Left" "136"
	WriteINIStr "${CUST_INI}" "Field 7" "Top" "88"
	WriteINIStr "${CUST_INI}" "Field 7" "Right" "160"
	WriteINIStr "${CUST_INI}" "Field 7" "Bottom" "100"
	WriteINIStr "${CUST_INI}" "Field 7" "State" ""
	WriteINIStr "${CUST_INI}" "Field 7" "MaxLen" "4"
	WriteINIStr "${CUST_INI}" "Field 7" "MinLen" "4"
	WriteINIStr "${CUST_INI}" "Field 7" "Flags" "ONLY_NUMBERS"
	WriteINIStr "${CUST_INI}" "Field 7" "ValidateText" ""

	WriteINIStr "${CUST_INI}" "Field 8" "Type" "Password"
	WriteINIStr "${CUST_INI}" "Field 8" "Left" "164"
	WriteINIStr "${CUST_INI}" "Field 8" "Top" "88"
	WriteINIStr "${CUST_INI}" "Field 8" "Right" "188"
	WriteINIStr "${CUST_INI}" "Field 8" "Bottom" "100"
	WriteINIStr "${CUST_INI}" "Field 8" "State" ""
	WriteINIStr "${CUST_INI}" "Field 8" "MaxLen" "4"
	WriteINIStr "${CUST_INI}" "Field 8" "MinLen" "4"
	WriteINIStr "${CUST_INI}" "Field 8" "Flags" "ONLY_NUMBERS"
	WriteINIStr "${CUST_INI}" "Field 8" "ValidateText" ""
FunctionEnd
```

## License

This tutorial is provided 'as-is', without any express or implied
warranty. In no event will the author be held liable for any damages
arising from the use of this code.

Permission is granted to anyone to use this tutorial for any purpose,
including commercial applications, and to alter it and redistribute
it freely.

---

Source: [Reading and Writing the Registry - NSIS makes it easy](https://nsis.sourceforge.io/Reading_and_Writing_the_Registry_-_NSIS_makes_it_easy) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reading_and_Writing_the_Registry_-_NSIS_makes_it_easy))
