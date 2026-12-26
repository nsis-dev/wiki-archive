# Open/Close CD-ROM

*Author: Instructor*

## Open CD-ROM

```nsis
System::Call 'winmm::mciSendString(t "set CDAudio door opened",,,)'
```

## Close CD-ROM

```nsis
System::Call 'winmm::mciSendString(t "set CDAudio door closed",,,)'
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Open/Close_CD-ROM) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Open/Close_CD-ROM)
