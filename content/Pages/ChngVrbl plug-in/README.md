# ChngVrbl plug-in

*Author: scully13*

## Links

[Chngvrbl.zip](../../../public/images/4/4c/Chngvrbl.zip)\
![Zip.gif](../../../public/images/a/a0/Zip.gif) [Chngvrbl.zip](http://home.swbell.net/andygib/chngvrbl.zip) (5 KB) (Mirror \#1)

The zip file contains the DLL, the VC++ 6.0 source code and an example NSIS script for using the DLL. The script has an example of using the DLL to change the $PLUGINSDIR variable.

## Description

**Version:** 16/Jul/2004.

The change variable plugin was designed for changing variables outside of the script. It will change any variable listed in the header file although only some of them need to be changed using the DLL like $PLUGINSDIR. StrCpy is able to change most of the others without a problem. To read more about this plugin and why I made it go [here](http://forums.winamp.com/showthread.php?s=&threadid=179738&highlight=%24pluginsdir).

Just be sure to use CallInstDLL on the change variable plugin before using any other plugins or you'll end up with some files going to a separate folder.

## Example

```nsis
         SetOutPath $0
         File /oname=$0\chngvrbl.dll "${NSISDIR}\Plugins\chngvrbl.dll"
         Push $0
         Push 25 ; $TEMP
         CallInstDLL "$0\chngvrbl.dll" changeVariable
         Delete "$0\chngvrbl.dll"
```

-scully13

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/ChngVrbl_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ChngVrbl_plug-in)
