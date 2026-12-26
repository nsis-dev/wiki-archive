# Get Disk Volume Serial Number

*Author: b_avery@yahoo.com*

## Description

Do you need to find out the Disc Serial Number, well here you go, $0 - Drive to check returns the Disc Serial Number

```nsis
; $0 - Drive to check returns the Disc Serial Number
Function GetDiskVolumeSerialNumber
  !define GetVolumeInformation "Kernel32::GetVolumeInformation(t,t,i,*i,*i,*i,t,i) i"
  System::Call '${GetVolumeInformation}("$0",,${NSIS_MAX_STRLEN},.r0,,,,${NSIS_MAX_STRLEN})'
FunctionEnd  ;GetDiskVolumeSerialNumber
```

This has been created as a result of:

<http://forums.winamp.com/showthread.php?postid=1320397#post1320397>

To then convert this serial number into hexadecimal:

```nsis
IntFmt $0 "%08X" $0
```

## Macro

This macro was created from the code above by Chris Morgan.

```nsis
!define _GetVolumeInformationSysCall "Kernel32::GetVolumeInformation(t,t,i,*i,*i,*i,t,i) i"
!macro GetDiskVolumeSerialNumber _SERIAL _DRIVE
  Push $0
  System::Call '${_GetVolumeInformationSysCall}("${_DRIVE}",,${NSIS_MAX_STRLEN},.r0,,,,${NSIS_MAX_STRLEN})'
  Exch $0
  Pop ${_SERIAL}
!macroend
!define GetDiskVolumeSerialNumber "!insertmacro GetDiskVolumeSerialNumber"

!macro GetDiskVolumeSerialNumberHex _SERIAL _DRIVE
  ${GetDiskVolumeSerialNumber} ${_SERIAL} ${_DRIVE}
  IntFmt ${_SERIAL} "%08X" ${_SERIAL}
!macroend
!define GetDiskVolumeSerialNumberHex "!insertmacro GetDiskVolumeSerialNumberHex"
```

Example usage, to find the serial number of the system drive:

```nsis
ReadEnvStr $0 SystemDrive
StrCpy $0 "$0\"
; Find the serial number
${GetDiskVolumeSerialNumber} $1 $0
; Or find it as hex
${GetDiskVolumeSerialNumberHex} $1 $0
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Get_Disk_Volume_Serial_Number) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_Disk_Volume_Serial_Number)
