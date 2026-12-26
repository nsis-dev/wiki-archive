# Detect User User Color Depth bits

*Author: Joel*

## The Script

```nsis
RequestExecutionLevel User
ShowInstDetails Show

Section
System::Call 'user32::GetDC(p0)p.r0'
System::Call 'gdi32::GetDeviceCaps(p r0, i 12)i.r1'
System::Call 'user32::ReleaseDC(p0, pr0)'
DetailPrint "Primary monitor: $1 bpp"
SectionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Detect_User_User_Color_Depth_bits) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Detect_User_User_Color_Depth_bits)
