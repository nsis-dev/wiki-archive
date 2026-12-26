# CallAnsiPlugin plug-in

*Author: Anders*

## Plugin Info

- **Version:** 0.2
- **Type:** Runtime plugin
- **Minimum OS:** NT4
- **Minimum NSIS Version:** 2.4x (Unicode)
- **License:** zlib/libpng
- **Download:** [CallAnsiPlugin_0.2.zip](../../../public/images/7/73/CallAnsiPlugin_0.2.zip)

## Description

This plugin allows you to call a ansi plugin in a unicode installer. If the ansi plugin path starts with "\*", the ansi plugin will not be unloaded (/NOUNLOAD emulation)

The syntax is CallAnsiPlugin::Call \<\[\*\]pluginpath\> \<function\> \<parameter count\> \[parameters\]

If you have problems using this plugin, report back on the talk page or the forum.

## Example

```nsis
InitPluginsDir ;make sure we have $pluginsdir
File "/ONAME=$pluginsdir\dumpstate.dll" "dumpstate.dll" ;you must extract the ansi plugin manually
CallAnsiPlugin::Call "$pluginsdir\dumpstate" debug 2 stack1 "stack 2"
```

## Credits

Written by Anders (For fun and profit?)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/CallAnsiPlugin_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/CallAnsiPlugin_plug-in)
