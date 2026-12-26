# CKV Self-Extractor

*`Author: TrueparuEx`*

## Links

Links Broken

![Exe.gif](../../../public/images/c/cc/Exe.gif) ~~[ckvse.exe](http://koti.mbnet.fi/ckv/file.php?id=ckvse.exe) (149 KB)~~\
![Zip.gif](../../../public/images/a/a0/Zip.gif) ~~[ckvse.zip](http://koti.mbnet.fi/ckv/file.php?id=ckvse.zip) (143 KB)~~\
[Ckvse.zip](../../../public/images/9/9d/Ckvse.zip) (alternative)\
~~[Development Versions](http://koti.mbnet.fi/ckv/browser.php?f=./files/NSIS)~~

## Description

**Version:** 0.14c.

ckv Self-Extractor Kit is a collection of scripts and custom user interfaces to create self-extracting files with NSIS. This is way simpler built than [NSIS Self-Extractor kit](../NSIS%20Self-Extractor%20kit/README.md) for a lighter interface. This also includes a wizard for the easy creation of self-installers. This also can:

- Open the extration directory and/or read-me at end.
- Show the license before the extraction occurs.
- choose from 1 of 3 UI's available: default, tiny and simple.

This is still under development.

## How To Use

Simplest way to use ckv Self-Extractor is to include **ckvse.nsh** in to beginning of any existing NSIS script file, replace first Section with **${FileExtraction}**, and use the commands as said in the documentation (included with zip file).

However this way you only get NSIS installer with Self-Extractor look. Better idea is to use the ckv Self-Extractor wizard (ckvsewizard.exe) that can create Self-Extractor from a directory or zip file.

## Example Script

```nsis
!include "ckvse.nsh"
SetCompressor lzma

!insertmacro ProductName "My product"
!insertmacro OutFileName "outfile.exe"
!insertmacro ExtractDir "C:\Sample"
!insertmacro IconFile "C:\my\file\source\icon.ico"

!insertmacro OpenDirFunc "off" 1
!insertmacro OwprompFunc "on" 1
!insertmacro OpenReadme "off" 1 "$INSTDIR\readme.txt"
!insertmacro ShowLicense "C:\my\file\source\license.txt" "off"
!insertmacro SetUI "default"

${FileExtraction}
  SetOutPath "$INSTDIR"
  !insertmacro EXTRACT_FILE "C:\my\file\source\" "readme.txt"
  !insertmacro EXTRACT_FILE "C:\my\file\source\" "license.txt"
  !insertmacro EXTRACT_FILE "C:\my\file\source\" "product.exe"

  SetOutPath "$INSTDIR\subdir"
  !insertmacro EXTRACT_FILE "C:\my\file\source\" "data.dat"
  !insertmacro EXTRACT_FILE "C:\my\file\source\" "more_data.dat"
${FileExtractionEnd}
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/CKV_Self-Extractor) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/CKV_Self-Extractor)
