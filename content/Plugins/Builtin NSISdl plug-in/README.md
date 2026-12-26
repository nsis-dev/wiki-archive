# Builtin NSISdl plug-in

## Introduction

This built-in plugin allows you to download files via HTTP (**but not HTTPS**).

## Supported

To find out whether your NSIS installation supports NSISdl, just compile a script. If NSISdl is listed in the compiler log, it is supported.

` Processing config: `\
` Processing plugin dlls: "C:\Program Files\NSIS\Plugins\*.dll"`\
`  - AdvSplash::show`\
`  - Banner::destroy`\
`  - Banner::getWindow`\
`  :`\
`  - NSISdl::download`\
`  - NSISdl::download_quiet`\
`  :`

## Standard usage instructions

There are two methods. The first downloads the file:

` NSISdl::download `[`http://download.nullsoft.com/winamp/client/winamp291_lite.exe`](http://download.nullsoft.com/winamp/client/winamp291_lite.exe)` $0`

And the second downloads it without warnings:

` NSISdl::download_quiet `[`http://download.nullsoft.com/winamp/client/winamp291_lite.exe`](http://download.nullsoft.com/winamp/client/winamp291_lite.exe)` $0`

where `$0` is the name of the local file.

For further usage instructions see [Docs\NSISdl\ReadMe.txt](http://nsis.sourceforge.net/Docs/NSISdl/ReadMe.txt), [NSISdl deletes file(s) when offline](../../Pages/NSISdl%20deletes%20file%28s%29%20when%20offline/README.md), [NSISdl macro system](../../Headers/NSISdl%20macro%20system/README.md).

## Limitations and warnings

- Has a verified risk of causing a false positive for "generic downloader trojan" in Kasperky antivirus software.
- Even if you specify a HTTPS link, this plugin will download via HTTP. If your link is redirected from HTTP to HTTPS via a server-sent HTTP header, you will encounter a timeout error. You might want to use the [Inetc plug-in](../Inetc%20plug-in/README.md) instead.

## Header file with various translations

Deguix has made a NSISdl header file which features various translations.

So far it has been translated into eight languages:

- English
- Portuguese
- Lithuanian
- German
- Chinese Traditional
- Simplified Chinese
- Croatian
- French

For further information and current version visit this thread: [Forum-Thread](http://forums.winamp.com/showthread.php?postid=1279800)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Builtin_NSISdl_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Builtin_NSISdl_plug-in)
