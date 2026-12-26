# Install on reboot

*Author: Afrow UK*

## Description

This macro can be used to install a file on reboot if the file is in use at time of installation.

## Macro(s)

```nsis
!macro InstallOnReboot Source Destination
  SetFileAttributes `${Destination}` NORMAL
  File `/oname=${Destination}.new` `${Source}`
  Delete /rebootok `${Destination}`
  Rename /rebootok `${Destination}.new` `${Destination}`
!macroend
!define InstallOnReboot `!insertmacro InstallOnReboot`

!macro DeleteOnReboot Path
  IfFileExists `${Path}` 0 +3
    SetFileAttributes `${Path}` NORMAL
    Delete /rebootok `${Path}`
!macroend
!define DeleteOnReboot `!insertmacro DeleteOnReboot`
```

Note the resetting of a files' attributes. Windows can fail to perform an operation if a file has HIDDEN+SYSTEM set.

## Usage

```nsis
${InstallOnReboot} some_file.exe $INSTDIR\some_locked_file.exe
```

```nsis
${DeleteOnReboot} $INSTDIR\some_locked_file.exe
```

Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Install_on_reboot) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Install_on_reboot)
