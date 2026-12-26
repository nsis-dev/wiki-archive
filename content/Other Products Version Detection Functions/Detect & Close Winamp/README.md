# Detect & Close Winamp

*Author: jan*

## Closing Winamp 1.x and 2.x

```nsis
Function CloseWinamp
Push $5
loop:
FindWindow $5 "Winamp v1.x"
IntCmp $5 0 done
SendMessage $5 16 0 0
Sleep 100
Goto loop
done:
Pop $5
FunctionEnd
```

## Closing Winamp 3.x

```nsis
Function CloseWinamp3
Push $5
loop:
FindWindow $5 "STUDIO"
IntCmp $5 0 done
SendMessage $5 16 0 0
Sleep 100
Goto loop
done:
Pop $5
FunctionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Detect_&_Close_Winamp) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Detect_&_Close_Winamp)
