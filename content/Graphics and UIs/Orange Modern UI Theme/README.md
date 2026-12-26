# "Orange" Modern UI Theme

*Author: MoNKi*

## Links

[Orange-Full-MoNKi.zip](../../../public/images/5/5d/Orange-Full-MoNKi.zip)\
Includes source files in Adobe Photoshop and Macromedia Freehand format.

Extract the package contents in the "${NSISDIR}\Contrib\Graphics" dir.

## Description

The "Orange Modern UI Theme" is a collection of icons and bitmaps for use with the Modern UI, based on the colors of the NSIS website.

It has two themes (general and NSIS), each one with different icons:

![Orange Sets.png](../../../public/images/e/e6/Orange_Sets.png)

Each theme consist of two icons (un/install), two "wizard" bitmaps (un/install), and four "header" bitmaps (un/install, left/right).

## Welcome/Finish Bitmaps

![Orange Wizard.png](../../../public/images/4/45/Orange_Wizard.png)

## Headers

![Orange Headers.png](../../../public/images/c/c4/Orange_Headers.png)

## Icons

![Orange Icon-images.png](../../../public/images/3/36/Orange_Icon-images.png)

## Screenshots

### Install

![Screenshot 1](../../../public/images/6/69/Orange_shoot_1.jpg) ![Screenshot 2](../../../public/images/8/85/Orange_shoot_2.jpg)

### Uninstall

![Screenshot 3](../../../public/images/2/2b/Orange_shoot_un1.jpg) ![Screenshot 4](../../../public/images/e/e7/Orange_shoot_un2.jpg)

## Usage

Here's a simple copy-n-paste example on how to use the orange theme.\
The code below uses the text-on-the-box variant and a right-sided header.

```nsis
; MUI Settings / Icons
!define MUI_ICON "${NSISDIR}\Contrib\Graphics\Icons\orange-install-nsis.ico"
!define MUI_UNICON "${NSISDIR}\Contrib\Graphics\Icons\orange-uninstall-nsis.ico"

; MUI Settings / Header
!define MUI_HEADERIMAGE
!define MUI_HEADERIMAGE_RIGHT
!define MUI_HEADERIMAGE_BITMAP "${NSISDIR}\Contrib\Graphics\Header\orange-r-nsis.bmp"
!define MUI_HEADERIMAGE_UNBITMAP "${NSISDIR}\Contrib\Graphics\Header\orange-uninstall-r-nsis.bmp"

; MUI Settings / Wizard
!define MUI_WELCOMEFINISHPAGE_BITMAP "${NSISDIR}\Contrib\Graphics\Wizard\orange-nsis.bmp"
!define MUI_UNWELCOMEFINISHPAGE_BITMAP "${NSISDIR}\Contrib\Graphics\Wizard\orange-uninstall-nsis.bmp"
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/%22Orange%22_Modern_UI_Theme) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/%22Orange%22_Modern_UI_Theme)
