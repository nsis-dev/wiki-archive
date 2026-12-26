# SetCursor Script Header

*Author: Afrow UK*

## Description

This is a script header based on code by Razor and DOCa Cola. I've taken the original code and converted it into macros. The cursor is also now updated immediately without having to move the mouse cursor.

**Note**: This uses the System.dll plugin.

## Usage

```nsis
!include SetCursor.nsh
```

Include the script header. This must be at the top of you installer script.

```nsis
${SetSystemCursor} [cursor_id]
```

**\[cursor_id\]** can be one of the following:

1.  OCR_NORMAL
2.  OCR_IBEAM
3.  OCR_WAIT
4.  OCR_CROSS
5.  OCR_UP
6.  OCR_SIZENWSE
7.  OCR_SIZENESW
8.  OCR_SIZEWE
9.  OCR_SIZENS
10. OCR_SIZEALL
11. OCR_NO
12. OCR_HAND
13. OCR_APPSTARTING

```nsis
${SetFileCursor} [cursor_file]
```

**\[cursor_file\]** must be the full or relative path to a .CUR or .ANI file.

## Examples

```nsis
${SetSystemCursor} OCR_CROSS

${SetFileCursor} 'my_cursor.ani'
```

## Download

[SetCursorHeader.zip](../../../public/images/d/d8/SetCursorHeader.zip)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/SetCursor_Script_Header) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/SetCursor_Script_Header)
