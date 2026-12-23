# Setting Environment Variables Examples

_Author: [Red Wine](https://nsis.sourceforge.io/User:Red_Wine)_

## Description

The following examples about setting environment variables are based on [Setting Environment Variables](https://nsis.sourceforge.io/Setting_Environment_Variables) by [KiCHiK](https://nsis.sourceforge.io/User:kichik) and provided for the subject [on this forum thread](http://forums.winamp.com/showthread.php?s=&postid=2084244).\
Requires [KiCHiK](https://nsis.sourceforge.io/User:kichik)'s [`WriteEnvStr.nsh`](http://nsis.sourceforge.net/Setting_Environment_Variables).

## The Code

Case 1.
If you want to set an environment variable only for the installer process and its sub-processes use:

```nsis
!define JAVA_HOME "d:\JDK1.6"
!define APP_HOME "d:\application"

Section "Add Env Var"
	ReadEnvStr $R0 "PATH"
	MessageBox MB_OK "$R0"
	StrCpy $R0 "$R0;${JAVA_HOME};${APP_HOME}"
	System::Call 'KERNEL32::SetEnvironmentVariable(t "PATH", t R0)i.r2'
	ReadEnvStr $R0 "PATH"
	MessageBox MB_OK "$R0"
SectionEnd
```

Case 2.
If you want to set an environment variable for the installer process and its sub-processes.Also that will stick for every other process and after reboots too...

```nsis
!define JAVA_HOME "d:\JDK1.5"
!define APP_HOME "d:\application"

!include WriteEnvStr.nsh

Section "Add Env Var"
	!ifdef ALL_USERS
		!define ReadEnvStr_RegKey 'HKLM "SYSTEM\CurrentControlSet\Control\Session Manager\Environment"'
	!else
		!define ReadEnvStr_RegKey 'HKCU "Environment"'
	!endif

	Push JAVA_HOME
	Push "${JAVA_HOME}"
	Call WriteEnvStr
	Push APP_HOME
	Push "${APP_HOME}"
	Call WriteEnvStr

	ReadEnvStr $R0 "PATH"
	MessageBox MB_OK "$R0"
	; ensure that is written valid for NT only
	ReadRegStr $0 ${ReadEnvStr_RegKey} "JAVA_HOME"
	ReadRegStr $1 ${ReadEnvStr_RegKey} "APP_HOME"
	StrCpy $R0 "$R0;$0;$1"
	; or just this
	; StrCpy $R0 "$R0;${JAVA_HOME};${APP_HOME}"
	System::Call 'Kernel32::SetEnvironmentVariable(t "PATH", t R0)i.r2'
	ReadEnvStr $R0 "PATH"
	MessageBox MB_OK "$R0"
	WriteUninstaller "$EXEDIR\uninst.exe"
SectionEnd

# ...
Section uninstall
	# remove the variable
	Push JAVA_HOME
	Call un.DeleteEnvStr
	Push APP_HOME
	Call un.DeleteEnvStr
SectionEnd
```

## License

This function is provided 'as-is', without any express or implied
warranty. In no event will the author be held liable for any damages
arising from the use of this function.

Permission is granted to anyone to use this function for any purpose,
including commercial applications, and to alter it and redistribute
it freely.

---

Source: [Setting Environment Variables Examples](https://nsis.sourceforge.io/Setting_Environment_Variables_Examples) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Setting_Environment_Variables_Examples))
