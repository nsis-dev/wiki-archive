# Copy Registry Key

*Author: Iceman_K*

## Description

Use this function to copy a registry key along with all its values and subkeys to another location in the registry.

## Usage

Normal:

```nsis
${COPY_REGISTRY_KEY} SOURCEROOTKEY SOURCESUBKEY TARGETROOTKEY TARGETSUBKEY
```

Uninstaller:

```nsis
${UN.COPY_REGISTRY_KEY} SOURCEROOTKEY SOURCESUBKEY TARGETROOTKEY TARGETSUBKEY
```

## Examples

Normal:

```nsis
!include registry.nsh

!insertmacro COPY_REGISTRY_KEY

Section
	${COPY_REGISTRY_KEY} HKLM SOFTWARE\NSIS HKLM SOFTWARE\BACKUP\NSIS
SectionEnd
```

Uninstaller:

```nsis
!include registry.nsh

!insertmacro UN.COPY_REGISTRY_KEY

Section uninstall
	${UN.COPY_REGISTRY_KEY} HKLM SOFTWARE\NSIS HKLM SOFTWARE\BACKUP\NSIS
SectionEnd
```

## The Function

<a href="../../../public/images/9/9a/CopyRegistryKey.zip">CopyRegistryKey.zip</a>

---

Source: [Copy Registry Key](https://nsis.sourceforge.io/Copy_Registry_Key) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Copy_Registry_Key))
