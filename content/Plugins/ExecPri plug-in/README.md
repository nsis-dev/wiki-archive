# ExecPri plug-in

*Author: KiCHiK*

## Links

[ExecPri.zip](../../../public/images/4/4c/ExecPri.zip)

## Description

A plug-in that lets you execute process and choose their priority class.

To "install" the plug-in, extract ExecPri into your plugins directory in your NSIS directory.

This plug-in should work with version prior to NSIS 2 too (using CallInstDLL).

The working directory is $OUTDIR.

## Usage

```nsis
ExecPri::ExecWait "myprog.exe" "priority_class"
```

priority_class can be one of the following:

- normal
- above normal
- below normal
- high
- realtime
- idle

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/ExecPri_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ExecPri_plug-in)
