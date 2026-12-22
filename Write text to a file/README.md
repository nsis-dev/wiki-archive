# Write text to a file

_Author: [rainmanp7](https://nsis.sourceforge.io/User:rainmanp7)_

## Description

This example shows you how to write text to a new file.

For more advanced examples, see [Reading and Writing in files](../Reading%20and%20Writing%20in%20files/README.md).

## The Script

```nsis
FileOpen $9 apachesrvin.bat w ; Opens a Empty File and fills it
FileWrite $9 "cd $INSTDIR\apache$\r$\n"
FileWrite $9 "apache -n Apache -k install$\r$\n"
FileWrite $9 "net start Apache$\r$\n"
FileWrite $9 "exit$\r$\n"
FileClose $9 ; Closes the filled file
```

---

Source: [Write text to a file](https://nsis.sourceforge.io/Write_text_to_a_file) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Write_text_to_a_file))
