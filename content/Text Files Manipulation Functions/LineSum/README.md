# LineSum

*Author: Instructor*

## Page for NSIS 2.07 and below users

You can use the [latest version of headers](http://forums.winamp.com/showthread.php?s=&threadid=203228&goto=lastpost) (recommended) or the following function code (put the function code in your script before calling it)

## Function Description

```nsis
____________________________________________________________________________

                            LineSum
____________________________________________________________________________

Thanks Afrow UK (Based on his idea of Function "LineCount")


Get sum of lines in text file.


Syntax:
${LineSum} "[File]" $var

"[File]"      ; Input file
$var          ; Result: Sum of lines


Note:
-Error flag if input file isn't exists
```

<b>Example:</b>

```nsis
Section
	${LineSum} "C:\a.log" $R0
	; $R0="54"
SectionEnd
```

## Function Code

```nsis
Function LineSum
	!define LineSum `!insertmacro LineSumCall`

	!macro LineSumCall _FILE _RESULT
		Push `${_FILE}`
		Call LineSum
		Pop ${_RESULT}
	!macroend

	Exch $0
	Push $1
	Push $2
	ClearErrors

	IfFileExists $0 0 error
	StrCpy $2 0
	FileOpen $0 $0 r
	IfErrors error
	FileRead $0 $1
	IfErrors +3
	IntOp $2 $2 + 1
	Goto -3
	FileClose $0
	StrCpy $0 $2
	goto end

	error:
	SetErrors
	StrCpy $0 ''

	end:
	Pop $2
	Pop $1
	Exch $0
FunctionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/LineSum) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/LineSum)
