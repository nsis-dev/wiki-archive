# CustomLicense plug-in

*Author: JasonFriday13*

## Links

The CustomLicense plug-in has been superseded by the nsRichEdit plug-in:

[NsRichEdit.zip](../../../public/images/e/e5/NsRichEdit.zip) [Forum thread](http://forums.winamp.com/showthread.php?t=333267)

The original plug-in can still be downloaded from:

[CustomLicense.zip](../../../public/images/b/b3/CustomLicense.zip) [Forum thread](http://forums.winamp.com/showthread.php?t=251272)

## Description

This plugin was born out of necessity. It was purely for the license page in the InstallSpiderUI (also written by me). Now I have released it as a plugin to the public. It loads a file into memory, then it sets the desired control with the same text. Supposed to be used with InstallOptions, but can be used for anything requiring a lot of text.

## Sample Usage

```nsis
;--------------------------------
;Include Modern UI

  !include "MUI.nsh"

;--------------------------------
;General

  ;Name and file
  Name "BigLicense-Test"
  OutFile "biglictest.exe"
 
  ; define name of the Licensepage
  !define LICENSEPAGE "license.txt"

ReserveFile "${NSISDIR}\${LICENSEPAGE}"

Function CustomLicensePagePre
  InitPluginsDir
  
  File /oname=$PLUGINSDIR\${LICENSEPAGE} "${LICENSEPAGE}"

  FindWindow $0 "#32770" "" $HWNDPARENT
  GetDlgItem $0 $0 1000
  
  CustomLicense::LoadFile "$PLUGINSDIR\${LICENSEPAGE}" $0

FunctionEnd

;--------------------------------
;Pages

  !define MUI_PAGE_CUSTOMFUNCTION_SHOW "CustomLicensePagePre"
  !insertmacro MUI_PAGE_LICENSE "dummy.txt"

  !insertmacro MUI_PAGE_INSTFILES
  
Section
  
  ;section ...
  
SectionEnd

;--------------------------------
;Languages
 
  !insertmacro MUI_LANGUAGE "English"
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/CustomLicense_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/CustomLicense_plug-in)
