# PSPad

*Author: Rob Loach*

![PSPad with NSIS integration](../../../public/images/5/5f/PSPad-NSIS.png)[PSPad](README.md) editor is freeware programmer editor, usable for people who:

- work with various programming environments
- like highlighted syntax in code
- need a small tool with simple controls and the capabilities of a mighty code editor
- are looking for a tool to work with plain text
- want to save money and still have the functionality of professional products

## Integrating with NSIS

PSPad can integrate with NSIS perfectly with both syntax highlighting and compiling abilities. To enable this, you must perform the following steps:

1.  In the menu, select Settings -\> Highlighter Settings.
2.  Select a free "\<not assigned\>" item.
3.  ![PSPad Compiler Settings](../../../public/images/9/96/PSPad-NSIS-Settings.png)Under "User Highlighters", select *Nullsoft Install System*.
4.  Under the "Specification" tab, set the Help File to *NSIS.chm* found in the NSIS directory.
5.  In the "Compiler" tab, set the compiler property to *makensis.exe* in the NSIS directory (you can browse for it).
6.  Set the Parameters property to *"%File%"*, with the quotes.
7.  Check on *Save All Files Before Compilation*.
8.  Check on *Capture Program Output Window*.
9.  Check on *Hide Output Window*.
10. In LOG Parser, enter the following: *Error in script "%F" on line %L\**
11. Hit OK.
12. PSPad should now be able to open \*.nsi files and display NSIS syntax highlighting. You can also hit compile (CTRL-F9) and it will compile the application from PSPad itself, displaying the output in the Log window. You can double click on errors to be taken to the error's line number. When you don't know what a command means, highlight it, right click and select "Help for Language".

## NSIS Syntax Highlighter for PSPad

You can download the highlighter: [Highlighter.zip](../../../public/images/f/f1/Highlighter.zip). Place it in your PSPad\Syntax folder.

## See also

- [PSPad Official Website](http://www.pspad.com)
- [Download PSPad](http://www.pspad.com/en/download.php)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/PSPad) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/PSPad)
