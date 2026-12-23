# Add uninstall information to Add/Remove Programs

*Author: Konrad*

## How To Use

Create a key with your product name under **HKLM\Software\Microsoft\Windows\CurrentVersion\Uninstall** to add entries to the "Add/Remove Programs" section in the Control Panel.

For Windows NT (NT4/2000/XP/Vista and higher), it's also possible to create the key in the **HKCU** hive, so it will only appear for the current user.

There are several values you can write to the key to give additional information about your application and the uninstaller.

Write a value using the WriteRegStr command (for strings) or WriteRegDWORD command (for DWORD values).

Example:

```nsis
WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\Product" "DisplayName" "Application Name"
```

## Required values

- *DisplayName* (string) - Name of the application
- *UninstallString* (string) - Path and filename of the uninstaller. You should **always** quote the path to make sure spaces in the path will not disrupt Windows to find the uninstaller. To escape quotes, use single quotes unless a variables is included, in which case an escape sequence will have to be used. The escape sequence is this: \$\\

Consider this example. Your company is called 'Great Northern Software Co' and you are installing their latest super software 'Image Maker'. What you want to do is to have a new key created in the Software\Microsoft\Windows\CurrentVersion\Uninstall section of HKLM. The key will be the name of the software, and it will have two subkeys, one with the display name of the software and the other the location of the uninstall program.

```nsis
WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\ImageMaker" "DisplayName" \
	"Image Maker -- super software from Great Northern"
WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\ImageMaker" "UninstallString" \
	'"$INSTDIR\uninstall.exe"'
```

Once these are executed you will see the display name appear in the Add/Remove programs section of control panel.

Two things to point out. First, you must use backslashes. I do a lot of Java/Unix work, so I need to make this clear. And second, you should add a delete key command to your uninstaller section, so the name will be removed from the list when your uninstaller completes. If you don't do this your name will still be there, but windows will see this as a problem (ie it will say the entry is corrupt).

```nsis
DeleteRegKey HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\ImageMaker"
```

## Recommended values

- *QuietUninstallString* (string) - Path and filename of the uninstaller and also a switch that uninstalls without a visible window. Most corporations need to install and uninstall silently. This ability should be included whenever possible. Similar to UninstallString, you should **always** quote the path to make sure spaces in the path will not disrupt Windows to find the uninstaller.

```nsis
WriteRegStr HKLM "Software\Microsoft\Windows\CurrentVersion\Uninstall\ImageMaker" "QuietUninstallString" \
	'"$INSTDIR\uninstall.exe" /S'
```

## Optional values

