# ShellExecWait

*Author: Anders*

<div style="background-color:#FFFFDD;border:1px solid #aaaa22;color:#333311;padding:0.4em">

<b>Note:</b> NSIS v3.02 added basic support for <span style="font-family: monospace, monospace;">ExecShellWait</span>.

</div>

Basic code for waiting on a "ExecShell" (Note that you can only wait on programs, not documents or URL's)

```nsis
!include LogicLib.nsh
!include WinMessages.nsh

!macro ShellExecWait verb app param workdir show exitoutvar ; only app and show must be != "", every thing else is optional
	# define SEE_MASK_NOCLOSEPROCESS 0x40
	System::Store S

	!if "${NSIS_PTR_SIZE}" > 4
		!define /redef /math SYSSIZEOF_SHELLEXECUTEINFO 14 * ${NSIS_PTR_SIZE}
	!else ifndef SYSSIZEOF_SHELLEXECUTEINFO
		!define SYSSIZEOF_SHELLEXECUTEINFO 60
	!endif

	System::Call "*(&i${SYSSIZEOF_SHELLEXECUTEINFO})i.r0"
	System::Call \
		`*$0(i ${SYSSIZEOF_SHELLEXECUTEINFO},i 0x40,p $HWNDPARENT,t "${verb}",t '${app}',t '${param}',t "${workdir}",i ${show})p.r0`
	System::Call "shell32::ShellExecuteEx(t)(pr0)i.r1 ?e" ; (t) to trigger A/W selection

	${If} $1 <> 0
		System::Call "*$0(is,i,p,p,p,p,p,p,p,p,p,p,p,p,p.r1)" ; stack value not really used, just a fancy pop ;)
		System::Call "kernel32::WaitForSingleObject(pr1,i-1)"
		System::Call "kernel32::GetExitCodeProcess(pr1,*i.s)"
		System::Call "kernel32::CloseHandle(pr1)"
	${EndIf}

	System::Free $0

	!if "${exitoutvar}" == ""
		Pop $0
	!endif

	System::Store L

	!if "${exitoutvar}" != ""
		Pop ${exitoutvar}
	!endif
!macroend
```

```nsis
!insertmacro ShellExecWait "" '"notepad.exe"' '"c:\config.sys"' "" ${SW_SHOW} $1
MessageBox MB_OK "exitcode or error=$1"
```

---

Source: [ShellExecWait](https://nsis.sourceforge.io/ShellExecWait) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ShellExecWait))
