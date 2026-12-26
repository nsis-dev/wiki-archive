# NSISdl deletes file(s) when offline

*Author: virtlink*

Issue  
When the [NSISdl plugin](../../Plugins/Builtin%20NSISdl%20plug-in/README.md) must download a file, and there is no internet connection, the target file gets deleted if it already exists.

<!-- -->

Cause  
NSISdl deletes the target file if an error occurs, to prevent leaving any corrupted files.

<!-- -->

Solution  
Use the [Dialer plug-in](../../Plugins/Dialer%20plug-in/README.md) to check the internet connection.

<!-- -->

Recommendation  
You should download the file to a temporary directory (such as [$PLUGINSDIR](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/$PLUGINSDIR) or [$TEMP](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/$TEMP)), and as soon as you've made sure that you've got the right file, and there were no errors, then you should copy it to its destination.

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/NSISdl_deletes_file%28s%29_when_offline) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NSISdl_deletes_file%28s%29_when_offline)
