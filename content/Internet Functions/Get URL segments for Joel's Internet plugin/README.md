# Get URL segments for Joel's Internet plugin

*Author: Afrow UK*

## Description

This function will slice up a URL for use with Joel's Internet.dll plugin.

## Usage

```nsis
Push "http://hmd.hostileintent.org/database/mapupdater.txt"
 Call ParseURL
Pop $R1
Pop $R0

# $R1 = database/mapupdater.txt
# $R0 = hmd.hostileintent.org

Internet::GetUrlCode $R0 $R1 $0
DetailPrint $0 # print URL code
```

## The Function

```nsis
Function ParseURL
 Exch $R0 ; url
 Push $R1
 Push $R2
 Push $R3

 StrCpy $R2 0
 Loop1:
  IntOp $R2 $R2 + 1
  StrCpy $R1 $R0 1 $R2
  StrCmp $R1 "" Done
  StrCmp $R1 "/" 0 Loop1
   IntOp $R2 $R2 + 2
   StrLen $R1 $R0
   IntOp $R2 $R1 - $R2
   StrCpy $R0 $R0 "" -$R2
 StrCpy $R2 0
 Loop2:
  IntOp $R2 $R2 + 1
  StrCpy $R1 $R0 1 $R2
  StrCmp $R1 "" Done
  StrCmp $R1 "/" 0 Loop2
   StrCpy $R1 $R0 $R2
   IntOp $R2 $R2 + 1
   StrLen $R3 $R0
   IntOp $R2 $R3 - $R2
   StrCpy $R0 $R0 "" -$R2
 Done:

 Pop $R3
 Pop $R2
 Exch $R1 ; address
 Exch
 Exch $R0 ; rest
FunctionEnd
```

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Get_URL_segments_for_Joel's_Internet_plugin) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_URL_segments_for_Joel's_Internet_plugin)
