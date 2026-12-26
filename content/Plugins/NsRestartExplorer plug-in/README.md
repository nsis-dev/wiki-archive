# NsRestartExplorer plug-in

*Author: sherpya*

## Links

[Main Page for the plugin](http://oss.netfarm.it/win32/)\
[My Free software page](http://oss.netfarm.it/)\
[Sources on GitHub](https://github.com/sherpya/nsRestartExplorer)

## Description

**Version:** 1.4\
**Tested on:** *Windows 98SE, Windows XP, Windows XP 64bit, ANSI and UNICODE versions*.

nsRestartExplorer plugin (and also standalone for rundll32) allows to stop, start and gracefully restart explorer. Useful to update shell extensions.

## Usage Example

```nsis
; call action timeout
; action can be quit start or restart
; timeout to wait for explorer action completion,
; infinite wait forever until explorer is ready
; ignore does not wait at all
; a number, milliseconds to wait

nsRestartExplorer::nsRestartExplorer restart infinite
;nsRestartExplorer::nsRestartExplorer start ignore
;nsRestartExplorer::nsRestartExplorer quit 1000
Pop $1
DetailPrint $1

returns OK or ERROR and error description
```

## Credits

Written by [Gianluigi Tiesi](http://oss.netfarm.it/)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/NsRestartExplorer_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NsRestartExplorer_plug-in)
