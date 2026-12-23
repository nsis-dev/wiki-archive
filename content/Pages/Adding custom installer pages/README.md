# Adding custom installer pages

*Author: Afrow UK*

## Description

One of the more common questions that get asked is how to add custom pages/dialogs to one's installer. You may want to get some user input and take action depending on that input.

InstallOptions was the first way to add custom dialogs, with basic controls support such as text boxes, directory request fields and so on. There is also the <a href="https://web.archive.org/web/2026/https://nsis.sourceforge.io/InstallOptionsEx_plug-in">InstallOptionsEx plug-in</a> for more advanced dialogs with more controls and events.

There are other plug-ins out there now to display a range of dialogs, such as the <a href="https://web.archive.org/web/2026/https://nsis.sourceforge.io/nsWeb_plug-in">nsWeb plug-in</a>, the <a href="https://web.archive.org/web/2026/https://nsis.sourceforge.io/PassDialog_plug-in">PassDialog plug-in</a>, the <a href="https://web.archive.org/web/2026/https://nsis.sourceforge.io/EmbeddedLists_plug-in">EmbeddedLists plug-in</a> and now the nsDialogs plug-in with NSIS (to serve as a replacement for InstallOptions).

To generate the InstallOptions INI files, <a href="https://web.archive.org/web/2026/https://nsis.sourceforge.io/List_of_InstallOptions_form_designers" title="see this list of form designers">see this list of form designers</a>.

## InstallOptions Code Snippet \#1

This is the least complicated script with no run-time events or dialog manipulation.

```nsis
!include "MUI.nsh"

OutFile "myCustomPage.exe"

Page custom MyCustomPage MyCustomLeave

Function MyCustomPage
	# If you need to skip the page depending on a condition, call Abort.
	ReserveFile "InstallOptionsFile.ini"
	!insertmacro MUI_INSTALLOPTIONS_EXTRACT "InstallOptionsFile.ini"
	!insertmacro MUI_INSTALLOPTIONS_DISPLAY "InstallOptionsFile.ini"
FunctionEnd

Function MyCustomLeave
	# Form validation here. Call Abort to go back to the page.
	# Use !insertmacro MUI_INSTALLOPTIONS_READ $Var "InstallOptionsFile.ini" ...
	# to get values.
FunctionEnd

Section Dummy
SectionEnd
```

## InstallOptions Code Snippet \#2

This code demonstrates modifying the dialog at run time to highlight a field that has not been filled in.

```nsis
!include LogicLib.nsh
...

Page custom MyCustomPage MyCustomLeave

Function MyCustomPage
	ReserveFile "InstallOptionsFile.ini"
	!insertmacro MUI_INSTALLOPTIONS_EXTRACT "InstallOptionsFile.ini"
	!insertmacro MUI_INSTALLOPTIONS_DISPLAY "InstallOptionsFile.ini"
FunctionEnd

Function MyCustomLeave
	# Get control window handle.
	!insertmacro MUI_INSTALLOPTIONS_READ $R0 "InstallOptionsFile.ini" "Field 1" "HWND"
	# Check if text has been entered in field 1.
	!insertmacro MUI_INSTALLOPTIONS_READ $R1 "InstallOptionsFile.ini" "Field 1" "State"

	# Make field background red!
	${If} $R1 == ""
		SetCtlColors $R1 0x000000 0xFF0000
		Abort # Go back to page.
		# Reset field colours.
	${Else}
		SetCtlColors $R1 0x000000 0xFFFFFF
	${EndIf}
FunctionEnd
```

## InstallOptions Code Snippet \#3

This code demonstrates manipulating the dialog at run time before it is displayed. This works a bit like InstallOptions Code Snippet \#2.

```nsis
Page custom MyCustomPage MyCustomLeave

Function MyCustomPage
	ReserveFile "InstallOptionsFile.ini"
	!insertmacro MUI_INSTALLOPTIONS_EXTRACT "InstallOptionsFile.ini"
	!insertmacro MUI_INSTALLOPTIONS_INITDIALOG "InstallOptionsFile.ini"

	# Get the control window handle.
	!insertmacro MUI_INSTALLOPTIONS_READ $R0 "InstallOptionsFile.ini" "Field 1" "HWND"
	# Make the field background colour red.
	SetCtlColors $R0 0x000000 0xFF0000

	!insertmacro MUI_INSTALLOPTIONS_SHOW
FunctionEnd

Function MyCustomLeave
	# Form validation here. Call Abort to go back to the page.
	# Use !insertmacro MUI_INSTALLOPTIONS_READ $Var "InstallOptionsFile.ini" ...
	# to get values.
FunctionEnd
```

## InstallOptions Code Snippet \#4

This code shows how to do something when a button is pressed on your custom page. You need Flags=NOTIFY on your button field in the INI file.

```nsis
!include LogicLib.nsh
...

Page custom MyCustomPage MyCustomLeave

Function MyCustomPage
	ReserveFile "InstallOptionsFile.ini"
	!insertmacro MUI_INSTALLOPTIONS_EXTRACT "InstallOptionsFile.ini"
	!insertmacro MUI_INSTALLOPTIONS_DISPLAY "InstallOptionsFile.ini"
FunctionEnd

Function MyCustomLeave
	# Find out which field event called us. 0 = Next button called us.
	!insertmacro MUI_INSTALLOPTIONS_READ $R0 "InstallOptionsFile.ini" "Settings" "State"

	${If} $R0 == 1 # Field 1.
		# Do something useful here and then go back to the page.
		Abort
	${EndIf}
FunctionEnd
```

---

Source: [Adding custom installer pages](https://nsis.sourceforge.io/Adding_custom_installer_pages) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Adding_custom_installer_pages))
