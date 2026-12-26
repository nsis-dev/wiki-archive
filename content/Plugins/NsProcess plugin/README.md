# NsProcess plugin

*Author: Instructor*

## Links

Download v1.5:

- ![Zip.gif](../../../public/images/a/a0/Zip.gif) <span class="plainlinks">[nsProcess.zip](http://nsis.sourceforge.net/mediawiki/images/archive/1/18/20140806212030!NsProcess.zip)</span> (25 KB)

Download v1.6 (NSIS UNICODE support, by brainsucker, rename nsProcessW.dll):\
\*[nsProcess.zip](../../../public/images/1/18/NsProcess.zip)

- Mirror: [nsProcess_1_6.7z](http://forums.winamp.com/attachment.php?attachmentid=48936&d=1309248568)

Discussion:\
[Forum thread](http://forums.winamp.com/showthread.php?s=&threadid=230998)

## Description

**Features:**

- Find a process by name
- Kill all processes with specified name (not only one)
- Close all processes with specified name (first tries to close all process windows, waits for 3 seconds for process to exit, terminates if still alive, use \_CloseProcess function)
- The process name is case-insensitive
- Win95/98/ME/NT/2000/XP/Win7 support
- Finds processes of other user(s) when running 'as Administrator' or when having switched to another user
- Small plugin size (4 Kb)
- NSIS UNICODE support (just rename nsProcessW.dll into nsProcess.dll)

## Example Usage

```nsis
  !include "LogicLib.nsh"
  
  Section ""
    StrCpy $1 "YOURAPP.exe"
    
    nsProcess::_FindProcess "$1"
    Pop $R0
    ${If} $R0 = 0
      nsProcess::_KillProcess "$1"
      Pop $R0
      
      Sleep 500
    ${EndIf}
  
  SectionEnd
```

Commonly \_FindProcess returns:

- 0 if found
- 603 if no process matched

` // Return codes are as follows:`\
` //   0   = Success`\
` //   601 = No permission to terminate process`\
` //   602 = Not all processes terminated successfully`\
` //   603 = Process was not currently running`\
` //   604 = Unable to identify system type`\
` //   605 = Unsupported OS`\
` //   606 = Unable to load NTDLL.DLL`\
` //   607 = Unable to get procedure address from NTDLL.DLL`\
` //   608 = NtQuerySystemInformation failed`\
` //   609 = Unable to load KERNEL32.DLL`\
` //   610 = Unable to get procedure address from KERNEL32.DLL`\
` //   611 = CreateToolhelp32Snapshot failed`

## Thanks

Ravi Kochhar (source function FIND_PROC_BY_NAME based upon his [code](http://www.physiology.wisc.edu/ravi/Software/))\
iceman_k ([Find Process By Name](../FindProcDLL%20plug-in/README.md)) and DITMan ([KillProcDLL Manual](../KillProcDLL%20plug-in/README.md)) for direct me

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/NsProcess_plugin) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NsProcess_plugin)
