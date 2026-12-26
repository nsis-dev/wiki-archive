# CodeMirror

## Description

As of [version 5.8](http://github.com/codemirror/CodeMirror/releases/tag/5.8.0), the JavaScript text-editor [CodeMirror](http://codemirror.net/) supports NSIS 2.46 and 3.0b2. See it in action on the [demo page!](http://codemirror.net/mode/nsis/index.html)

CodeMirror modes can also be used with editors [Adobe Brackets](../Adobe%20Brackets/README.md) or [Light Table](http://lighttable.com/).

## Installation

1\. Download the [latest release](http://codemirror.net/codemirror.zip) (or clone the [repository](http://github.com/codemirror/CodeMirror))

2\. Embed the scripts and styles in your website

## Basic Usage

The easiest way to use CodeMirror is to simply load the script and style sheet found under `lib/` in the distribution, plus a mode script from one of the `mode/` directories. (See [the compression helper](http://codemirror.net/doc/compress.html) for an easy way to combine scripts.)

For example:

```text
<script src="lib/codemirror.js"></script>
<link rel="stylesheet" href="lib/codemirror.css">
<script src="mode/nsis/nsis.js"></script>
```

Alternatively, you can load CodeMirror from a Content Delivery Network such as [cdnjs](http://cdnjs.com/libraries/codemirror):

```text
<script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.8.0/codemirror.min.js"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.8.0/codemirror.min.js">
<script src="https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.8.0/nsis/nsis.js"></script>
```

Refer to the [CodeMirror Manual](http://codemirror.net/doc/manual.html) for further usage examples.

## License

Released under [The MIT License](http://opensource.org/licenses/MIT).

## Links

- [CodeMirror](http://codemirror.net/) website
- [CodeMirror](http://github.com/codemirror/CodeMirror) on GitHub
- [NSIS mode](http://github.com/idleberg/codemirror-nsis) on GitHub

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/CodeMirror) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/CodeMirror)
