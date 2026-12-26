# GetExePath

*Author: Instructor*

## Page for NSIS 2.07 and below users

You can use the [latest version of headers](http://forums.winamp.com/showthread.php?s=&threadid=203228&goto=lastpost) (recommended) or the following function code (put the function code in your script before calling it)

## Function Description

```nsis
____________________________________________________________________________

                            GetExePath
____________________________________________________________________________


Get installer pathname ($EXEDIR with valid case for Windows 98/Me).


Syntax:
${GetExePath} $var
```

<b>Example:</b>

```nsis
Section
	${GetExePath} $R0
	; $R0="C:\ftp"
SectionEnd
```

## Function Code

```nsis
Function GetExePath
	!define GetExePath `!insertmacro GetExePathCall`

	!macro GetExePathCall _RESULT
		Call GetExePath
		Pop ${_RESULT}
	!macroend

	Push $0
	Push $1
	Push $2
	StrCpy $0 $EXEDIR
	System::Call 'kernel32::GetLongPathNameA(t r0, t .r1, i 1024)i .r2'
	StrCmp $2 error +2
	StrCpy $0 $1
	Pop $2
	Pop $1
	Exch $0
FunctionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/GetExePath) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/GetExePath)
