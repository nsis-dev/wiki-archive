# Adding an icon for your program or web page to the IE toolbar

_Author: [ZmAn3](https://nsis.sourceforge.io/User:ZmAn3)_

## Description

These macros below add or remove items from the Internet Explorer toolbar.
You have to restart Internet Explorer in order to work. You have to add that
item from "Customize Toolbar" window in order to appear directly to your toolbar.
Tested only on Windows XP SP2.

## How To Use

```nsis
${IEToolBarItem_Add} "GUID" "Name" "Exec" "Icon" "HotIcon" "DefVisible(Yes|No)"
```

**GUID**

Your application GUID. If you don't have one, use the function from [Create a GUID, a Globally Unique Identifier](https://nsis.sourceforge.io/Create_a_GUID,_a_Globally_Unique_Identifier) page.

**Name**

Name of the item to appear as the button name.

**Exec**

File, folder or web page to open when clicking the button. Accepts parameters.

**Icon**

Specifies the icon to be used on normal state.

**HotIcon**

Specifies the icon to be used on mouse over state.

**DefVisible(Yes|No)**

Shows the button or not to the "Customize Toolbar" window. Default value is "No".

```nsis
${IEToolBarItem_Remove} "GUID"
```

**GUID**

Your application GUID used on _`${IEToolBarItem_Add}`_.

## The Macros

```nsis
!define IEToolBarItem_KeyName "SOFTWARE\Microsoft\Internet Explorer\Extensions"

!define IEToolBarItem_Add "!insertmacro IEToolBarItem_Add"

!macro IEToolBarItem_Add "GUID" "Name" "Exec" "Icon" "HotIcon" "DefVisible"
	WriteRegStr HKLM "${IEToolBarItem_KeyName}\${GUID}" "ButtonText" "${Name}"
	WriteRegStr HKLM "${IEToolBarItem_KeyName}\${GUID}" "CLSID" "{1FBA04EE-3024-11d2-8F1F-0000F87ABD16}"
	WriteRegStr HKLM "${IEToolBarItem_KeyName}\${GUID}" "Default Visible" "${DefVisible}"
	WriteRegStr HKLM "${IEToolBarItem_KeyName}\${GUID}" "Exec" "${Exec}"
	WriteRegStr HKLM "${IEToolBarItem_KeyName}\${GUID}" "Icon" "${Icon}"
	WriteRegStr HKLM "${IEToolBarItem_KeyName}\${GUID}" "HotIcon" "${HotIcon}"
	WriteRegStr HKLM "${IEToolBarItem_KeyName}\${GUID}" "IeakPolicy" ""
!macroend

!define IEToolBarItem_Remove "!insertmacro IEToolBarItem_Remove"

!macro IEToolBarItem_Remove "GUID"
	DeleteRegKey HKLM "${IEToolBarItem_KeyName}\${GUID}"
!macroend
```

Written by [Zman3](https://nsis.sourceforge.io/User:Zman3).\
Modified by [deguix](https://nsis.sourceforge.io/User:deguix).

<http://www.emeraldcpu.com/zman3/main.php>

---

Source: [Adding an icon for your program or web page to the IE toolbar](https://nsis.sourceforge.io/Adding_an_icon_for_your_program_or_web_page_to_the_IE_toolbar) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Adding_an_icon_for_your_program_or_web_page_to_the_IE_toolbar))