See [here](http://windowssucks.wordpress.com/win-registry-uninstall-values/) for a more detailed description and hints. InstallLocation, Publisher and "ProductVersion" are documented as required to pass [<abbr title="Windows App Certification Kit">WACK</abbr>](https://msdn.microsoft.com/en-us/library/windows/desktop/mt637085#cleanReversibleInstall) but InstallLocation does seem to be optional when testing. "ProductVersion" means VersionMajor+VersionMinor and/or DisplayVersion.

**Supported on:** *Windows XP*, but note that it is perfectly allowed to add these entries to older versions of windows also, the additional info just does not show up.

- *InstallLocation* (string) - Installation directory (\$INSTDIR)
- *InstallDate* (string) - Install date in yyyyMMdd format. [Windows uses the keys modified date](https://blogs.msdn.microsoft.com/oldnewthing/20180522-00/?p=98805) if not present.
- *DisplayIcon* (string) - Path, filename and index of of the icon that will be displayed next to your application name

<!-- -->

- *Publisher* (string) - (Company) name of the publisher

<!-- -->

- *ModifyPath* (string) - Path and filename of the application modify program
- *InstallSource* (string) - Location where the application was installed from
- *Language* (DWORD) - \$Language

<!-- -->

- *ProductID* (string) - Product ID of the application
- *Readme* (string) - Path (File or URL) to readme information
- *RegOwner* (string) - Registered owner of the application
- *RegCompany* (string) - Registered company of the application

<!-- -->

- *HelpLink* (string) - Link to the support website
- *HelpTelephone* (string) - Telephone number for support

<!-- -->

- *URLUpdateInfo* (string) - Link to the website for application updates
- *URLInfoAbout* (string) - Link to the application home page

<!-- -->

- *DisplayVersion* (string) - Displayed version of the application
- *VersionMajor* (DWORD) - Major version number of the application
- *VersionMinor* (DWORD) - Minor version number of the application

<!-- -->

- *NoModify* (DWORD) - 1 if uninstaller has no option to modify the installed application
- *NoRepair* (DWORD) - 1 if the uninstaller has no option to repair the installation

<!-- -->

- *SystemComponent* (DWORD) - Set 1 to prevents display of the application in the Programs List of the Add/Remove Programs in the Control Panel.

<!-- -->

- *EstimatedSize* (DWORD) - The size of the installed files (in KB)

<!-- -->

- *Comments* (string) - A comment describing the installer package

If both NoModify and NoRepair are set to 1, the button displays "Remove" instead of "Modify/Remove".

**Supported on:** *Windows XP Service Pack 2*.

- [*ParentKeyName*](https://docs.microsoft.com/en-us/windows/win32/shell/cpl-setprogramaccess#filtering-the-add-or-remove-programs-list) (string) - If the program is an update of a parent program, specify the parent program subkey name. If "OperatingSystem", it's an update for Windows.
- *ParentDisplayName* (string) - If the program is an update of a parent program, specify the parent program name (as specified on the parent's "DisplayName").

## Computing EstimatedSize

It's strongly recomended to include an EstimatedSize field in your unninstall entry, so that correct size information appears in the "Add or Remove Programs" applet. Without such an entry Windows will turn to guessing, and the heuristics involved are quite [fragile](http://blogs.msdn.com/b/oldnewthing/archive/2004/07/09/178342.aspx).

**Method 1:** Use \${GetSize} to fill in the EstimatedSize value. This assumes the simple case where there is one main directory with most of your files (including subdirs):

```nsis
!define ARP "Software\Microsoft\Windows\CurrentVersion\Uninstall\${APPNAME}"
!include "FileFunc.nsh"

Section "Install"

	; [...copy all files here, before GetSize...]

	${GetSize} "$INSTDIR" "/S=0K" $0 $1 $2
	IntFmt $0 "0x%08X" $0
	WriteRegDWORD HKLM "${ARP}" "EstimatedSize" "$0"

SectionEnd
```

**Method 2:** Compute the sum of all components installed sizes. This method is much faster, especialy for a large program, but it requires correct size info stored in the section itself. For example, if the section generates large data files in the install directory, and these files are not included via *File* but generated at installer runtime, then you need to account for the extra space using *AddSize*

```nsis
!include LogicLib.nsh

; Return on top of stack the total size of the selected (installed) sections, formated as DWORD
; Assumes no more than 256 sections are defined
Var GetInstalledSize.total

Function GetInstalledSize
	Push $0
	Push $1
	StrCpy $GetInstalledSize.total 0

	${ForEach} $1 0 256 + 1
		${If} ${SectionIsSelected} $1
			SectionGetSize $1 $0
			IntOp $GetInstalledSize.total $GetInstalledSize.total + $0
		${EndIf}

		; Error flag is set when an out-of-bound section is referenced
		${If} ${errors}
			${Break}
		${EndIf}
	${Next}

	ClearErrors
	Pop $1
	Pop $0
	IntFmt $GetInstalledSize.total "0x%08X" $GetInstalledSize.total
	Push $GetInstalledSize.total
FunctionEnd
```

## With a MultiUser Installer

For an [MultiUser](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/MultiUser/Readme.html) installer (that is, one that can install the application for all users or for only the current user), you can't always write to HKLM. To get around this, you can do something like the following:

```nsis
!define UNINST_KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\ImageMaker"
; ...
!define MULTIUSER_INSTALLMODE_COMMANDLINE
; ...
!include "MultiUser.nsh"

; ...
Section "Install"
	; ...

	WriteRegStr SHCTX "${UNINST_KEY}" "DisplayName" "Image Maker"
	WriteRegStr SHCTX "${UNINST_KEY}" "UninstallString" '"$INSTDIR\uninstall.exe" /$MultiUser.InstallMode'
	WriteRegStr SHCTX "${UNINST_KEY}" "QuietUninstallString" '"$INSTDIR\uninstall.exe" /$MultiUser.InstallMode /S'

	WriteUninstaller $INSTDIR\uninstall.exe

	; ...
SectionEnd

Section "Uninstall"
	; ...

	DeleteRegKey SHCTX "${UNINST_KEY}"
SectionEnd
```

Key points (see also [this forum thread](http://forums.winamp.com/showthread.php?t=289071)):

- use SHCTX (SHELL_CONTEXT) instead of HKLM; SHCTX will be either HKLM (when installing for all users) or HKCU (when installing for the current user)
- the \$MultiUser.InstallMode variable is either AllUsers or CurrentUser; passing it as part of the uninstall string lets the uninstaller know whether it should remove the uninstall key from HKLM or HKCU; in order to make this work, you have to define MULTIUSER_INSTALLMODE_COMMANDLINE

---

Source: [Add uninstall information to Add/Remove Programs](https://nsis.sourceforge.io/Add_uninstall_information_to_Add/Remove_Programs) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Add_uninstall_information_to_Add/Remove_Programs))
