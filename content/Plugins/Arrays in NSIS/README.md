# Arrays in NSIS

*Author: Afrow UK*

NSIS is currently missing **native** array support. There are only fixed length variables; no arrays or structures of any kind. A feature request has been submitted to add array support to NSIS [1](http://sourceforge.net/tracker/index.php?func=detail&aid=1414916&group_id=22049&atid=373088). In the meantime, this page lists plug-ins to allow one to store and manipulate dynamically sized arrays of data.

## Array Header File

The Array header (nsh) file is a collection of macros and functions that simulates arrays in native NSIS (link at the bottom). This is no longer supported. You should use one of the plug-ins below instead.

## nsArray plug-in

A much simpler and smaller DLL than NSISArray (below). Provides less out-of-the-box functionality but is faster and uses less memory. Supports any number of named dynamic arrays, indexed or hashed arrays, value getting, setting, insertion, removal, copying, joining and sorting (via quick sort algo.). DLL is only 6KB (ANSI & Unicode).

[NsArray.zip](../../../public/images/9/97/NsArray.zip) *by Afrow UK*

## NSISArray plug-in (deprecated)

The plug-in features full **dynamic** array support for NSIS, though not with native commands. The .dll file handles everything related to the arrays on runtime while the NSISArray script header adds friendly scripting syntax for working with arrays that masks the plug-in's function calls.

<font color=red><strong>Please use the nsArray plug-in instead. It is faster and uses much less memory.</strong></font>

~~[NSISArray.zip](../../../public/images/4/44/NSISArray.zip) *by Afrow UK*~~

## Stack plug-in

The [Stack plug-in](../Stack%20plug-in/README.md) allows you to manipulate the NSIS run-time stack while also creating your own private stacks.

[Stack.zip](../../../public/images/7/78/Stack.zip) *by Instructor*

## NSISList plug-in

The [NSISList plug-in](../NSISList%20plug-in/README.md) allows you to create, manage and manipulate several independent **lists** (*dynamic arrays*) and/or **maps** (*associative arrays*, aka *dictionaries*) in your NSIS installer. The plug-in provides a lot of functionality but at the cost of a fairly large DLL (~100KB).

[NSISList-Plugin.zip](../../../public/images/4/4e/NSISList-Plugin.zip) *by LoRd_MuldeR*

## Links

- [nsArray plug-in forum topic](http://forums.winamp.com/showthread.php?t=330425)
- [NSISArray plug-in forum topic](http://forums.winamp.com/showthread.php?t=222275)
- ![Zip.gif](../../../public/images/a/a0/Zip.gif) [Old NSIS script header that uses INI files](http://myweb.tiscali.co.uk/imker/downloads/Array.zip) (6 KB) *Old script header*

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Arrays_in_NSIS) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Arrays_in_NSIS)
