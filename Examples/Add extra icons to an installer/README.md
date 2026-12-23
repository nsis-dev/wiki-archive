# Add extra icons to an installer

_Author: [CancerFace](https://nsis.sourceforge.io/User:CancerFace)_

NSIS forum [thread](http://forums.winamp.com/showthread.php?s=&threadid=243640)

## Description

This example demonstrates how to add more icons to an installer and then call and display them on some part of the installer.

## Screenshot

![DropDown](https://nsis.sourceforge.io/mediawiki/images/c/c7/DropDown.png)

## Code

Create a file called '`header.cmd`' and place it inside your project directory. This file should contain the following:

```bat
@echo off
"%ProgramFiles%\Resource Hacker\ResHacker.exe" -add "%TEMP%\exehead.dat", "%TEMP%\exehead.dat", "%~dps0icons\SomeIcon.ico" , ICONGROUP,101,
upx --best --compress-icons=0 "%TEMP%\exehead.dat"
```

The above will add an icon called `SomeIcon.ico` located in a subfolder called icons within your project's folder to the header of the installer and then will compress the header using [UPX](http://upx.sourceforge.net/)

In order to add the extra icon to the header of the installer use inside your NSIS script the following:

```nsis
!packhdr "$%TEMP%\exehead.dat" "header.cmd"
```

The icon can be loaded and displayed now by using the following code:

```nsis
!define LR_SHARED 0x8000
!define IMAGE_ICON 1
# Get a handle for some window on $R1 and some field on that window on $R2 (define those somewhere)
FindWindow $R1 "#32770" "" $HWNDPARENT
StrCpy $R2 1239
GetDlgItem $0 $R1 $R2
System::Call "kernel32::GetModuleFileNameA(i 0, t .R0, i 1024) i r1"
System::Call "kernel32::GetModuleHandleA(t R0)i .r2"
System::Call "user32::LoadImage(i r2, i 101, i ${IMAGE_ICON}, , , i ${LR_SHARED}) i.R0"
SendMessage $0 ${STM_SETICON} $R0 0
```

## Resources and Links

- NSIS forum [thread](http://forums.winamp.com/showthread.php?s=&threadid=243640)
- [Resource Hacker](http://www.angusj.com/resourcehacker/)
- [UPX](http://upx.sourceforge.net/)

API Functions used:

- [`GetModuleFileName`](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/dllproc/base/getmodulefilename.asp)
- [`GetModuleHandle`](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/dllproc/base/getmodulehandle.asp)
- [`LoadImage`](http://msdn.microsoft.com/library/en-us/winui/winui/windowsuserinterface/resources/introductiontoresources/resourcereference/resourcefunctions/loadimage.asp?frame=true)

---

Source: [Add extra icons to an installer](https://nsis.sourceforge.io/Add_extra_icons_to_an_installer) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Add_extra_icons_to_an_installer))
