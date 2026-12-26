# InstallOptionsEx plug-in

*Author: deguix*

## Links

![Zip.gif](../../../public/images/a/a0/Zip.gif) [InstallOptionsEx2.4.5b3.zip](https://sourceforge.net/projects/nsis-ioex/files/IOEx%20beta/2.4.5%20beta%203/InstallOptionsEx2.4.5b3.zip/download) (232 KB) (DLL w/ C++ Source)

![Exe.gif](../../../public/images/c/cc/Exe.gif) [InstallOptionsEx2.4.5b3.exe](https://sourceforge.net/projects/nsis-ioex/files/IOEx%20beta/2.4.5%20beta%203/InstallOptionsEx2.4.5b3.exe/download) (426 KB) (DLL w/ C++ Source)

[InstallOptionsEx Forum Thread](http://forums.winamp.com/showthread.php?t=265453&page=2#post3067421)

[InstallOptionsEx SourceForge Project Page](http://sourceforge.net/projects/nsis-ioex)

## Description

**Version:** 2.4.5 beta 3.

This plugin is an extension for the original [InstallOptions](../../Pages/InstallOptions%20plug-in/README.md) plug-in you find with NSIS package. For those who want to have a more professional looking NSIS page. See a little bit of the feature list below to entertain yourself:

- More controls: <i>Animation</i>, <i>ProgressBar</i>, <i>TrackBar</i>, <i>IPAddress</i>, <i>DateTime</i>, <i>MonthCalendar</i>, <i>UpDown</i>, <i>TreeView</i>, <i>ListView</i>, <i>Image</i> (based on already existing ones) and <i>RichText</i>.
- Extended notification system which you can specify the types of notifications you want a control to support.
- Supports setting colors and font for most of the controls. Alignment works for some controls.
- Supports timeout, which makes the plugin to go to the validation function automatically after the specified time.
- Normal and Balloon ToolTips with color change and a halfway multiline support.
- Automatic detection of number of controls available in your INI page file.
- Supports variables as a value for any value name, so you don't need anymore to write several times into an INI file.
- Flags have been added, like of those <i>Buttons</i> with an image or icon, <i>Checkbox</i>es with "gray" state added...
- <i>ListBox</i> controls have the multicolumn feature which makes each item to occupy less space of the control.
- <i>Height</i> and <i>Width</i> value names, have a better organization of controls rectangles.
- <i>Button</i> and <i>Link</i> controls have the old <i>DirRequest</i> and <i>FileRequest</i> controls abilities so that you can customize the control text and where the result will go of selecting a file or dir.

Documentation is available with the plugin DLL download.

## Lastest Version Changes

After seven years since the last beta version, this is the new InstallOptionsEx version 2.4.5 beta 3.

A lot of bugs were fixed in this version.

Two versions of the plugin are available: an ANSI and an UNICODE.

**Changes since version 2.4.5 beta 2:**

A big thank to Tallmaris (Leandro Tramma) for the initial unicode compatibility.

- Added: Full unicode support;
- Added: make_unicode dll function for Unicode build: Convert an ANSI INI file to the UNICODE charset;
- Applied patches from the original InstallOptions source repository.

## Credits

Original IO version Copyright © 2001 Michael Bishop (locnar42)

IO DLL version 1 Copyright © 2001-2002 Nullsoft, Inc., ORTIM

IO DLL version 2 Copyright © 2003-2009 Amir Szekely (kichik), Joost Verburg, Dave Laundon (eccles)

IOEx DLL Copyright © 2004-2005 Diego Pedroso (deguix)

IOEx DLL (starting at v.2.4.5) Copyright © 2006-2016 SuperPat

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/InstallOptionsEx_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/InstallOptionsEx_plug-in)
