# Detecting the JDK version

*Author: pcristip*

## Description

The following code snippet detects whether Java Development Kit is installed on the machine and will set $1 to the version and $2 to the directory of the installation.

## The Snippet

```nsis
ClearErrors
ReadRegStr $1 HKLM "SOFTWARE\JavaSoft\Java Development Kit" "CurrentVersion"
ReadRegStr $2 HKLM "SOFTWARE\JavaSoft\Java Development Kit\$1" "JavaHome"

IfErrors 0 NoAbort
    MessageBox MB_OK "Couldn't find a Java Development Kit installed. Setup will exit now." 
    Quit        
        
NoAbort:
    DetailPrint "Found JDK in path $2"
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Detecting_the_JDK_version) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Detecting_the_JDK_version)
