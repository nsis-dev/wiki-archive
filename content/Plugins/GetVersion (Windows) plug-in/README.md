# GetVersion (Windows) plug-in

*Author: Afrow UK*

## Deprecated

<span style="color:#FF0000">I am no longer maintaining this plug-in. I recommend using [WinVer.nsh](../../Other%20Products%20Version%20Detection%20Functions/Get%20Windows%20version/README.md) instead, which is bundled with NSIS.</span>

## Windows 8 or above detection

- If using NSIS 3.0 or above, use the **ManifestSupportedOS** installer attribute and the bundled WinVer.nsh
- If using NSIS 2.46 or below, use [!packhdr](../../Pages/Using%20!packhdr/README.md) to embed additional supported OS GUIDs and an updated [WinVer.nsh](http://forums.winamp.com/showpost.php?p=2949897&postcount=5)

## Description

A plugin that gets Windows version information (name, type, version, server name, service pack, service pack build).

[GetVersion.zip](../../../public/images/8/8a/GetVersion.zip)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/GetVersion_%28Windows%29_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/GetVersion_%28Windows%29_plug-in)
