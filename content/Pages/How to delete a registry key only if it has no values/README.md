# How to delete a registry key only if it has no values

*Author: lewellyn*

## Description

You may have noticed by now that 'DeleteRegKey /ifempty' considers a key empty if it has no subkeys. But what about when you expect the key to have values but not subkeys?

## The Script

```nsis
; Delete Registry Key if there are no more values
ClearErrors
EnumRegValue $R0 HKLM "${RegistryKey}" 0
IfErrors +1 +2
DetailPrint "(Registry Key Error: ${RegistryKey})" ; Put your error handling here.
StrCmp $R0 "" +1 +3
DeleteRegKey HKLM "${RegistryKey}" ; This will delete the key if there are no more values...
DetailPrint "Removing Registry Key: ${RegistryKey}"
; ;Continue your stuff here.
```

When modifying this snippet, please keep in mind how the relative jumps work. The docs are handy with this. :)

---

Source: [How to delete a registry key only if it has no values](https://nsis.sourceforge.io/How_to_delete_a_registry_key_only_if_it_has_no_values) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/How_to_delete_a_registry_key_only_if_it_has_no_values))
