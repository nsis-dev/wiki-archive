# NsDialogs UserData

## Description

This header is an extension to the existing `nsDialogs.nsh` header file, and adds the ability to use the UserData commands of the nsDialogs plugin with the more user-friendly `${NSD_*}` syntax.

## Header

This header is very small and is presented here directly:

```nsis
!macro NSD_SetUserData hwnd data
	nsDialogs::SetUserData ${hwnd} ${data}
!macroend

!define NSD_SetUserData "!insertmacro NSD_SetUserData"

!macro NSD_GetUserData hwnd outvar
	nsDialogs::GetUserData ${hwnd}
	Pop ${outvar}
!macroend

!define NSD_GetUserData "!insertmacro NSD_GetUserData"
```

## Usage

```nsis
${NSD_SetUserData} <hwnd> <data>
${NSD_GetUserData} <hwnd> <outvar>
```

---

Source: [NsDialogs UserData](https://nsis.sourceforge.io/NsDialogs_UserData) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NsDialogs_UserData))
