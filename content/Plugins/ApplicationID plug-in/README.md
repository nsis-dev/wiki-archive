# ApplicationID plug-in

*Author: MJPA*

## Links

Updated Downloads:\
![Zip.gif](../../../public/images/a/a0/Zip.gif) [Pre-built DLLs](https://github.com/connectiblutz/NSIS-ApplicationID/releases/download/1.1/NSIS-ApplicationID.zip)\
[Github Repo](https://github.com/connectiblutz/NSIS-ApplicationID)\
Original Download:\
![Zip.gif](../../../public/images/a/a0/Zip.gif) [Built DLL](http://mjpa.co.uk/download/applicationid-dll.zip)\
![Zip.gif](../../../public/images/a/a0/Zip.gif) [Source](http://mjpa.co.uk/download/applicationid.zip)\

## Description

ApplicationID.dll is an NSIS plug-in that lets you set the \[<http://msdn.microsoft.com/en-us/library/dd378459(VS.85>).aspx Application ID\] of a shortcut (.lnk) so it is linked to your applications jump list in Windows 7+. Without the Application ID being set on the Start Menu shortcuts no jump list will be shown in the Start Menu for that shortcut.

## Usage

```nsis
ApplicationID::Set "$SMPROGRAMS\$StartMenuFolder\${PRODUCT_NAME}.lnk" "MyAppID"
Pop $0

$0=0   -no errors
$0=-1  -error
```

## Version History

- 1.0
  - Initial release of ApplicationID.

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/ApplicationID_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ApplicationID_plug-in)
