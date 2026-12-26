# GetExeName

*Author: Instructor*

## Page for NSIS 2.07 and below users

You can use the [latest version of headers](http://forums.winamp.com/showthread.php?s=&threadid=203228&goto=lastpost) (recommended) or the following function code (put the function code in your script before calling it)

## Function Description

```nsis
____________________________________________________________________________

                            GetExeName
____________________________________________________________________________


Get installer filename (with valid case for Windows 98/Me).


Syntax:
${GetExeName} $var
```

<b>Example:</b>

```nsis
Section
	${GetExeName} $R0
	; $R0="C:\ftp\program.exe"
SectionEnd
```

## Function Code

```nsis
Function GetExeName
	!define GetExeName `!insertmacro GetExeNameCall`

	!macro GetExeNameCall _RESULT
		Call GetExeName
		Pop ${_RESULT}
	!macroend

	Push $0
	Push $1
	Push $2
	System::Call /NOUNLOAD 'kernel32::GetModuleFileNameA(i 0, t .r0, i 1024)'
	System::Call 'kernel32::GetLongPathNameA(t r0, t .r1, i 1024)i .r2'
	StrCmp $2 error +2
	StrCpy $0 $1
	Pop $2
	Pop $1
	Exch $0
FunctionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/GetExeName) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/GetExeName)
