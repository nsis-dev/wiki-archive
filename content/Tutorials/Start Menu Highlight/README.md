# Start Menu Highlight

*Author: kichik*

![XP's new program highlight](../../../public/images/1/17/StartMenuHighlight.jpg) Windows XP has introduced a feature that automatically highlights newly installed programs in the Start Menu. Because it's automatic, there's no API function you need to call or registry value you need to modify to get your program highlighted too.

So how do you get it highlighted? Very simple, add a [version information resource](http://msdn.microsoft.com/en-us/library/6fkzft86.aspx) to it. If you create a shortcut to an executable with a version resource, it will be highlighted and show a nice balloon informing the user of the new program.

More information about this topic is available at [Raymond Chen's blog](http://blogs.msdn.com/oldnewthing/archive/2005/11/24/496690.aspx). It doesn't mention version information which, according to my tests, was the only thing that triggers this. However, he works for Microsoft, so he probably knows better...

--kichik 03:51, 2 December 2005 (PST)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Start_Menu_Highlight) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Start_Menu_Highlight)
