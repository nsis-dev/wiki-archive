# Read updated registry value issue

*Author: virtlink*

Issue  
Updating/creating a registry value, and then reading it reads the wrong value or no value at all.

<!-- -->

Cause  
Assumption: Changes to the registry are placed in a cache. So the changes to the registry won't be visible immideately.

<!-- -->

Solution  
Use the System plugin to invoke the [RegFlushKey API function](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/sysinfo/base/regflushkey.asp).

---

Source: [Read updated registry value issue](https://nsis.sourceforge.io/Read_updated_registry_value_issue) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Read_updated_registry_value_issue))
