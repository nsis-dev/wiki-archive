# FontInfo plug-in

*Author: Anders*

Extract basic string information from TTF fonts. This is useful if you want to [register a font](../../Pages/Installing%20fonts/README.md) for usage by other applications.

## Plug-in information

- **Version:** 1.0
- **Type:** Runtime plug-in
- **Minimum OS:** Win95
- **Minimum NSIS version:** 2.0
- **License:** GPL v3
- **Download:** [FontInfo.zip](../../../public/images/c/c0/FontInfo.zip)

## Examples

### Get font name

```nsis
Section 
FontInfo::GetFontName "$Fonts\times.ttf"
DetailPrint $0
SectionEnd
```

### Enumerate name strings

```nsis
Function EnumNameStringsCallback
DetailPrint "$0 $1 $2"
; StrCpy $0 "" ; Stop enum
FunctionEnd

Section Enum
GetFunctionAddress $0 EnumNameStringsCallback
FontInfo::EnumNameStrings "$Fonts\Arial.ttf" $0
SectionEnd
```

## History

1.0 - 20221016 - Anders

- Initial release

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/FontInfo_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/FontInfo_plug-in)
