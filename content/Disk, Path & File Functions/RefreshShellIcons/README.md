# RefreshShellIcons

*Author: saivert*

## Description

This function refreshes the shell associations. Do this after setting file associations.

## Usage

```nsis
  Call RefreshShellIcons
```

## The Function

```nsis
Function RefreshShellIcons
  !define SHCNE_ASSOCCHANGED 0x08000000
  !define SHCNF_IDLIST 0
  System::Call 'shell32.dll::SHChangeNotify(i, i, i, i) v (${SHCNE_ASSOCCHANGED}, ${SHCNF_IDLIST}, 0, 0)'
FunctionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/RefreshShellIcons) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/RefreshShellIcons)
