# Detect TabletPC

*Author: crdoconnor*

:::note
This detection is now also available in WinVer.nsh
:::

## The Script

```nsis
RequestExecutionLevel User
ShowInstDetails Show

Function ".onInit"
System::Call 'user32::GetSystemMetrics(i 86) i .r0'
strcmp $0 0 +1 +3
MessageBox MB_OK|MB_ICONINFORMATION "This is not a tablet PC."
Quit
MessageBox MB_OK|MB_ICONINFORMATION "This is a tablet PC."
FunctionEnd

Section
SectionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Detect_TabletPC) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Detect_TabletPC)
