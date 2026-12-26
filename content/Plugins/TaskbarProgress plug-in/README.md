# TaskbarProgress plug-in

*Author: Anders*

## Plugin Info

- **Version:** 20091109
- **Type:** Runtime plugin
- **Character encoding:** Ansi & Unicode
- **Minimum OS:** Win95/NT4 (Only visible on Win7+)
- **Minimum NSIS Version:** 2.43
- **License:** zlib/libpng
- **Download:** [Win7TaskbarProgress_20091109.zip](../../../public/images/6/6f/Win7TaskbarProgress_20091109.zip)

![TaskbarProgress plug-in W7tbp.png](../../../public/images/d/da/TaskbarProgress_plug-in_W7tbp.png)

## Usage Example

```nsis
Function showInstFiles
w7tbp::Start
FunctionEnd


page instfiles "" showInstFiles
```

## Credits

Written by Anders (For fun and profit?)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/TaskbarProgress_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/TaskbarProgress_plug-in)
