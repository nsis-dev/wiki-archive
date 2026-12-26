# FileCopy

*Author: Joel*

## Description

This macro causes "CopyFiles" not to set the error flag when copying files to an non-existant folder by first attempting to create the destination folder.

## How To Use

```nsis
${FileCopy} `filespec_on_destsys` `destination_path`
```

## The Script

```nsis
!define FileCopy `!insertmacro FileCopy`
!macro FileCopy FilePath TargetDir
  CreateDirectory `${TargetDir}`
  CopyFiles `${FilePath}` `${TargetDir}`
!macroend
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/FileCopy) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/FileCopy)
