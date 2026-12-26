# ActiveX Dll Component Register

*Author: Lorien*

## Description

**Superseded by:** *Install Library* header.\
**Supported on:** *All Windows versions*.

This example use RegDLL and UnregDLL to register and unregister a DLL.

## The Script

```nsis
;To Register a DLL
RegDLL "$INSTDIR\MyDLL.dll"

;To Unregister a DLL
UnRegDLL "$INSTDIR\MyDLL.dll"
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/ActiveX_Dll_Component_Register) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ActiveX_Dll_Component_Register)
