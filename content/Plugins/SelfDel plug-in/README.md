# SelfDel plug-in

*Author: Takhir*

Plug-in for setup in place deletion without exe copy or reboot.

## Links

Download:\
[SelfDel.zip](../../../public/images/0/08/SelfDel.zip)\

## Description

Plug-in launches hidden Window Explorer, it waits installer (uninstaller) to finish and deletes exe. Optionaly removes exe' directory. After this Explorer exits as well.

## Tested on

- Windows XP 32-bit
- Windows Vista 32-bit/64-bit
- Windows 7 32-bit/64-bit
- Windows 8 32-bit/64-bit

## Syntax

### "del" DLL function

```nsis
SelfDel::del [/RMDIR] [/REBOOT | /SHUTDOWN] 
```

  
Creates remote thread in the hidden Windows Explorer process, it waits parent process to exit and deletes it's file.

/RMDIR  
if exe directory is empty after file deletion, removes directory as well with this option.

/REBOOT (added by Afrow UK)  
reboots the machine after installer deletion.

/SHUTDOWN (added by Afrow UK)  
shuts the machine down after installer deletion.

## Example

Setup deletion:

```nsis
Function .onInstSuccess

  SelfDel::del

FunctionEnd
```

## Note

The nsis setup with the SelfDel plugin was recognized as virus *HEUR:Trojan.Win32.Invade* by Kaspersky Lab.

> "The Kaspersky product is detecting not on the NSIS installer, but what the NSIS installer is doing. It calls a subfunction Del inside of SelfDel which starts explorer.exe as a suspended process, writes memory into it, and then executes it. If you stay away from using SelfDel and its Del function, the detection would stop occurring. We cannot fix this detection. Attempting to fix it would also allow a large amount of malware to go undetected. *The NSIS plugin authors are encouraged to look for other alternatives for deleting the installer after execution.*"

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/SelfDel_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/SelfDel_plug-in)
