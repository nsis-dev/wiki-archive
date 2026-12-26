# Uninstall from NSIS log

*Author: darthvader*

## Uninstallation of files from log

This script is meant for people who use the [NSIS special builds](../../Pages/Special%20Builds/README.md) which log everything during installation and saves the log in $INSTDIR. Download this file which contains the functions to be called during uninstallation

Unzip uninstallfromlog.nsh and Include it in the main script [uninstallfromlog.zip](../../../public/images/d/d7/Uninstallfromlog.zip)

**Install Section:**

During Installation have the LogSet commands to log the files being copied.

**For e.g**

```nsis
LogSet On
   ....
   File ....

LogSet Off
```

**Uninstall Section:**

Have the following in the Uninstall Section.

```nsis
Section Uninstall
....
Call un.CreateLogFromFile
Call un.RemoveDirectoriesFromLog
....
SectionEnd
```

Link to the Winamp.com Forums [Uninstall from log](http://forums.winamp.com/showthread.php?s=7e64b64429c5f9cfe77b020d0992492c&threadid=273012)

Hope this script helps. Any suggestions, modifications are welcome

**Thanks to all the people who wrote StrLoc, Reversal of File functions**

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Uninstall_from_NSIS_log) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Uninstall_from_NSIS_log)
