# Updated JDK version detection, includes detecting microversion (e.g. 1.4.2 instead of 1.4.don't know)

*Author: RobGrant*

## Description

The following will detect the full JDK version in Windows, if it is installed. If you are using [pcristip's version of this](../Detecting%20the%20JDK%20version/README.md) then you can simply cut and paste this over the top of his function if you wish to have microversion detection. If that functionality doesn't bother you then use his, it's slightly more compact.

$1 will be set to the complete version, while $2 will be set to the root jdk folder path. $3 will be used as well, so don't keep anything useful in it.

## The Script

```nsis
ClearErrors
ReadRegStr $1 HKLM "SOFTWARE\JavaSoft\Java Development Kit" "CurrentVersion"
ReadRegStr $2 HKLM "SOFTWARE\JavaSoft\Java Development Kit\$1" "JavaHome"
ReadRegStr $3 HKLM "SOFTWARE\JavaSoft\Java Development Kit\$1" "MicroVersion"
StrCpy $1 "$1.$3"

IfErrors 0 NoAbort
    MessageBox MB_OK "No Java Development Kit found."       
    Goto Abort

NoAbort:
    MessageBox MB_OK "Java Development Kit version $1 found."

Abort:
    ; bleh
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Updated_JDK_version_detection,_includes_detecting_microversion_%28e.g._1.4.2_instead_of_1.4.don't_know%29) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Updated_JDK_version_detection,_includes_detecting_microversion_%28e.g._1.4.2_instead_of_1.4.don't_know%29)
