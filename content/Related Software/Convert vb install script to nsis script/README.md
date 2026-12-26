# Convert vb install script to nsis script

*Author: cube*

## Links

[Vbconvert.zip](../../../public/images/6/61/Vbconvert.zip)

## Description

VB setup converter v.0.5, by Cube (cube ( a t ) lp.net.pl)

A simple utility to convert vb setup packages (setup.lst) to nsi scripts. I didn't have too much time for testing, so it may be buggy, although works fine for me. If you made a patch, need some features or found a bug, contact me.

## What it does

- installs vb dlls
- creates install and uninstall sections (with shared dll management)
- creates shortcuts

(see readme.txt for a long todo list)

## How to use it

- unpack program into new directory
- copy files \*.nsh files to macros directory in nsis (or modify header file: header.nsi - to point to them correctly)
- unpack vb cab into into it
- copy setup.lst there

<!-- -->

- run : vbconvert.exe outfilename

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Convert_vb_install_script_to_nsis_script) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Convert_vb_install_script_to_nsis_script)
