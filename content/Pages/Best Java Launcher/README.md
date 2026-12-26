# Best Java Launcher

*Author: Sriharshach*

## About

This script will produce an EXE that can be prepended to a JAVA jar file to produce a self executable java application.

## Usage

1.  Compile NSIS script
2.  Execute from the DOS / Command Prompt:

```text
copy /b test.exe+myjar.jar output.exe
```

## Script

```nsis
;This is a very simple Java Launcher
;Author: Sri Harsha Chilakapati
  
  !include FileFunc.nsh
  Crccheck off
  
  ;icon icon.ico
  outfile test.exe
  
  silentinstall silent
  
  section '1'
  sectionend
  
  function .onInit
    ${GetExeName} $0
    ${GetParameters} $1
    execwait 'javaw.exe "$0" "$1"'
  functionend

;usage: copy /b test.exe+myjar.jar output.exe
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Best_Java_Launcher) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Best_Java_Launcher)
