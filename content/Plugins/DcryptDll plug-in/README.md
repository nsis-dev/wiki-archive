# DcryptDll plug-in

*Author: Arrby*

## Links

Download link:

[DcryptDll.zip](../../../public/images/0/01/DcryptDll.zip)

<https://github.com/swallowdir/nsis-dcrypt/releases/download/v1.0/DcryptDll.zip> (Unicode version)

The .zip file above includes a Plugin for NSIS (DcryptDll.dll) and two executable binaries (Ncrypt.exe & GenKeys.exe), the source to build all 3, two example .nsi scripts showing possible usage, the how to use document DcryptDllReadme.html, and a couple of other supporting files.

## Description

These add encryption / decryption capability to NSIS using the [RC4](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Wikipedia:RC4) algorithm but it can also hash the string with the [MD5](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Wikipedia:MD5) algorithm.

In a manner similar to the ExtractDllEx plugin, one program is used on the computer you are <em>compiling</em> your NSIS script on to do the <b>encryption</b>, and the plugin is used to do the <b>decryption</b> when the Installer .exe is actually executing.

Ncrypt.exe is the program you use for the encryption, DcryptDll.dll is the plugin used to do the decryption.

The NGenKeys.exe is not necessary, but is included for convenience: you can use it to generate the KeyStrings you will need for encrypting and decrypting the files.

The zip file was built so that you can just extract it (preserving folder names) to your NSIS distribution <em>Contrib</em> folder. You should either move the plugin to the <em>Plugins</em> folder or recompile the source (the VC++ 6.0 project file has output set to the Plugins directory).\
You can move Ncrypt.exe and NGenKeys.exe to some folder included in your PATH environment variable or whatever.

Please let me know if you find any of those "dreaded" bugs.

## FAQ

#### Does DcryptDll support solid compression?

- Since DCryptDll only handles encryption, you can make it support whatever type of compression you need. A common technique is to use [7-zip](http://www.7-zip.org) or another freely redistributable command-line archiving tool to compress all of the files that you need encrypted, and then write a batch script that encrypts the archive at compile time, using temporary files and !define to pass information between the compiler/preprocessor and the encryption tools. NCrypt.exe and NGenKeys.exe are your friends.

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/DcryptDll_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/DcryptDll_plug-in)
