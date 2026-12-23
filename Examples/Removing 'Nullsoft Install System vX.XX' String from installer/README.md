# Removing 'Nullsoft Install System vX.XX' String from installer

You can remove the text 'Nullsoft Install System vX.XX' from the installer window by setting the installer attribute:

```nsis
BrandingText " "
```

Notice that this string contains a space character.

You can use this function to set your own branding text:

```nsis
BrandingText "My Company"
```

---

Source: [Removing 'Nullsoft Install System vX.XX' String from installer](https://nsis.sourceforge.io/Removing_%27Nullsoft_Install_System_vX.XX%27_String_from_installer) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Removing_%27Nullsoft_Install_System_vX.XX%27_String_from_installer))
