# PowerShell support

*Author: CharlesB*

## Description

These macros simplify PowerShell use in NSIS, and overcome a bug of PowerShell v2, [described here](http://forums.winamp.com/showthread.php?p=2969465), and [reported here](http://connect.microsoft.com/PowerShell/feedback/details/572313/powershell-exe-can-hang-if-stdin-is-redirected)).

PowerShellExec and PowerShellExecLog respectively place the script output on the stack and in the log window.

The same goes for PowerShellExecFile and PowerShellExecFileLog, which are used to execute a PowerShell script file.

If execution fails, the error level is set to 2.

## How to use

Save the script in a file named psexec.nsh, and place it next to your .nsi (or in the NSIS include directory). Then in your script, put an `!include psexec.nsh`, and call it like this

```nsis
${PowerShellExec} "echo 'hello powershell'"
Pop $R1 ; $R1 is "hello powershell"

InitPluginsDir
SetOutput $PLUGINSDIR\Powershell
File script.ps1
${PowerShellExecFileLog} "$PLUGINSDIR\Powershell\script.ps1"
```

In your PS commands, remember to escape the dollar sign by doubling it:

```nsis
${PowerShellExec} "echo $$ProgramFiles"
```

## Pitfalls

Be aware that as long as the installer is a 32 bit process, the PowerShell interpreter is also in 32 bit. This can cause redirections in filesystem, registry and environment variables when running or 64 bit systems (see <a href="https://en.wikipedia.org/wiki/wikipedia%3AWoW64" title=":wikipedia:WoW64">:wikipedia:WoW64</a>)

Also I found that executing a file directly from <a href="https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/%24PLUGINSDIR">$PLUGINSDIR</a> caused errors in script execution, and that saving it in a <a href="https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/%24PLUGINSDIR">$PLUGINSDIR</a> subfolder prevented the errors.

## The Script

```nsis
!ifndef PSEXEC_INCLUDED
	!define PSEXEC_INCLUDED

	!macro PowerShellExecMacro PSCommand
		InitPluginsDir
		; Save command in a temp file
		Push $R1
		FileOpen $R1 $PLUGINSDIR\tempfile.ps1 w
		FileWrite $R1 "${PSCommand}"
		FileClose $R1
		Pop $R1

		!insertmacro PowerShellExecFileMacro "$PLUGINSDIR\tempfile.ps1"
	!macroend

	!macro PowerShellExecLogMacro PSCommand
		InitPluginsDir
		; Save command in a temp file
		Push $R1
		FileOpen $R1 $PLUGINSDIR\tempfile.ps1 w
		FileWrite $R1 "${PSCommand}"
		FileClose $R1
		Pop $R1

		!insertmacro PowerShellExecFileLogMacro "$PLUGINSDIR\tempfile.ps1"
	!macroend

	!macro PowerShellExecFileMacro PSFile
		!define PSExecID ${__LINE__}
		Push $R0

		nsExec::ExecToStack 'powershell -inputformat none -ExecutionPolicy RemoteSigned -File "${PSFile}"  '

		Pop $R0 ; return value is first on stack
		; script output is second on stack, leave on top of it
		IntCmp $R0 0 finish_${PSExecID}
		SetErrorLevel 2

		finish_${PSExecID}:
		Exch ; now $R0 on top of stack, followed by script output
		Pop $R0
		!undef PSExecID
	!macroend

	!macro PowerShellExecFileLogMacro PSFile
		!define PSExecID ${__LINE__}
		Push $R0

		nsExec::ExecToLog 'powershell -inputformat none -ExecutionPolicy RemoteSigned -File "${PSFile}"  '
		Pop $R0 ; return value is on stack
		IntCmp $R0 0 finish_${PSExecID}
		SetErrorLevel 2

		finish_${PSExecID}:
		Pop $R0
		!undef PSExecID
	!macroend

	!define PowerShellExec "!insertmacro PowerShellExecMacro"
	!define PowerShellExecLog "!insertmacro PowerShellExecLogMacro"
	!define PowerShellExecFile "!insertmacro PowerShellExecFileMacro"
	!define PowerShellExecFileLog "!insertmacro PowerShellExecFileLogMacro"

!endif
```

## Version History

\[Update 2014-01-07\]  
Initial version

---

Source: [PowerShell support](https://nsis.sourceforge.io/PowerShell_support) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/PowerShell_support))
