# Atom

## Description

An all around NSIS language package for GitHub's new [Atom](http://atom.io/) editor

### Grammar

Syntax highlighting of all commands in NSIS versions 2.46 & 3.0b1 and their included plug-ins

### Completions

Tab-completions for syntax, useful snippets for quick scaffolding

<https://raw.githubusercontent.com/idleberg/atom-language-nsis/master/screenshot.gif>

### Extension Packages

You can further extend [\#nsis](http://atom.io/packages/search?utf8=%E2%9C%93&q=keyword:nsis) support in Atom.

- [3rd party plug-ins](http://atom.io/packages/nsis-plugins)
- [NSIS Language File](http://atom.io/packages/language-nlf)
- [nsL Assembler](http://atom.io/packages/language-nsl)

## Installation

### Atom Package Manager (apm)

Install package from `apm install language-nsis` (or use the GUI)

### Git

Change to the Atom package directory and clone the repository:

`git clone https://github.com/idleberg/atom-language-nsis.git language-nsis`

## Usage

### Completion

With most commands, you can specify available options before completion. For instance, rather than completing `RequestExecutionLevel` and then specifying an option, you can directly choose `RequestExecutionLevel user` from the completion menu.

To complete compile time commands, variables or predefines, \*leave out\* special characters:

- `include` completes to `!include`
- `INSTDIR` completes to `$INSTDIR`
- `NSIS_VERSION` completes to `` ${NSIS_VERSION}` ``

However, you have to type `_` to complete to `${}`.

There are several special cases for your convenience:

- `MB_OK` completes to `MessageBox MB_OK`
- `onInit` completes to a `Function .onInit` block
- `LogicLib` completes to `` !include "LogicLib.nsh"` ``

### Building

There are many ways to compile NSIS scripts in Atom. But before we go into detail, make sure makensis is in your PATH [PATH environmental variable](http://superuser.com/a/284351/195953).

As of v4.0.0 of this package, you can compile scripts without relying on third-party packages. To do so, select “NSIS: Save & Compile” from the command-palette or use the shortcut <span class="kbd">Ctrl</span>+<span class="kbd">Alt</span>+<span class="kbd">M</span> (that's <span class="kbd">Shift</span>+<span class="kbd">Alt</span>+<span class="kbd">M</span> on Windows.)

#### Third-party packages

In addition to that, you can choose from the following build packages to compile NSIS:

- [build](https://atom.io/packages/build) with build provider (e.g. [build-makensis](https://atom.io/packages/build-makensis)), supports [linter](https://atom.io/packages/linter)
- [script](https://atom.io/packages/script)
- [atom-runner](https://atom.io/packages/atom-runner)
- [atom-build](https://github.com/mirhec/atom-build)

## Links

- [GitHub](https://github.com/idleberg/language-nsis)\
- [Atom Packages](https://atom.io/packages/language-nsis)\

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Atom) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Atom)
