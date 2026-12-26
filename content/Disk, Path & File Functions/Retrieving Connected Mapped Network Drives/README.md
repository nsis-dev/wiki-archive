# Retrieving Connected Mapped Network Drives

*Author: Red Wine*

## Description

Just a simple function that retrieves from registry the mapped network drives on a system, and returns only those that are actually connected.\

## Invoke the function

```nsis
!insertmacro FindNetDrives
!insertmacro un.FindNetDrives

Section "Install"
 ${FindNetDrives} $R0
 DetailPrint "$R0"
SectionEnd

Section "Uninstall"
 ${un.FindNetDrives} $R0
 DetailPrint "$R0"
SectionEnd
```

## The Function

```nsis
!macro _FindNetDrivesCall UN _Result
  !verbose push
    !verbose 3
      Call ${UN}FindNetDrives
      Pop ${_Result}
  !verbose pop
!macroend

!macro FindNetDrives
  !verbose push
    !verbose 3
      !insertmacro _FindNetDrivesFunc ""
      !define FindNetDrives     '!insertmacro _FindNetDrivesCall ""'
  !verbose pop
!macroend

!macro un.FindNetDrives
  !verbose push
    !verbose 3
      !insertmacro _FindNetDrivesFunc "un."
      !define un.FindNetDrives  '!insertmacro _FindNetDrivesCall "un."'
  !verbose pop
!macroend

!macro _FindNetDrivesFunc UN
Function ${UN}FindNetDrives

  Push $2
  Push $1
  Push $0

  StrCpy $2 ''
  StrCpy $0 0

loop:
  EnumRegKey $1 HKCU Network $0
  StrCmp $1 "" exit
  IfFileExists '$1:\*' 0 +2
  StrCpy '$2' '$2 $1'
  IntOp $0 $0 + 1
  goto loop

exit:
  StrCmp $2 '' nonetdrv done

nonetdrv: ;not found mapped network drive
  Push 'error'
  Exch 3
  Exch 2
  Exch
  goto end

done:   ;found mapped network drives
  Push '$2'
  Exch 3
  Exch 2
  Exch

end:
  Pop $0
  Pop $1
  Pop $2

FunctionEnd
!macroend
```

## License

This function is provided 'as-is', without any express or implied warranty. In no event will the author be held liable for any damages arising from the use of this function.

Permission is granted to anyone to use this header file for any purpose, including commercial applications, and to alter it and redistribute it freely.

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Retrieving_Connected_Mapped_Network_Drives) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Retrieving_Connected_Mapped_Network_Drives)
