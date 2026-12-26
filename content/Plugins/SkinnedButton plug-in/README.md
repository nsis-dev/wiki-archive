# SkinnedButton plug-in

:::danger
This plug-in is incompatible with Windows 8, it is not recommended that you use versions \<= 1.2! See [this forum thread](http://forums.winamp.com/showthread.php?t=390225) for more information.
:::

## Download Link

~~![Zip.gif](../../../public/images/a/a0/Zip.gif) [SkinnedButton1.1.exe](http://prdownloads.sourceforge.net/ultramodernui/SkinnedButton1.1.exe?download) (105 KB) - v1.1 by SuperPat~~

or

~~[SkinnedButton-v1.2.zip](../../../public/images/7/7c/SkinnedButton-v1.2.zip) - v1.2 by Slappy~~

## Description

This plug-in allows to skin an installer's buttons. Since version 1.2 it supports change of buttons text color.

I fixed some bugs in this plug-in and added possibility to change colour of texts.

![Example.png](../../../public/images/7/70/Example.png)

## How To Use

### SkinnedButton::skininit DLL Function

Skins the installer's buttons.

*Note*: for version 1.2 you must copy 'skinnedbutton-vs2008.dll' to NSIS/plugins directory and rename it to 'skinnedbutton.dll'

#### Syntax

```nsis
SkinnedButton::skinit "BitmapImage"
Pop "ResultVar"
```

Since version 1.2 You can provide additional parameter - color of buttons' text If you do not specify this parameter, color 0x000000 (Black) will be used.

```nsis
SkinnedButton::skinit "BitmapImage" "0xFFFFFF"
Pop "ResultVar"
```

#### Parameters

ResultVar  
Variable where the result of the operation (if it succeeded or not) is returned.

<!-- -->

BitmapImage  
A 47x30 image file containing two button images of 47x15 each, the first being the button image used when the button is not clicked by the user, and the second being the button image used when the button is clicked by the user.

#### Example

```nsis
skinnedbutton::skinit /NOUNLOAD "$PLUGINSDIR\button.bmp" ; You can add color like "0xFFFFFF" in version 1.2
  Pop $0
  StrCmp $0 "success" noerror
    MessageBox MB_ICONEXCLAMATION|MB_OK "skinned button error: $0"
  noerror:
```

### SkinnedButton::unskinit DLL Function

Releases the skinned buttons resources.

#### Syntax

```nsis
SkinnedButton::unskinit
```

## Problems

- During the installation, the button "Show Detail" is unskinned.
- When the plug-in is used, if you used this code line:`SendMessage $HWNDPARENT "0x408" "-1" ""` to automatically return to the previous page, the installer will crash.

## Versions History

1.2 (17/02/2010)  

- Added color for buttons text (by Slappy)
- Also project is converted to Visual Studio 2008 format

1.1 (15/08/2005)  

- Littles bug fix

1.0 (19/07/2005)  

- First version

## Credits

- Written by SuperPat
  - <http://ultramodernui.sourceforge.net/>
- Based on the [Wansis](../Wansis%20plug-in/README.md) plug-in of Saivert
- Uses wa_dlg.h courtesy of Nullsoft, Inc.

<!-- -->

- Version 1.2 by Slappy

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/SkinnedButton_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/SkinnedButton_plug-in)
