# Crypto plug-in

*Author: GAG*

*Author: Anders*

## Plug-in Info

- **Version:** 1.4
- **Type:** Runtime plug-in (Ansi & Unicode)
- **Minimum OS:** Win95.OSR2 (IE3+), WinNT4 (IE3+)
- **Minimum NSIS version:** 2.45
- **License:** Freeware
- **Download:** [Crypto.zip](../../../public/images/c/cd/Crypto.zip)

:::danger
Version 1.2 and earlier fails on Windows Server with the NTE_BAD_KEYSET error and should not be used!
:::

## Introduction

This plug-in allows you to generate cryptographic hashes and random numbers. It uses the [Microsoft Cryptography API](https://msdn.microsoft.com/en-us/library/ms867086.aspx) (MS-CAPI).

## Supported hash algorithms

MD2, MD4, MD5, SHA1, SHA2, SHA2-384, SHA2-512.

The SHA-2 family is only supported on [Windows XP.SP3](https://blogs.technet.microsoft.com/pki/2010/09/30/sha2-and-windows/), Windows 2003 with KB938397, and Vista or higher.

## Examples

### String hash

```nsis
Crypto::HashData "SHA1" "The quick brown fox jumps over the lazy dog"
Pop $0
DetailPrint Hash=$0 ; 2FD4E1C67A2D28FCED849EE1BB76E7391B93EB12
```

```nsis
!include LogicLib.nsh
ClearErrors
Crypto::HashData "SHA2" "How vexingly quick daft zebras jump"
Pop $0
${If} ${Errors}
	DetailPrint "SHA2 not supported, cannot calculate hash!"
${Else}
	DetailPrint "$0" ; 2202BB2E270ED226682C2855AE94144ED192ADB10B5AE9DE93ED4E0A425EA0B6
${EndIf}
```

### File hash

```nsis
!include LogicLib.nsh
ClearErrors
Crypto::HashFile "MD5" "$ExePath"
Pop $0
${If} ${Errors}
	DetailPrint "Unable to compute the hash!"
${Else}
	DetailPrint "MD5 of myself is $0"
${EndIf}
```

### Random number generator

```nsis
Crypto::RNG
Pop $0 ; $0 now contains 100 bytes of random data in hex format
StrCpy $0 "0x$0" 18 ; Extract the first 8 bytes
DetailPrint "64-bit random number: $0"
```

## History

1.4 - 20160412 - Anders

- Added RNG

1.3 - 20160406 - Anders

- Rewritten from scratch
- Supports SHA-2 on systems with PROV_RSA_AES
- Sets the error flag on errors

[1.2 - November 25, 2013 - GAG](http://nsis.sourceforge.net/mediawiki/index.php?title=Crypto_plug-in&oldid=23970)

- ~~Fixed CryptAcquireContext NTE_BAD_KEYSET (0x80090016) and NTE_KEYSET_ENTRY_BAD (0x8009001A) errors~~
- Technical note: original Crypto.dll was unpacked and patched (CryptAcquireContext call parameters patched; corresponding relocation records removed; version information updated)

1.1 - May 6, 2004 - GAG

- Created Hash Calculator example
- Improved documentation

1.0 - April 7, 2004 - GAG

- Initial release
- Supported algorithms: MD5\|SHA1\|MD2\|MD4\|MAC

## Links

- [Forum thread](http://forums.winamp.com/showthread.php?p=2977435)
- ![Zip.gif](../../../public/images/a/a0/Zip.gif) [hashcalc12.zip](http://forums.winamp.com/attachment.php?attachmentid=50873&d=1385414389) (31.2 KB) (Calculates hashes of strings or files)\

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Crypto_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Crypto_plug-in)
