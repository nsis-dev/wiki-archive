# TitlebarProgress plug-in

*Author: Anders*

## Plugin Info

- **Version:** 20091110
- **Type:** Runtime plugin
- **Character encoding:** Ansi & Unicode
- **Minimum OS:** Win95/NT4
- **Minimum NSIS Version:** 2.43
- **License:** zlib/libpng
- **Download:** [TitlebarProgress.zip](../../../public/images/f/fc/TitlebarProgress.zip)

## Description

This plugin will append a install progress percent to the window title

## Usage Example

```nsis
Function showInstFiles
titprog::Start
FunctionEnd


page instfiles "" showInstFiles
```

## Credits

Written by Anders (For fun and profit?)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/TitlebarProgress_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/TitlebarProgress_plug-in)
