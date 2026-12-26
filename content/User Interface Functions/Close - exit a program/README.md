# Close/exit a program

*Author: virtlink*

## Description

You can close or exit any program by using this code.

This code won't work with all programs, but it will with most of them. If the code doesn't work as it is written here, try uncommenting the 'SendMessage $0 ${WM_DESTROY} 0 0' and comment the 'SendMessage $0 ${WM_CLOSE} 0 0' line. Winamp 2 (and propably Winamp 3 too) can be closed with the 'SendMessage $0 ${WM_CLOSE} 0 0' line.

To use this function push the window's class name and call the function.

## Example

```nsis
Push "Winamp v1.x"
Call un.CloseProgram
```

This piece of code will close down Winamp 1, 2 or 5. To close Winamp 3, use the following code:

```nsis
Push "STUDIO"
Call un.CloseProgram
```

To find out other windows' classes ("Winamp v1.x" in Winamp 1/2/5's case) use a program such as [Win32Spy](http://www.gena01.com/win32spy/) (open source).

## The Function

```nsis
!include WinMessages.nsh

Function un.CloseProgram 
  Exch $1
  Push $0
  loop:
    FindWindow $0 $1
    IntCmp $0 0 done
      #SendMessage $0 ${WM_DESTROY} 0 0
      SendMessage $0 ${WM_CLOSE} 0 0
    Sleep 100 
    Goto loop 
  done: 
  Pop $0 
  Pop $1
FunctionEnd
```

See also the following threads: [Windows Messaging](http://forums.winamp.com/showthread.php?s=&threadid=114777&highlight=FindWindow+SendMessage) and [Need "SendMessage"-Command Help](http://forums.winamp.com/showthread.php?threadid=107947)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Close/exit_a_program) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Close/exit_a_program)
