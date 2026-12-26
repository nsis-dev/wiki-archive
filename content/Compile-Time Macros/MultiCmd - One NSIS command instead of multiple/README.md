# MultiCmd: One NSIS command instead of multiple

*Author: Afrow UK*

## Links

[MultiCmd.zip](../../../public/images/4/4a/MultiCmd.zip)\
![Zip.gif](../../../public/images/a/a0/Zip.gif) [MultiCmd.zip](http://myweb.tiscali.co.uk/imker/downloads/MultiCmd.zip) (22 KB) (Mirror \#1)

Extract to NSIS folder and place !include MultiCmd.nsh at the top of your script.

## Description

Sometimes you might want to use one File command for loads of files, or one Var command for loads of variables.

Well now you can!

## How To Use / Examples

```nsis
${MultiCmd} Var 'myVar1, myVar2, myVar3'
```

...makes 3 vars

```nsis
${MultiCmd} File '"file with spaces", "/oname=blah.txt" "file2.txt", file3.txt'
```

...adds the 3 files

Use \\ to escape commas (else comma is a parameter seperator).

-Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/MultiCmd:_One_NSIS_command_instead_of_multiple) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/MultiCmd:_One_NSIS_command_instead_of_multiple)
