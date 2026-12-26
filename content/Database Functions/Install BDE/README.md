# Install BDE

*Author: Vytautas*

## How To Use

To install BDE from NSIS first extract BDEINST.DLL from BDEINST.CAB, which should be found in "Program Files\Common Files\Borland Shared\BDE" folder and then include this code in your script.

## The Script

```nsis
GetTempFileName $0
File /oname=$0 C:\Path\To\Extracted\BDEINST.DLL
CallInstDLL $0 /NOUNLOAD DllRegisterServer
```

NOTE: The previous code produced an error on some machines and thus has been replaced by this function. This page was created from info in [this thread.](http://forums.winamp.com/showthread.php?s=&threadid=141472) Also a page for the [BDE Alias](../../Plugins/BDEAlias%20plug-in/README.md) plugin is available.

Vytautas

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Install_BDE) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Install_BDE)
