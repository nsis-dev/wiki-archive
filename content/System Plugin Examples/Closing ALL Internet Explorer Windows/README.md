# Closing ALL Internet Explorer Windows

*Author: simham_uk*

## Links

- [Original forum thread](http://forums.winamp.com/showthread.php?threadid=122305)
- [Closing ALL Browsers Windows](../Closing%20ALL%20Browsers%20Windows/README.md)

## Description

Thanks to Sunjammer I have managed to finally get this to work..so here's the code. I use it in the init function but it can be used anywhere.

## The Script

```nsis
; Kill all instances of Internet Explorer
Function .onInit 
;Closing all IE Windows
loop:
    FindWindow $0 "IEFrame"
    IntCmp $0 0 done
    IsWindow $0 0 done
    System::Call 'user32::PostMessageA(i,i,i,i) i($0,${WM_CLOSE},0,0)'
    Sleep 100
    Goto loop
done:
FunctionEnd
```

Hope this is useful to someone

Simon H

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Closing_ALL_Internet_Explorer_Windows) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Closing_ALL_Internet_Explorer_Windows)
