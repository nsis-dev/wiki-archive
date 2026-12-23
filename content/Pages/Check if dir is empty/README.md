# Check if dir is empty

*Author: camillo*

## Description

Because "ifFileExists" uses the format "ifFileExists 'Directory\\\*.\*'" to determine whether the -directory- exists or not, you can't use it to check whether the directory is empty or not.\
Here is a simple but useful function to check whether a directory is empty. Based largely on [http://nsis.sourceforge.net/Delete_dir_only_if_empty](../Delete%20dir%20only%20if%20empty/README.md) .

## How To Use

```nsis
Push <directory>
Call isEmptyDir
Pop <result>
```

## Example

```nsis
Push "c:\somedir\"
Call isEmptyDir
Pop $0
StrCmp $0 1 0 +2
MessageBox MB_OK "Directory is empty"
StrCmp $0 0 0 +2
MessageBox MB_OK "Directory is NOT empty"
```

## The Function

```nsis
Function isEmptyDir
	# Stack ->                    # Stack: <directory>
	Exch $0 # Stack: $0
	Push $1 # Stack: $1, $0
	FindFirst $0 $1 "$0\*.*"
	StrCmp $1 "." 0 _notempty
	FindNext $0 $1
	StrCmp $1 ".." 0 _notempty
	ClearErrors
	FindNext $0 $1
	IfErrors 0 _notempty
	FindClose $0
	Pop $1 # Stack: $0
	StrCpy $0 1
	Exch $0 # Stack: 1 (true)
	Goto _end

	_notempty:
	FindClose $0
	ClearErrors
	Pop $1 # Stack: $0
	StrCpy $0 0
	Exch $0 # Stack: 0 (false)

	_end:
FunctionEnd
```

---

Source: [Check if dir is empty](https://nsis.sourceforge.io/Check_if_dir_is_empty) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Check_if_dir_is_empty))
