# Delete dirs / files in a directory except one dir / file

*Author: Afrow UK*

## RmDirsButOne (Dirs)

This first function will delete all subdirectories in a directory except one directory.

### Usage

```nsis
Push "main dir path"
Push "dir to exclude"
Call RmDirsButOne
```

### The Function

```nsis
Function RmDirsButOne
	Exch $R0 ; exclude dir
	Exch
	Exch $R1 ; route dir
	Push $R2
	Push $R3

	ClearErrors
	FindFirst $R3 $R2 "$R1\*.*"
	IfErrors Exit

	Top:
	StrCmp $R2 "." Next
	StrCmp $R2 ".." Next
	StrCmp $R2 $R0 Next
	IfFileExists "$R1\$R2\*.*" 0 Next
	RMDir /r "$R1\$R2"

	# Goto Exit ;uncomment this to stop it being recursive (delete only one dir)

	Next:
	ClearErrors
	FindNext $R3 $R2
	IfErrors Exit
	Goto Top

	Exit:
	FindClose $R3

	Pop $R3
	Pop $R2
	Pop $R1
	Pop $R0
FunctionEnd
```

## RmFilesButOne (Files)

This second function will delete all files in a directory except one file.

### Usage

```nsis
Push "main dir path"
Push "file to exclude"
Call RmFilesButOne
```

### The Function

```nsis
Function RmFilesButOne
	Exch $R0 ; exclude file
	Exch
	Exch $R1 ; route dir
	Push $R2
	Push $R3

	FindFirst $R3 $R2 "$R1\*.*"
	IfErrors Exit

	Top:
	StrCmp $R2 "." Next
	StrCmp $R2 ".." Next
	StrCmp $R2 $R0 Next
	IfFileExists "$R1\$R2\*.*" Next
	Delete "$R1\$R2"

	# Goto Exit ;uncomment this to stop it being recursive (delete only one file)

	Next:
	ClearErrors
	FindNext $R3 $R2
	IfErrors Exit
	Goto Top

	Exit:
	FindClose $R3

	Pop $R3
	Pop $R2
	Pop $R1
	Pop $R0
FunctionEnd
```

-Stu (Afrow UK)

---

Source: [Delete dirs / files in a directory except one dir / file](https://nsis.sourceforge.io/Delete_dirs_/_files_in_a_directory_except_one_dir_/_file) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Delete_dirs_/_files_in_a_directory_except_one_dir_/_file))
