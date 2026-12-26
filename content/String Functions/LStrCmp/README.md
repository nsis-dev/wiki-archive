# LStrCmp

*Author: Afrow UK*

## Download

[LStrCmp.zip](../../../public/images/5/54/LStrCmp.zip)

## Description

Calls kernel32::LStrCmp API to compare two strings case sensitively. NSIS's StrCmp does not compare strings case sensitively.

*Note: with NSIS v2.13, StrCmpS has been introduced as a native script command, which does the same as the code described below*

**Requires:** System.dll

## Usage

```nsis
${LStrCmp} str1 str2 jump_if_equal jump_if_not_equal
```

## Usage 2

```nsis
${LStrCmpVar} $R1 ; Temp var to be used by LStrCmp ($R0 used by default)
${LStrCmp} str1 str2 jump_if_equal jump_if_not_equal
```

## Script header settings

```nsis
!define SystemDLLPath "$EXEDIR\DLLs\System.dll"
!include LStrCmp.nsh
```

Sets the path of System DLL to call (if you want to control where the DLL is put). This is completely optional.

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/LStrCmp) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/LStrCmp)
