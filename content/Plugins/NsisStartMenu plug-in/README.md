# NsisStartMenu plug-in

*Author: Wizou*

## Links

[nsisStartMenu Plugin Homepage](http://wiz0u.free.fr/prog/nsisStartMenu/) - Version 1.1

## Presentation

**nsisStartMenu** is a small NSIS plugin that will help you ensure a given order of shortcuts in Start Menu

You can typically use it to ensure that the shortcut for your main program executable appears first and the shortcut for the uninstaller appears last, in the folder you're creating under Windows' Start Menu

## Usage

The following is taken from the readme file in the downloadable zip file:

```text
nsisStartMenu::RegenerateFolder "<folder name>"

<folder name> is the name of your folder under the $SMPROGRAMS folder
	It should not contain the prefix $SMPROGRAMS\, but it can contain backslashes if
you're working on a subfolder

This will force an update of the state of the corresponding shell menu (just as if
the user has displayed the menu)
=> All deleted entries (since the last state of the menu) will be pruned from the
menu
=> All new entries (since the last state of the menu) will be added at the end of
the menu in alphabetical order

Return Value
------------

nsisStartMenu returns an integer status on the top of the stack
Possible status are:
	0:  Failure
	1:  Success
```

## Download

[nsisStartMenu Plugin Homepage](http://wiz0u.free.fr/prog/nsisStartMenu/)

ZIP archive contains the plug-in DLL, as well as documentation, sample script and a LIB file for C++ programmers

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/NsisStartMenu_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NsisStartMenu_plug-in)
