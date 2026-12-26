# Using RMDir with both /R and /REBOOTOK

*Author: virtlink*

This is no longer an issue for NSIS version 2.01 and above.

Issue  
I want to delete a complete directory structure, but I don't know if the files it contains are in use. But RMDir ... /R /REBOOTOK doesn't work.

<!-- -->

Cause  
You can't use the /R and /REBOOTOK switches at the same time.

<!-- -->

Solution  
Upgrade to the latest version of NSIS. If you can't upgrade, use Delete /REBOOTOK (works with wildcards) and use RMDir /REBOOTOK on an empty directory, or a directory that's about to become empty after a reboot.

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Using_RMDir_with_both_/R_and_/REBOOTOK) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Using_RMDir_with_both_/R_and_/REBOOTOK)
