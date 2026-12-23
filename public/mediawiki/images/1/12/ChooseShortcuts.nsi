!include nsDialogs.nsh
!include LogicLib.nsh

Name hello
OutFile hello_setup.exe

XPStyle on

InstallDir "$PROGRAMFILES\Hello World"

Var Dialog
Var Label
Var Checkbox
Var Checkbox_State

Page license
Page directory
Page custom OptionsDialogsPage OptionsDialogsPageLeave
Page instfiles

Function OptionsDialogsPage

	nsDialogs::Create 1018
	Pop $Dialog

	${If} $Dialog == error
		Abort
	${EndIf}

	${NSD_CreateLabel} 0 0 100% 12u "Options"
	Pop $Label

	${NSD_CreateCheckbox} 0 30u 100% 10u "&Create Desktop Shortcut"
	Pop $Checkbox

	${If} $Checkbox_State == ${BST_CHECKED}
		${NSD_Check} $Checkbox
	${EndIf}

	# alternative for the above ${If}:
	#${NSD_SetState} $Checkbox_State

        ${NSD_OnClick} $Checkbox OptionsDialogsOnChange
	nsDialogs::Show

FunctionEnd

Function OptionsDialogsPageLeave

	${NSD_GetState} $Checkbox $Checkbox_State

FunctionEnd

Function OptionsDialogsOnChange

  Pop $1
  ${NSD_GetState} $Checkbox $Checkbox_State

FunctionEnd

Section "Hello" SEC01
        SetOutPath $INSTDIR
        File "hello.txt"

        ${If} $Checkbox_State == ${BST_CHECKED}
            CreateShortCut "$DESKTOP\hello.lnk" "$INSTDIR\hello.txt"
        ${EndIf}
	DetailPrint "Hello ..."
SectionEnd

Section -Post
  WriteUninstaller "$INSTDIR\uninst.exe"
SectionEnd

Function un.onUninstSuccess
  HideWindow
  MessageBox MB_ICONINFORMATION|MB_OK "$(^Name) was successfully removed from your computer."
FunctionEnd

Function un.onInit
  MessageBox MB_ICONQUESTION|MB_YESNO|MB_DEFBUTTON2 "Are you sure you want to completely remove $(^Name) and all of its components?" IDYES +2
  Abort
FunctionEnd

Section Uninstall

  Delete "$DESKTOP\hello.lnk"

  Delete "$INSTDIR\hello.txt"
  RMDir "$INSTDIR"

SectionEnd