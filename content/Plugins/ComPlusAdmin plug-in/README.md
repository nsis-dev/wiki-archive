# ComPlusAdmin plug-in

*Author: CoffeeMug*

## Links

[ComPlusAdmin.zip](../../../public/images/7/70/ComPlusAdmin.zip)

[ComPlusAdmin-2.zip](../../../public/images/3/3f/ComPlusAdmin-2.zip)

[ComPlusAdminEX.zip](../../../public/images/6/6d/ComPlusAdminEX.zip)

## Description

**Version:** 16/Apr/2004.

This dll is a plugin for NSIS installation system and is designed to provide simple COM+ administration functions. The dll only allows creating and deleting applications and adding and removing components. It does not allow modification of application's properties as I didn't need this functionality for my installer. If anyone extends this dll with more functionality please email me at vakhmechet@intellectconsulting.com. I'd love to hear of your extensions and/or improvements.

-- Carl Waldbieser 18 may 2006

I discovered some bugs in this plugin back in January. I also noticed that the case of the COM+ package name had to exactly match the call in the installer. I relaxed this requirement by implementing a case insensitive match. I hope this is useful, as this plugin helped me out very much! I have uploaded the edited project as ComPlusAdmin-2.zip.

paul.lab 17 may 2007

There is an updated version that allows modification of application's properties as well as Username/pwd uploaded as complusadminex.zip (ro have a look in the forum) There is also a vb6 helper application included to return app properties from an already installed app to ease the install build process.

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/ComPlusAdmin_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ComPlusAdmin_plug-in)
