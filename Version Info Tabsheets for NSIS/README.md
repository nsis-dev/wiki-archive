# Version Info Tabsheets for NSIS

_Author: [sgt-d](https://nsis.sourceforge.io/User:sgt-d)_

> **The technique described on this page can now be accomplished in NSIS 2 & 3 without using 3rd-party tools by using `VIProductVersion` and `VIAddVersionKey`**

## Description

This example shows how you can seamlessly add Windows Version Info Tabsheets to all of your NSIS installer executables!
You will need Resource Hacker:
<http://www.users.on.net/johnson/resourcehacker>
This script assumes that you have extracted Resource Hacker to:
`C:\Program Files\ResHack\ResHacker.exe`
Please download [VIT.ZIP](http://forums.winamp.com/attachment.php?s=&postid=931862) and read the `readme.txt` for all of the gory details!

## The Script

VIT Code...

```nsis
Name "Version Info Tabsheets for NSIS"

OutFile "vit.exe"

Section vit

	; edit the path for resource hacker as needed

	; uncomment the !packhdr you want to use (default is automatic)

	; once you get comfortable, replace vit.res (below) with your real version info *.res file.

	; automatic mode (preferred)
	!packhdr tmp.dat '"c:\program files\reshack\reshacker.exe" -addoverwrite tmp.dat, tmp.dat, vit.res, versioninfo,1,'

	; manual mode
	; !packhdr tmp.dat '"c:\program files\reshack\reshacker.exe" -add'

	MessageBox MB_OK \
		"This EXE should now contain a Version Info Tabsheet!  If not, consult readme.txt.  To view it, click OK, then right click the EXE -> Properties -> Version Tab."

	Quit

SectionEnd
```

## Contact

Questions?  Comments?  BUG ME!
Darren Winter / Sgt-D
[mailto:sgt-d@sodpit.com?subject=Version%20Info%20Tabsheets%20for%20NSIS sgt-d at sodpit dot com]

---

Source: [Version Info Tabsheets for NSIS](https://nsis.sourceforge.io/Version_Info_Tabsheets_for_NSIS) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Version_Info_Tabsheets_for_NSIS))
