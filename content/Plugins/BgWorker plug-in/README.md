# BgWorker plug-in

*Author: Anders*

## Plugin Info

- **Version:** 20091001 [BgWorker.zip](../../../public/images/6/62/BgWorker.zip)
- **Type:** Runtime plugin
- **Character encoding:** Ansi & Unicode (First plugin to feature both in a single DLL?)
- **Minimum OS:** Win95/NT4

## Description

This plugin calls the address stored in $0 in a low priority background thread, the "main" thread will process window messages while waiting for the worker thread. Note that some internal functions and 3rd party components might not work in a separate thread!

## Usage Example

```nsis
GetFunctionAddress $0 workerfunc
BgWorker::CallAndWait ;Calls address stored in $0 in a background thread
```

## Credits

Written by Anders (For fun and profit?)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/BgWorker_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/BgWorker_plug-in)
