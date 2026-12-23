# REG MULTI SZ Editor

*Author: KiCHiK*

This header file makes it easier to edit, replace or add single strings in a REG_MULTI_SZ value without any size limitations or the need to operate on all of the strings at once.

## Download

<a href="../../../public/images/c/c6/RegMultiSzEditor.zip">RegMultiSzEditor.zip</a>

## Advantages

- Doesn't require any plugins
- Supports values longer than 1024 characters
- Supports strings longer than 1024 characters as part of an even longer value
- Provides editing functionality per string
- Shared code for both Unicode and ANSI installers
- Has unit tests

## Caveats

- Not very fast

## Examples

### Append

```nsis
!include RegMultiSzEditor.nsh

Function keep

	${EditRegMultiSZ_Keep}

FunctionEnd

Function append

	${EditRegMultiSZ_Add} "something that goes last"

FunctionEnd

Section test

	!insertmacro EditRegMultiSZ ${HKEY_LOCAL_MACHINE} Software\NSIS\test multi "" keep append

SectionEnd
```

### Prepend

```nsis
!include RegMultiSzEditor.nsh

Function prepend

	${EditRegMultiSZ_Add} "something that goes first"

FunctionEnd

Function keep

	${EditRegMultiSZ_Keep}

FunctionEnd

Section test

	!insertmacro EditRegMultiSZ ${HKEY_LOCAL_MACHINE} Software\NSIS\test multi prepend keep ""

SectionEnd
```

### Replace

```nsis
!include LogicLib.nsh
!include RegMultiSzEditor.nsh

Function replace

	${If} $rSTR == "something to replace"
		${EditRegMultiSZ_Add} "replacement"
	${Else}
		${EditRegMultiSZ_Keep}
	${EndIf}

FunctionEnd

Section test

	!insertmacro EditRegMultiSZ ${HKEY_LOCAL_MACHINE} Software\NSIS\test multi "" replace ""

SectionEnd
```

---

Source: [REG MULTI SZ Editor](https://nsis.sourceforge.io/REG_MULTI_SZ_Editor) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/REG_MULTI_SZ_Editor))
