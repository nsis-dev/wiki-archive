# CPUFeatures plug-in

*Author: LoRd MuldeR*

This very simple plug-in can detect the supported CPU features (MMX, 3DNow!, SSE*x*, AVX*x*, FMA*x*, etc) at runtime.

Furthermore the number of available CPU's (aka "CPU cores") as well as the CPU vendor (Intel, AMD, other) can be reported.

**ANSI and Unicode builds available. Support operating systems: Windows 2000 and later.**

*Acknowledgement:* This plug-in is based on CPU detection code from the [x264](http://www.videolan.org/developers/x264.html) project. Please see [cpu.c](http://git.videolan.org/gitweb.cgi?p=x264.git;a=blob;f=common/cpu.c) for details!

## Supported functions

- Query CPU feature flags\
  `${CPUFeatures.GetFlags} out_var`\
  Result: Integer value as Hex string
- Get number of processors (CPU cores)\
  `${CPUFeatures.GetCount} out_var`\
  Result: Positive Integer number or "error"
- Query all supported CPU features\
  `${CPUFeatures.GetFeatures} out_var`\
  Result: Comma-separated list of all supported features
- Query CPU vendor:\
  `${CPUFeatures.GetVendor} out_var`\
  Result: "Intel", "AMD" or "Other"
- Check for a single CPU feature\
  `${CPUFeatures.CheckFeature} feature out_var`\
  Result: "yes" (supported), "no" (unsupported) or "error" (invalid parameter)
- Check for multiple CPU features (comma-separated list)\
  `${CPUFeatures.CheckFeature} feature_list out_var`\
  Result: "yes" (all are supported), "no" (at least one is unsupported) or "error" (invalid parameter)

### LogicLib support

- Evaluates to <i>TRUE</i> iff specified CPU features is supported\
  <font color="grey">`${If}`</font>` ${CPUSupports} <feature> `<font color="grey">`... ${EndIf}`</font>
- Evaluates to <i>TRUE</i> iff all specified CPU features are supported\
  <font color="grey">`${If}`</font>` ${CPUSupportsAll} <feature_list> `<font color="grey">`... ${EndIf}`</font>
- Evaluates to <i>TRUE</i> iff running on an Intel processor\
  <font color="grey">`${If}`</font>` ${CPUIsIntel} `<font color="grey">`... ${EndIf}`</font>
- Evaluates to <i>TRUE</i> iff running on an AMD processor\
  <font color="grey">`${If}`</font>` ${CPUIsAMD} `<font color="grey">`... ${EndIf}`</font>

## Supported CPU Flags

- `MMX1` - MMX supported
- `MMX2` - MMX2 aka MMXEX aka Integer-SSE supported
- `SSE1` - SSE supported
- `SSE2` - SSE2 supported
- `SSE2_SLOW` - Most SSE2 functions are SLOW (e.g. Athlon64)
- `SSE2_FAST` - Some SSE2 functions are only faster on specific CPU's (Core2 and Phenom)
- `SSE3` - SSE3 supported
- `SSSE3` - SSSE3 supported
- `FAST_SHUFFLE` - Penryn, Nehalem, and Phenom have fast shuffle units
- `STACK_MOD4` - Stack is only mod4, not mod16
- `SSE4` - SSE4.1 supported
- `SSE4.2` - SSE4.2 supported
- `SSE_MISALIGN` - Phenom support for misaligned SSE instruction arguments
- `LZCNT` - Phenom support for "leading zero count" instruction
- `SLOW_CTZ` - BSR/BSF x86 instructions are really slow
- `SLOW_ATOM` - Intel Atom ("the Atom just sucks")
- `AVX1` - AVX supported, also by the OS (AVX requires OS support even if YMM registers aren't used)
- `XOP` - AMD XOP supported
- `FMA4` - AMD FMA4 supported
- `AVX2` - AVX2 supported
- `FMA3` - Intel FMA3 supported
- `3DNOW` - AMD 3DNow! supported
- `3DNOW_EX` - AMD 3DNow!+ (aka Enhanced 3DNow!) supported

## Example

How to use the CPUFeatures plug-in:

```nsis
!include "LogicLib.nsh"
!include "CPUFeatures.nsh"

RequestExecutionLevel user
ShowInstDetails show

; Query basic CPU information
Section
	${CPUFeatures.GetFlags} $0
	DetailPrint "CPU Flags: $0"
	
	${CPUFeatures.GetCount} $0
	DetailPrint "CPU Count: $0"
	
	${CPUFeatures.GetFeatures} $0
	DetailPrint "CPU Features: $0"

	${CPUFeatures.GetVendor} $0
	DetailPrint "CPU Vendor: $0"
SectionEnd

; Check individual feature flags
; Find a list of supported feature flags in CPUFeatures.nsh!
Section
	${CPUFeatures.CheckFeature} "MMX1" $0
	DetailPrint "Has MMX: $0"

	${CPUFeatures.CheckFeature} "MMX2" $0
	DetailPrint "Has MMX2: $0"

	${CPUFeatures.CheckFeature} "SSE1" $0
	DetailPrint "Has SSE: $0"

	${CPUFeatures.CheckFeature} "SSE2" $0
	DetailPrint "Has SSE2: $0"

	${CPUFeatures.CheckFeature} "SSE3" $0
	DetailPrint "Has SSE3: $0"

	${CPUFeatures.CheckFeature} "SSSE3" $0
	DetailPrint "Has SSSE3: $0"

	${CPUFeatures.CheckFeature} "SSE4.2" $0
	DetailPrint "Has SSE4.2: $0"

	${CPUFeatures.CheckFeature} "AVX1" $0
	DetailPrint "Has AVX: $0"

	${CPUFeatures.CheckFeature} "AVX2" $0
	DetailPrint "Has AVX2: $0"

	${CPUFeatures.CheckFeature} "3DNOW" $0
	DetailPrint "Has 3DNOW: $0"

	${CPUFeatures.CheckFeature} "3DNOW_EX" $0
	DetailPrint "Has 3DNOW_EX: $0"

	${CPUFeatures.CheckFeature} "FMA3" $0
	DetailPrint "Has FMA3: $0"

	${CPUFeatures.CheckFeature} "FMA4" $0
	DetailPrint "Has FMA4: $0"

	; Next call is supposed to fail!
	${CPUFeatures.CheckFeature} "SSE7" $0
	DetailPrint "Has SSE7: $0"
SectionEnd

; Check multiple features at once
; Returns only "yes", if *all* features are supported
Section
	${CPUFeatures.CheckAllFeatures} "MMX1,SSE1" $0
	DetailPrint "Has MMX+SSE: $0"

	${CPUFeatures.CheckAllFeatures} "MMX1,3DNOW" $0
	DetailPrint "Has MMX1+3DNOW: $0"

	${CPUFeatures.CheckAllFeatures} "MMX1,SSE1,SSE2,SSE3,SSSE3" $0
	DetailPrint "Has MMX+SSE+SSE2+SSE3+SSSE3: $0"

	${CPUFeatures.CheckAllFeatures} "MMX1,SSE1,SSE2,SSE3,SSSE3,SSE4" $0
	DetailPrint "Has MMX+SSE+SSE2+SSE3+SSSE3+SSE4: $0"

	; Next call is supposed to fail!
	${CPUFeatures.CheckAllFeatures} "MMX1,SSE1,SSE2,SSE3,SSSE3,SSE7" $0
	DetailPrint "Has MMX+SSE+SSE2+SSE3+SSSE3+SSE7: $0"
SectionEnd

; Use LogicLib to check CPU features
Section
	${If} ${CPUSupports} "MMX1"
		DetailPrint "This CPU spports MMX"
	${EndIf}
	${If} ${CPUSupports} "SSE1"
		DetailPrint "This CPU spports SSE"
	${EndIf}
	${If} ${CPUSupports} "SSSE3"
		DetailPrint "This CPU spports SSSE3"
	${EndIf}
	${If} ${CPUSupports} "3DNOW"
		DetailPrint "This CPU spports SSSE3"
	${EndIf}
	${If} ${CPUSupports} "AVX1"
		DetailPrint "This CPU spports AVX"
	${EndIf}

	${If} ${CPUSupportsAll} "MMX1,SSE1"
		DetailPrint "This CPU spports MMX+SSE"
	${EndIf}
	${If} ${CPUSupportsAll} "MMX1,3DNOW"
		DetailPrint "This CPU spports MMX+3DNOW"
	${EndIf}
	${If} ${CPUSupportsAll} "MMX1,SSSE3"
		DetailPrint "This CPU spports MMX+SSSE3"
	${EndIf}
	${If} ${CPUSupportsAll} "MMX1,AVX1"
		DetailPrint "This CPU spports MMX+AVX"
	${EndIf}

	${If} ${CPUIsIntel}
		DetailPrint "This CPU is an Intel"
	${EndIf}
	${If} ${CPUIsAMD}
		DetailPrint "This CPU is an AMD"
	${EndIf}
SectionEnd
```

## License

<font size="-1">

```text
CPUFeatures plug-in for NSIS
Copyright (C) 2013 LoRd_MuldeR <mulder2@gmx.de>
Copyright (C) 2003-2013 x264 project

This program is free software; you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation; either version 2 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program; if not, write to the Free Software
Foundation, Inc., 59 Temple Place, Suite 330, Boston, MA  02111-1307  USA
```

</font>

Please see the [GNU General Public License](http://www.gnu.org/licenses/gpl-2.0.html) for details!

## Download

**Download current version:**\
[CPUFeatures.2013-02-26.zip‎](../../../public/images/a/a5/CPUFeatures.2013-02-26.zip)

### Source Code

**Public Git Repository:**\
<git://github.com/lordmulder/CPUFeaturesLib.git> ([Browse](https://github.com/lordmulder/CPUFeaturesLib))

**Public SVN Repository:**\
<http://code.google.com/p/mulder/source/browse/trunk/Utils/CPUFeatures/>

## Support

Discussion:\
<http://forums.winamp.com/showthread.php?t=355951>

E-Mail:\
`MuldeR2 (at) gmx (dot) de`

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/CPUFeatures_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/CPUFeatures_plug-in)
