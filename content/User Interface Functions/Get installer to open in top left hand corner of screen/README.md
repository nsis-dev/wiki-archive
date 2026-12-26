# Get installer to open in top left hand corner of screen

*Author: Afrow UK*

## Description

This small script (found by KiCHiK) will open up the position of your install into the screen top-left hand corner of the screen.

If the installer is ever opened again, it will re-appear on the same place.

## The Script

```nsis
Function .onGUIInit
System::Call "User32::SetWindowPos(i, i, i, i, i, i, i) i ($HWNDPARENT, 0, 0, 0, 0, 0, 0x201)"
FunctionEnd
```

That's all there is to it - NOTHING else!!

Thanks KiCHiK :)

GOD \[\LessThan/\] KiCHiK & Sunjammer

(I think the credit for this has to go at least partly to brainsucker without whom we wouldn't have the System plugin! -- Sunjammer)

-Stuart (Afrow UK)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Get_installer_to_open_in_top_left_hand_corner_of_screen) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_installer_to_open_in_top_left_hand_corner_of_screen)
