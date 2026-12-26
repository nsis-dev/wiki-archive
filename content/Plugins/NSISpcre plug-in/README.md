# NSISpcre plug-in

*Author: Robstocks*

## Links

Download v1.0:\
[NSISpcre.zip](../../../public/images/4/48/NSISpcre.zip)

There is also a version that has been compiled against a newer version of PCRE and supports unicode and x64 builds by Francimar Alves [here](https://github.com/mazinsw/NSISpcre). The downside of these builds is that they haven't been optimized for size - so they are much larger than the original version. You can use UPX to get them down to a reasonable size. This version seems to fix a bug in the original with handling large strings (\>500 chars), which would cause the NSIS process to lock up.

## Description

A plugin providing Perl compatible regular expression functions.

A simple wrapper around the excellent PCRE library which was written by Philip Hazel, University of Cambridge.

For those that require documentation on how to construct regular expressions, please see [www.pcre.org](http://www.pcre.org/)

See the NSISpcre.nsh file for full documentation on the available functions. See the NSISpcreTest.nsi file for some examples.

**Features:**

- Test whether a subject string matches a pattern
- Capture substrings
- Perform complex replacements
- Control matching options
- Integration with LogicLib
- Unicode UTF-8 support (untested)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/NSISpcre_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NSISpcre_plug-in)
