# MSIBanner plug-in

*Author: Joel*

## Links

[Main](../../Pages/Joel%20plugin%20src/README.md)

## Description

**Version:** 01/Feb/2005.

A plugin to Emulate the standard MSI (Windows Installer) banner. Also includes a progress bar.

## Versions History

01/Feb/2005  

- Added getHWND. Which will get the handle(hwnd) of the dialog of MSIBanner.
- Added two more example files.
- The errors went away.

??/???/????  

- Added reset function: Which will reset the global increment and the position of the progress bar.
- Added Move function: Which the progress bar moves and adds the inputed value to the global increment.
- Added Pos function: Which the progress bar moves into position inputed, becoming the current global increment.

??/???/????  

- Added a static text control which shows the % number.
- Fix an old bug from Banner.dll, which shows the parent nsis dialog after MSIBanner is destroy...

## TODO List

- Remove /NOUNLOAD :(

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/MSIBanner_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/MSIBanner_plug-in)
