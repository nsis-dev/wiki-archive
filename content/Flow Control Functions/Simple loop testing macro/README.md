# Simple loop testing macro

*Author: Afrow UK*

## Description

This simply shows a MessageBox with OK and Cancel buttons for use in loops which are infinitely looping. You pass it a string which can contain variables to test. When pressing cancel, the installer will abort.

## Usage

```nsis
${LoopTest} "$R0, $R1, $R2"
```

## The Macro

```nsis
!macro LoopTest Message
 MessageBox MB_OKCANCEL|MB_ICONINFORMATION "${Message}" IDOK +2
  Abort
!macroend
!define LoopTest "!insertmacro LoopTest"
```

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Simple_loop_testing_macro) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Simple_loop_testing_macro)
