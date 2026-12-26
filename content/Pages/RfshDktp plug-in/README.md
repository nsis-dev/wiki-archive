# RfshDktp plug-in

*Author: scully13*

## Links

[Rfshdktp.zip](../../../public/images/2/2b/Rfshdktp.zip)\
![Zip.gif](../../../public/images/a/a0/Zip.gif) [Rfshdktp.zip](http://www.darklogic.org/win32/nsis/plugins/others/rfshdktp.zip) (3 KB) (Mirror \#2)

The zip file contains the DLL, the VC++ 6.0 source code and an example NSIS script for using the DLL. The script has an example of when the desktop shortcuts get messed up and need refreshing.

## Description

The refresh desktop plugin does just what it says. A few people said they were able to do it using a SendMessage but that never seemed to work for what I needed it for. From time to time Windows seemed to have a bug when creating a desktop shortcut. It would cause an extra shortcut to show up on the desktop that wasn't valid. Hitting F5 or right-clicking and choosing Refresh always made it go away so I made this DLL to handle that.

## Usage

```nsis
  ; call the DLL to refresh the desktop
  rfshdktp::refreshDesktop
```

More recently I've seen in the [discussion forum](http://forums.winamp.com/showthread.php?s=&threadid=218532&highlight=%24) where some people used this instead:

```nsis
System::Call 'shell32::SHChangeNotify(i, i, i, i) v (0x08000000, 0, 0, 0)'
```

I tried it against my test in the example and it worked fine. So, you might want to just try using the System::Call line. Especially, if you are already using the system plugin elsewhere in the same script. After all they both end up calling the same thing so they should be interchangeable.

-scully13

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/RfshDktp_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/RfshDktp_plug-in)
