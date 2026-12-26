# Closing ALL Browsers Windows

Inspired by [Closing ALL Internet Explorer Windows](../Closing%20ALL%20Internet%20Explorer%20Windows/README.md) I wrote a function that can close all browsers

```nsis
var hadBrowsers
Function closeAllBrowsers
  FindWindow $0 "IEFrame"
  IntCmp $0 0 0 closeAll
  FindWindow $0 "MozillaUIWindowClass"
  IntCmp $0 0 0 closeAll
  FindWindow $0 "Chrome_WidgetWin_0"
  IntCmp $0 0 done closeAll
  closeAll:
  MessageBox MB_OK "Please close your browsers or press ok to close them all automatically"
  ;Closing all IE Windows
  loop:
    FindWindow $0 "IEFrame"
    IntCmp $0 0 skipIE
    IsWindow $0 0 skipIE
    System::Call 'user32::PostMessageA(i,i,i,i) i($0,${WM_CLOSE},0,0)'
    StrCpy $hadBrowsers "1"
    skipIE:
    FindWindow $0 "MozillaUIWindowClass"
    IntCmp $0 0 skipFF
    IsWindow $0 0 skipFF
    System::Call 'user32::PostMessageA(i,i,i,i) i($0,${WM_CLOSE},0,0)'
    StrCpy $hadBrowsers "1"
    skipFF:
    FindWindow $0 "Chrome_WidgetWin_0"
    IntCmp $0 0 skipGC
    IsWindow $0 0 skipGC
    System::Call 'user32::PostMessageA(i,i,i,i) i($0,${WM_CLOSE},0,0)'
    StrCpy $hadBrowsers "1"        
    skipGC:
    FindWindow $0 "IEFrame"
    IntCmp $0 0 0 wait
    FindWindow $0 "MozillaUIWindowClass"
    IntCmp $0 0 0 wait
    FindWindow $0 "Chrome_WidgetWin_0"
    IntCmp $0 0 done wait
  wait:
    Sleep 100
    goto loop
  done:
  ;MessageBox MB_OK $hadBrowsers
  StrCmp $hadBrowsers "1" 0 +1        
    Sleep 2000
FunctionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Closing_ALL_Browsers_Windows) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Closing_ALL_Browsers_Windows)
