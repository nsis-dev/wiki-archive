# How to turn a REBOL script into EXE

_Author: [ReViewer](https://nsis.sourceforge.io/User:ReViewer)_

## Description

This is a sample of how to use NSIS to make a [REBOL](http://www.rebol.com) script executable on windows platform.
Provided by [DigicamSoft](http://www.digicamsoft.com)

## The Script

```nsis
; NULLsoft Scriptable Install System
; make a REBOL Script executable
; provided by www.digicamsoft.com

; Name of the installer (don't really care here because of silent below)
Name "Namexif"

; Don't want a window, just unpack files and execute
SilentInstall silent

; Set a name for the resulting executable
OutFile "Namexif.exe"

; Set an icon (optional)
Icon "namexif.ico"

; The stuff to install
Section ""
	; Set output path to a temporary directory.
	InitPluginsDir
	SetOutPath $PLUGINSDIR

	; put here requiered files
	File "rebview.exe" ; a REBOL interpreter
	File "Namexif.r" ; put one or more REBOL script(s)

	; Execute and wait for the REBOL script to end
	ExecWait '"$PLUGINSDIR\rebview.exe" "-s" "$PLUGINSDIR\Namexif.r"'

	; Set working directory to something else
	; If it's not set, $PLUGINSDIR will not be deleted
	SetOutPath $TEMP
SectionEnd
```

:-)

---

Source: [How to turn a REBOL script into EXE](https://nsis.sourceforge.io/How_to_turn_a_REBOL_script_into_EXE) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/How_to_turn_a_REBOL_script_into_EXE))
