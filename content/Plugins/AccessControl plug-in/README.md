# AccessControl plug-in

*Author: tbf*

## Links

[AccessControl.zip](../../../public/images/4/4a/AccessControl.zip) (includes NSIS-Unicode variant)

Run with `conda execute` or install with `conda install` (see [Conda](../../Development%20Environments/Conda/README.md)).

[Well-known security identifiers in Windows operating systems](http://support.microsoft.com/kb/243330)

## Description

**Version:** 1.0.8.3 (20210224)

**Supported on:** *WinNT4+*.

The AccessControl plugin for NSIS provides a set of functions related to Windows NT access control list (ACL) management.

## Usage Example

```nsis
# Give ownership for file C:\test.txt to Waterloo\Mathias
  AccessControl::SetFileOwner \
    "C:\test.txt" "Waterloo\Mathias"
  Pop $0 ; "error" on errors

# Make the directory "$INSTDIR\database" read write accessible by all users
  AccessControl::GrantOnFile \
    "$INSTDIR\database" "(BU)" "GenericRead + GenericWrite"
  Pop $0

# Give all authentificated users (BUILTIN\Users) full access on
# the registry key HKEY_LOCAL_MACHINE\Software\Vendor\SomeApp
  AccessControl::GrantOnRegKey \
    HKLM "Software\Vendor\SomeApp" "(BU)" "FullAccess"
  Pop $0

# Same as above, but with a numeric string SID
  AccessControl::GrantOnRegKey \
    HKLM "Software\Vendor\SomeApp" "(S-1-5-32-545)" "FullAccess"
  Pop $0
```

*Detailed usage instructions and a list of functions can be found in the package readme Docs\AccessControl\AccessControl.txt.*

## File and Directory Permission List

### File Permissions

- ReadData
- WriteData
- AppendData
- ReadEA
- WriteEA
- Execute
- ReadAttributes
- WriteAttributes
- Delete
- ReadControl
- WriteDAC
- WriteOwner
- Synchronize
- FullAccess
- GenericRead
- GenericWrite
- GenericExecute
- NULL

### Directory Permissions

- ListDirectory
- AddFile
- AddSubdirectory
- ReadEA
- WriteEA
- Traverse
- DeleteChild
- ReadAttributes
- WriteAttributes
- Delete
- ReadControl
- WriteDAC
- WriteOwner
- Synchronize
- FullAccess
- GenericRead
- GenericWrite
- GenericExecute
- NULL

### Registry Permissions

- QueryValue
- SetValue
- CreateSubKey
- EnumerateSubKeys
- Notify
- CreateLink
- Delete
- ReadControl
- WriteDAC
- WriteOwner
- Synchronize
- GenericRead
- GenericWrite
- GenericExecute
- FullAccess
- NULL

**See also:** [File Security and Access Rights](http://msdn2.microsoft.com/en-us/library/aa364399.aspx)\
**See also:** [Set the append/modify flag for ACLs](http://nsis.sourceforge.net/Talk:AccessControl_plug-in)\
**Comment:** The GenericWrite permission isn't the same like the one on the microsoft page.

## Credits

Written by [Mathias Hasselmann](http://taschenorakel.de/mathias/)\
NSIS-Unicode port by [Olivier Marcoux](http://wizou.fr)\
Major changes by [Afrow UK](http://www.afrowsoft.co.uk)\
Win95/WinNT4 support and bugfixes by Anders

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/AccessControl_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/AccessControl_plug-in)
