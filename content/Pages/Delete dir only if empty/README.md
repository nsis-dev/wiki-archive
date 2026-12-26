# Delete dir only if empty

*Author: camillo*

:::caution
RMDir without the /r switch will only delete empty directories, no extra code is required.
:::

## Description

Here is a simple but useful function to delete a directory ONLY if it is empty.

''' You can now delete empty directories by simply using RMDir without the /r switch.

## How To Use

Put directory in \$0 and call the function.

## Example

```nsis
StrCpy $0 "$SMPROGRAMS\PwStore"
Call un.DeleteDirIfEmpty
```

## The Function

```nsis
Function un.DeleteDirIfEmpty
	FindFirst $R0 $R1 "$0\*.*"
	StrCmp $R1 "." 0 NoDelete
	FindNext $R0 $R1
	StrCmp $R1 ".." 0 NoDelete
	ClearErrors
	FindNext $R0 $R1
	IfErrors 0 NoDelete
	FindClose $R0
	Sleep 1000
	RMDir "$0"

	NoDelete:
	FindClose $R0
FunctionEnd
```

Comments to 'camillo@rockit.it'

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Delete_dir_only_if_empty) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Delete_dir_only_if_empty)
