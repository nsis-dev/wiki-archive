# System plug-in

This plugin is included with NSIS.

## Links

[NSIS Forums (where your questions, complaints, suggestions... should go)](http://forums.winamp.com/forumdisplay.php?s=&forumid=65)\
[System Plugin Documentation (same as included w/ NSIS)](http://nsis.sourceforge.net/Docs/System/System.html)

## Description

**Version:** 9/Sep/2005.

This plugin is basically the "heart" of the advanced features you see on NSIS. With this you can call any exported function from any DLL you wish. DLL functions are so complex that this plugin turns to be really difficult to be used by beginners, so it's recommended to read the manual and experiment with the examples provided first. Look at some of the features it has:

- Calls exported functions from DLL's, creates new structures, functions and structures located at specific memory addresses and interfaces, and creates new callback functions for usage with certain functions.
- Has 6 built-in functions: Alloc, Free, and Copy (memory functions), Call and Get (calling functions) and Int64Op (math function).
- Interacts with COM objects.
- Perform simple Mathematical operations on 64-bit integers, with 15 operators in total.
- Has its own private stack (lost when plugin is unloaded) + NSIS Stack.
- 7 basic parameter types for input and 6 for output on calls. Has implementation of pointers.
- Has additional options like to use "cdecl" call convention, to call "GetLastError()" after a DLL function is called, or to unload the DLL using FreeLibrary.

More information can be found inside the documentation.

## Example codes

## Credits

System plug-in - © 2002-2005 Nik Medved (brainsucker), <http://brains.by>.

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/System_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/System_plug-in)
