# ShellExecAsUser plug-in

## Description

Execute the specified program using ShellExecute in non-admin context.

The ShellExecAsUser plug-in is intended for installers that run with admin rights, but need to execute something as a normal non-elevated process.

This is accomplished by having Explorer launch the application on the installer’s behalf (http://brandonlive.com/2008/04/27/getting-the-shell-to-run-an-application-for-you-part-2-how/).

As such it's a light alternative to UAC plugin. [Forum thread](http://forums.winamp.com/showthread.php?t=335435)

## Usage

Syntax is exactly the same as NSIS built in ExecShell command:

```nsis
ShellExecAsUser::ShellExecAsUser action command [parameters] [SW_SHOWDEFAULT | SW_SHOWNORMAL | SW_SHOWMAXIMIZED | SW_SHOWMINIMIZED | SW_HIDE]
```

Note that action is usually "open", "print", etc, but can be an empty string to use the default action. Parameters and the show type are optional, but must be provided as empty string ("") to get default behavior. $OUTDIR is used for the working directory. When installer process is non-elevated (e.g. executed on Windows XP, or UAC is disabled, etc), defaults to ShellExecute method.

Example:

```nsis
ShellExecAsUser::ShellExecAsUser "open" 'http://www.google.com/' "" ""
```

## Limitations

1.  If Explorer is not running or running as elevated process, plugin will launch elevated process.
2.  The process is launched under the same user Explorer is running. Under some circumstances (e.g. using runas to run installer on behalf of another user) desktop user may be different from before-elevation user.

## Download

Release (Ansi only) [ShellExecAsUser.zip](../../../public/images/c/c7/ShellExecAsUser.zip)\
Unicode Update [ShellExecAsUserUnicodeUpdate.zip](../../../public/images/1/1d/ShellExecAsUserUnicodeUpdate.zip)\
Amd64 Unicode [ShellExecAsUser_amd64-Unicode.7z](../../../public/images/6/68/ShellExecAsUser_amd64-Unicode.7z)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/ShellExecAsUser_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ShellExecAsUser_plug-in)
