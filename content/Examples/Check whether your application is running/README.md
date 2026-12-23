# Check whether your application is running

_Author: Wizou_

There are many methods to detect whether your application is running or not.

It is much better to implement a method that involve some kind of cooperation from your application so that you are sure that you will detect your application specifically.
However many of these methods also work without specific cooperation from the application.

Choose your method below, and place the adequate code in your installer script.
If you want to check at the very start, use the `.onInit` (installer) or `un.onInit` (uninstaller) [function](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.7). Or you may want to do it later, in a [section](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.6) or a [page callback function](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.5.3).

## Using a DDE server

If the application implements a DDE server, your (un)installer can use the [nsisDDE plug-in](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NsisDDE_plug-in) to contact the DDE server to query its state, bring the application to the foreground or ask the application to exit.

If your application is written in MFC, it is very easy to add a DDE server in it. (don't forget to use GuidGen tool to generate a unique service identifier specific to your application)

Many applications already implement such a DDE server (typically used by Explorer to open/print documents). You can search for "ddeexec" keys under `HKEY_CLASSES_ROOT` to find the name of applications' DDE server.

Examples:

```nsis
nsisDDE::Execute "MyApp-{5A60A807-D40C-4554-935A-E570B818DF75}" "[Quit]"
Pop $0
IntCmp $0 0 notRunning
Sleep 2000 ; give 2 seconds for the application to finish exiting

notRunning:
```

```nsis
nsisDDE::Execute "MyApp-{5A60A807-D40C-4554-935A-E570B818DF75}" "[SetForeground]"
Pop $0
IntCmp $0 0 notRunning
MessageBox MB_OK|MB_ICONEXCLAMATION "MyApp is running (see foreground window). Please close it first" /SD IDOK
Abort

notRunning:
```

## Using a Win32 Synchronization Object

Many applications typically create a named mutex to prevent multiple instance of the application.
Your (un)installer could call the Win32 API "`OpenMutex`" to detect if this named mutex is active.

If you can, make sure you choose a unique name for the application mutex, typically generated with the GuidGen tool. ex: `"MyApp-{5A60A807-D40C-4554-935A-E570B818DF75}"`

If you don't have access to the application source code, you can use tools like ProcessExplorer to find the synchronization objects owned by an application.

Example:

```nsis
System::Call 'kernel32::OpenMutex(i 0x100000, i 0, t "MyAppMutex")p.R0'
IntPtrCmp $R0 0 notRunning
System::Call "kernel32::CloseHandle(p $R0)"
MessageBox MB_OK|MB_ICONEXCLAMATION "MyApp is running. Please close it first" /SD IDOK
Abort

notRunning:
```

An alternative to this approach would be using Named Shared Memory as this allows more flexibility in your main application. In this case the above example would look like this:

Example:

```nsis
System::Call 'kernel32::OpenFileMapping(i 0x000F001F, i 0, t "MyAppFileMapping")p.R0'
IntPtrCmp $R0 0 notRunning
System::Call "kernel32::CloseHandle(p $R0)"
MessageBox MB_OK|MB_ICONEXCLAMATION "MyApp is running. Please close it first" /SD IDOK
Abort

notRunning:
```

Advanced applications may use other Win32 named synchronization objects like an Event or a Pipe to send a signal or a command to the application.

## Using the name of the process

You can detect if your application is running by using the [FindProcDLL plug-in](https://web.archive.org/web/2026/https://nsis.sourceforge.io/FindProcDLL_plug-in) to check if a process having the name of your application executable is running.

Make sure your application executable has an easily identifiable name, or you risk detecting another unrelated application having the same name as yours.

Example:

```nsis
FindProcDLL::FindProc "MyApp.exe"
IntCmp $R0 1 0 notRunning
MessageBox MB_OK|MB_ICONEXCLAMATION "MyApp is running. Please close it first" /SD IDOK
Abort

notRunning:
```

Additionally you may decide (or offer the user the possibility) to kill the running process forcibly, by using the [KillProc plug-in](https://web.archive.org/web/2026/https://nsis.sourceforge.io/KillProc_plug-in). Note: This can be dangerous as the state of the application and edited files might not be saved correctly.

_Note: the [FindProcDLL documentation](https://web.archive.org/web/2026/https://nsis.sourceforge.io/FindProcDLL_plug-in) states that as of NSIS 2.46 this plugin no longer works..._

_Note: there seems to be an alternative working for NSIS 2.46 at [NsProcess_plugin](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NsProcess_plugin)_

## Using the name of the process (with Windows' tasklist command)

_Note: tasklist tool is only present in Windows XP professional or more recent Windows. Ergo, this will not work on Windows XP Home Edition._

An alternative to the `FindProc` plugin above is to check the output of Windows' `tasklist` command to see if it contains the process name. (`FindProc` didn't seem to work for the author of this subsection). This _could_ be done with the `ExecWait` command, but that would flash a command prompt window. Instead, the [ExecCmd_plug-in](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ExecCmd_plug-in) can be used to run the command in a hidden window.

Again, make sure your application executable has an easily identifiable name, or you risk detecting another unrelated application having the same name as yours.

Example:

```nsis
!define FindProc_NOT_FOUND 1
!define FindProc_FOUND 0

!macro FindProc result processName
	ExecCmd::exec \
		'%SystemRoot%\System32\tasklist /NH /FI "IMAGENAME eq ${processName}" | %SystemRoot%\System32\find /I "${processName}"'
	Pop $0 ; The handle for the process
	ExecCmd::wait $0
	Pop ${result} ; The exit code
!macroend

Var /GLOBAL processFound
!insertmacro FindProc $processFound "MyApp.exe"
```

Additionally you may decide (or offer the user the possibility) to kill the running process forcibly, by using the [KillProc plug-in](https://web.archive.org/web/2026/https://nsis.sourceforge.io/KillProc_plug-in). Note: This can be dangerous as the state of the application and edited files might not be saved correctly.

_Note: The `%SystemRoot%\System` prefix is not always necessary, but makes the process robust against users with a modified `%PATH%`._\
_Note: this version might give unexpected results when running the setup from an UNC Path as `cmd.exe` itself doesn't support it. The result might include a complaining message. To ovverrride this limitation, see this link: <http://support.microsoft.com/kb/156276> . DO IT ON YOUR OWN RISK!!!_

## Using a window class or title

If your application creates a (main) window with a specific classname or title, you can use it to detect whether the application is running.

Unless you're sure of the application behaviour, be aware that many applications have dynamically generated window classname (different each time), and localized window title depending on the user language.

You can use the Visual Studio tool [Spy++](http://msdn.microsoft.com/en-us/library/dd460760.aspx) or a freeware tool like [Winlister](http://www.nirsoft.net/utils/winlister.html) or [WinSpy++](http://catch22.net/software/winspy) to find the window class of your application.

Examples:

```nsis
FindWindow $0 "MyAppWindowClass"
StrCmp $0 0 notRunning
MessageBox MB_OK|MB_ICONEXCLAMATION "MyApp is running. Please close it first" /SD IDOK
Abort

notRunning:
```

or

```nsis
FindWindow $0 "" "MyApp Window Title"
StrCmp $0 0 notRunning
MessageBox MB_OK|MB_ICONEXCLAMATION "MyApp is running. Please close it first" /SD IDOK
Abort

notRunning:
```

Once you obtained the window handle with `FindWindow`, you can also use `SendMessage` to send [WM_CLOSE to close the application](http://support.microsoft.com/kb/178893). Note that this may not work gracefully with all applications, for example applications with multiple top-level windows.

As `FindWindow` does not allow wildcards you may try this function to search for partial class name of a window - [http://nsis.sourceforge.net/Enhanced_FindWindow_for_variable_window_class_names](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Enhanced_FindWindow_for_variable_window_class_names)
and this function to match a partial title [http://nsis.sourceforge.net/Enhanced_FindWindow_for_variable_window_title_names](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Enhanced_FindWindow_for_variable_window_title_names)

## Using a registry entry

Your application could, for example, write 1 on startup in a registry entry, and write 0 when the application is closed.
You can then test this registry in your (un)installer.

However this solution is not clean because the registry would not be reset to 0 if your application crashes or is forcibly killed.

Example:

```nsis
ReadRegDWORD $R0 HKLM "SOFTWARE\MyCompany\MyApp" "IsRunning"
IntCmp $R0 0 notRunning
MessageBox MB_OK|MB_ICONEXCLAMATION "MyApp is running. Please close it first" /SD IDOK
Abort

notRunning:
```

## Comparison

|  | Supported OS | Supported NSIS |
| --- | --- | --- |
| DDE | \< Windows Vista | ? |
| Mutex / `FileMapping` | Windows 95 > | ? |
| Process name (using NSIS plugin) | ? | \< 2.46 |
| Process name (using Windows Tasklist) | Windows XP Pro > | Any |
| Window Class Name | ? | Any |
| Windows Registry | ? | ? |

## See also

[Allow only one installer instance](../../Pages/Allow%20only%20one%20installer%20instance/README.md)

---

Source: [Check whether your application is running](https://nsis.sourceforge.io/Check_whether_your_application_is_running) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Check_whether_your_application_is_running))
