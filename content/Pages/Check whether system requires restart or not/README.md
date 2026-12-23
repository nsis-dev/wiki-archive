# Check whether system requires restart or not

*Author: aman_ansari*

## Description

Using this function you can determine whether your system requires a restart or not. This can be useful when you are running external setup applications or want to check whether previously installers applications require a restart.

To check whether your own installer requires a restart (when using /REBOOTOK parameters), use IfRebootFlag (see documentation).

## Usage

```nsis
Push $R1
Call RestartRequired
Exch $R1
StrCmp $R1 "1" RestartRequired RestartNotRequired
```

## The Function

```nsis
Function RestartRequired
	Exch $R1 ; Original Variable
	Push $R2
	Push $R3 ; Counter Variable

	StrCpy $R1 "0" 1 ; initialize variable with 0
	StrCpy $R3 "0" 0 ; Counter Variable

	; First Check Current User RunOnce Key
	EnumRegValue $R2 HKCU "Software\Microsoft\Windows\CurrentVersion\RunOnce" $R3
	StrCmp $R2 "" 0 FoundRestart

	; Next Check Local Machine Key
	EnumRegValue $R2 HKLM "Software\Microsoft\Windows\CurrentVersion\RunOnce" $R3
	StrCmp $R2 "" ExitFunc 0

	FoundRestart:
	StrCpy $R1 "1" 1

	ExitFunc:
	Pop $R3
	Pop $R2
	Exch $R1
FunctionEnd
```

---

Source: [Check whether system requires restart or not](https://nsis.sourceforge.io/Check_whether_system_requires_restart_or_not) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Check_whether_system_requires_restart_or_not))
