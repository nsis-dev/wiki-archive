# Polyglot

## Batch (NT)

```nsis
/*>nul 2>&1&@echo off&rem Note that this line will be visible when executed
echo Hello World
goto :EOF &rem */

Page instfiles

Section
	DetailPrint "Hello World"
SectionEnd
```

## C/C++

```nsis
# define /*
!define /**/ MYNUMBER 1234
```

---

```nsis
#if 0 /* NSIS */
Page InstFiles

Section
  DetailPrint "Hello World"
SectionEnd
!if 0
#else /* C */
#include <stdio.h>

int main()
{
  return !printf("Hello World\n");
}
#if 0
!endif
#endif
#endif //~ EOF */
```

## C#

```nsis
#if NSIS
Page InstFiles

Section
  DetailPrint "Hello World"
SectionEnd
!if 0
#elif !NSIS
using System;

class TestApp {
  public static void Main()
  {
    Console.WriteLine("Hello World");
  }
}
#else
!endif
#endif
```

## Inf

```nsis
/*
[Version]
Signature=$CHICAGO$

[DefaultInstall]
AddReg=AddReg

[AddReg]
HKLM,Software\Test,,,"Hello World"

[Strings]
[EOF]
*/

Page instfiles

Section
	DetailPrint "Hello World"
SectionEnd
```

---

Source: [Polyglot](https://nsis.sourceforge.io/Polyglot) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Polyglot))
