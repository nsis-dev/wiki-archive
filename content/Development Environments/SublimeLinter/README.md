# SublimeLinter

## Description

This linter plugin for [SublimeLinter](http://sublimelinter.readthedocs.org/) provides an interface to `makensis`. It will be used with NSIS scripts.

![SublimeLinter.png](../../../public/images/8/85/SublimeLinter.png)

## Installation

SublimeLinter 3 must be installed in order to use this plugin. If SublimeLinter 3 is not installed, please follow the instructions \[here\]\[installation\].

### Linter installation

Before using this plugin, you must ensure that `makensis` is installed on your system. To install `makensis`, do the following:

#### Windows

Download NSIS 2.46 (or later) from [SourceForge](https://sourceforge.net/p/nsis) and run setup

#### Linux

Install `makensis` from your distribution's default package manager, for example:

<code>sudo apt-get install nsis \# Debian

sudo yum install nsis \# Red Hat</code>

#### Mac OS X

Install \`makensis\` through [Homebrew](http://brew.sh/)

`brew install nsis`

- Note:\* This plugin requires `makensis` 2.46 or later.

### Linter configuration

In order for `makensis` to be executed by SublimeLinter, you must [ensure that its path is available](http://superuser.com/a/284351/195953) to SublimeLinter. Before going any further, please read and follow the steps in [“Finding a linter executable”](http://sublimelinter.readthedocs.org/en/latest/troubleshooting.html#finding-a-linter-executable) through “Validating your PATH” in the documentation.

Once you have installed and configured `makensis`, you can proceed to install the SublimeLinter-contrib-makensis plugin if it is not yet installed.

### Plugin installation

Please use [Package Control](https://sublime.wbond.net/installation) to install the linter plugin. This will ensure that the plugin will be updated when new versions are available. If you want to install from source so you can modify the source code, you probably know what you are doing so we won’t cover that here.

To install via Package Control, do the following:

1\. Within Sublime Text, bring up the \[Command Palette\]\[cmd\] and type `install`. Among the commands you should see `Package Control: Install Package`. If that command is not highlighted, use the keyboard or mouse to select it. There will be a pause of a few seconds while Package Control fetches the list of available plugins.

1\. When the plugin list appears, type `makensis`. Among the entries you should see `SublimeLinter-contrib-makensis`. If that entry is not highlighted, use the keyboard or mouse to select it.

## Links

- [SublimeLinter-contrib-makensis on GitHub](https://github.com/idleberg/SublimeLinter-contrib-makensis)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/SublimeLinter) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/SublimeLinter)
