# File in $PLUGINSDIR can't be opened

*Author: virtlink*

Issue  
A file (for example, a text file containing release notes) which is extracted to the \$PLUGINSDIR can sometimes not be opened in another program (i.e. notepad.exe) at the end of the installation.

<!-- -->

Cause  
The installer immediately removes the \$PLUGINSDIR directory and it's contents after the installer quits. This causes any file which resides in the \$PLUGINSDIR directory to be deleted when the installer quits, while the program tries to reach it.

<!-- -->

Solution  
You should place the file(s) in a permanent directory, like the \$TEMP directory or the \$INSTDIR directory.

---

Source: [File in $PLUGINSDIR can't be opened](https://nsis.sourceforge.io/File_in_%24PLUGINSDIR_can't_be_opened) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/File_in_%24PLUGINSDIR_can't_be_opened))
