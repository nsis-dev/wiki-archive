# Linker plug-in

*`Author: kichik`*

## Download

[Linker.zip](../../../public/images/3/39/Linker.zip)\
\
[Linker.1.1.zip](http://www.fdos.org/win32/nsis/plugins/others/Linker.1.1.zip) (25KB) NSIS & Unicode NSIS versions

[Linker-1.2.zip](../../../public/images/5/55/Linker-1.2.zip) NSIS & Unicode NSIS versions, Visual Studio 2010 build

## Description

This plug-in transforms a label into a clickable link. It can be used to add links to non-custom pages, such as the license and the components page. Usage is very simple and requires just a HWND.

## Example

```nsis
FindWindow $0 "#32770" "" $HWNDPARENT
GetDlgItem $0 $0 1006
Linker::link /NOUNLOAD $0 "http://www.google.com/"
```

## Credits

The code responsible for the actual linking was taken from [catch22](http://catch22.net/tuts/urlctrl.asp) and was created by James Brown & Ralph Bittmann. This plug-in is nothing but a wrapper for their code.

Version 1.2 by Slappy [graphical-installer.com](http://graphical-installer.com)

\+ Added Visual Studio 2010 solution and project (in VC10 directory)

\+ Added transparent background for text

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Linker_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Linker_plug-in)
