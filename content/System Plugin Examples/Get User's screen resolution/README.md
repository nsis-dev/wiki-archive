# Get User's screen resolution

*Author: Joel*

:::note
This gets the resolution of the primary monitor. The system may have other monitors.
:::

## The Script

```nsis
; Get User screen resolution

OutFile "ScreenRes.exe"
Name "Get User Screen Resolution"
Caption "Get User Screen Resolution"
XPStyle "on"

Function ".onInit"
System::Call 'user32::GetSystemMetrics(i 0) i .r0'
System::Call 'user32::GetSystemMetrics(i 1) i .r1'
MessageBox MB_OK|MB_ICONINFORMATION "Screen Resolution: $\r$\n$0 X $1"
Quit
FunctionEnd

Section "-boo"
;
SectionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Get_User's_screen_resolution) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_User's_screen_resolution)
