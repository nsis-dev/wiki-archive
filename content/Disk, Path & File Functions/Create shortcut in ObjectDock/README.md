# Create shortcut in ObjectDock

*Author: Jan*

## Description

Places a shortcut to an application in the ObjectDockâ„¢

## Syntax

```nsis
${DockShortcut} "[target]" "[name]" $var

"[target]"   ; full path to the target executable
"[name]"     ; name for the shortcut

$var         ; return code: ok|error|aborted|exists

---------------------------------------------------------------

${DockShortcutAdv} "[target]" "[name]" "[icon]" "[group]" $var

"[target]"   ; full path to the target executable
"[name]"     ; name for the shortcut
"[icon]"     ; target icon: exe|ico|png
"[group]"    ; id of the tab (ObjectDock Plus only!)

$var         ; return code: ok|error|aborted|exists
```

## Examples

**Add normal shortcut to ObjectDock**

```nsis
!include "DockShortcut.nsh"
  !insertmacro "DockShortcut"

Section
${DockShortcut} "$INSTDIR\nsis.exe" "Nullsoft Install System" $0
SectionEnd
```

**Add shortcut to 2nd tab of ObjektDock Plus, using a different icon**

```nsis
!include "DockShortcut.nsh"
  !insertmacro "DockShortcutAdv"

Section
${DockShortcutAdv} "$INSTDIR\nsis.exe" "Nullsoft Install System" "$INSTDIR\Contrib\Graphics\Icons\classic-install.ico" "2" $0
SectionEnd
```

## Download

[DockShortcut.0.2.zip](../../../public/images/8/8e/DockShortcut.0.2.zip)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Create_shortcut_in_ObjectDock) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Create_shortcut_in_ObjectDock)
