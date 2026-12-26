# TAPIhelp plug-in

*Author: ryo-oh-ki*

## Links

![Zip.gif](../../../public/images/a/a0/Zip.gif) [tapihelp.zip](http://www.cherubicsoft.com/_media/nsis/tapihelp.zip) - medium (22k)

## Description

Simple plugin that lets you explore TAPI subsystem and report installed modem name and modem device id.

## Plugin Functions

tapihelp  
  
getmodemid

returns modem device id on stack (to get it use Pop $var)

<!-- -->

tapihelp  
  
getmodemname

returns modem name on stack (to get it use Pop $var)

## Version History

0.0.0.1  
first version.

## Sample Script

```nsis
!addplugindir ./debug
!addplugindir ./release
Name	"tapihelp.dll test"
OutFile	"tapihelp.dll test.exe"
ShowInstDetails show
Function .onInit
	InitPluginsDir
	tapihelp::getmodemid
	Pop $0
	tapihelp::getmodemname
	Pop $1
FunctionEnd
Section
	DetailPrint "Modem ID: $0"
	DetailPrint "Modem Name: $1"
	DetailPrint ""
SectionEnd
```

With best regards, Nikolay Raspopov \<<ryo-oh-ki@narod.ru>\>

<http://www.cherubicsoft.com/>

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/TAPIhelp_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/TAPIhelp_plug-in)
