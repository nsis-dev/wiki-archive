# ChangeRes plug-in

*Author: daniel*

## Links

[ChangeRes.zip](../../../public/images/8/8e/ChangeRes.zip)

## Description

**Version:** 10/Mar/2003.

The ChangeRes plugin is for changing the screen resolution.

Trying to find the registry settings to change the res was a real pain so I made this simple plugin.

## Example of Use

```nsis
Section
  ; ChangeRes::ChangeResolution width height color_depth frequency
  ; pushes 'DISP_CHANGE_SUCCESSFUL' onto the stack if successful, or an 
  ; error string otherwise
  ChangeRes::ChangeResolution 1024 768 32 60
SectionEnd
```

daniel

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/ChangeRes_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ChangeRes_plug-in)
