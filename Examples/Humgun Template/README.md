# Humgun Template

_Author: [HG-Owen](https://nsis.sourceforge.io/User:HG-Owen)_

## Links

See [this forum topic](http://forums.winamp.com/showthread.php?s=&threadid=161726).

## Description

Typing the following at the command line will create a new installer:

```nsis
MkNew Test
```

It outputs this:

```text
Please wait. Creating installer with filename Test.nsi
------------------------------------------------
Completed file creation. Please wait... Ammending MAKE file
----------------------------------------------
Completed ammending Make.cmd. Completed creation.
--
Press any key to continue . . .
```

And insert this into the file `Test.nsi`:

```nsis
;Installer script for Humgun template. 
" "
;Define the product name and version 
  !define PRODUCT_NAME "UNDEFINED" 
  !define PRODUCT_VERSION "1.0.0.1" 
" "
" "
;Main installer section 
Section "MainSection" SEC01 
  SetOutPath "$INSTDIR" 
  SetOverwrite ifnewer 
  File "UNDEFINED" 
  SetOutPath "$SYSDIR" 
  File "C:\cncs232.dll" 
  SetOutPath "$SMPROGRAMS\${COMPANY_NAME}\" 
  CreateShortCut "$SMPROGRAMS\Humgun\${COMPANY_NAME}\Run.lnk" \
    "$PROGRAMFILES\${COMPANY_NAME}\${PRODUCT_NAME}\UNDEFINED" 
SectionEnd 
" " 
!include Common.nsh
```

Then when complete and ready to build, you type this:

```text
Make
```

And all products are built.

---

Source: [Humgun Template](https://nsis.sourceforge.io/Humgun_Template) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Humgun_Template))
