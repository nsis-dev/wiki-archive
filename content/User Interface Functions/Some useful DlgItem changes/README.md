# Some useful DlgItem changes

*Author: Afrow UK*

## Description

These are to change text on different items of your installer. They can be used to change text on the different dialogs of your installer.

## Examples

```nsis
## Change Cancel button text
GetDlgItem $R0 $HWNDPARENT 2
SendMessage $R0 ${WM_SETTEXT} 0 "STR:My Text"

## Change Back button text
GetDlgItem $R0 $HWNDPARENT 3
SendMessage $R0 ${WM_SETTEXT} 0 "STR:My Text"

## Change branding text
GetDlgItem $R0 $HWNDPARENT 1028
SendMessage $R0 ${WM_SETTEXT} 0 "STR:My Branding Text"
```

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Some_useful_DlgItem_changes) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Some_useful_DlgItem_changes)
