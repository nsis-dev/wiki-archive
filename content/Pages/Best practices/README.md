# Best practices

*Author: Anders*

Installers and the applications they install should aspire to meet the [certification requirements for Windows desktop apps](http://msdn.microsoft.com/en-us/windows/desktop/hh749939.aspx) (The technical requirements for the Windows 7 Client Software Logo Program can be found [here](https://web.archive.org/web/20150119033713/http://www.microsoft.com/DOWNLOADS/details.aspx?FamilyID=27028822-b172-4cec-91a3-26b610a4da79&displaylang=en)).

## Fundamentals

- Must have an opt-out option for any bundled apps.
- Must not take a dependency on Windows compatibility modes, [AppHelp message](https://docs.microsoft.com/en-us/windows/deployment/planning/creating-an-apphelp-message-in-compatibility-administrator), and or any other compatibility fixes.
  - [Application compatibility layers are there for the customer, not for the program](https://web.archive.org/web/20100717010649if_/http://blogs.msdn.com/b/oldnewthing/archive/2010/03/11/9976571.aspx).
- Must have a compatibility [manifest](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#amanifestsupportedos), and use the appropriate GUIDs for the supported versions of Windows.
- Must follow [User Account Control](http://msdn.microsoft.com/en-us/library/windows/desktop/dn742497.aspx) guidelines:
  - Must have a manifest that defines the [execution level](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#arequestexecutionlevel) and tells the operating system what privileges the app requires in order to run .
- Must support a clean, reversible installation and comply with the Install/Uninstall requirements:
  - The installer must create the correct [registry entries](../Add%20uninstall%20information%20to%20Add-Remove%20Programs/README.md) to allow successful detection and uninstalls.
  - [Do not](http://web.archive.org/web/20120903013029/http://msdn.microsoft.com/library/ms954376.aspx) attempt to replace files protected by Windows File Protection.
- Must install to the correct folders by default:
  - Shared components that are private to a single software vendor should be stored in [\$COMMONFILES](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#varconstant) or \$PROGRAMFILES\\\<company name\>\Shared Files.
  - Your app data, which must be shared among users on the computer, should be stored within %ProgramData%.
  - Your app’s data that is exclusive to a specific user and that is not to be shared with other users of the computer, must be stored in \$APPDATA and/or \$LOCALAPPDATA.
  - Your app must write user data at first run and not during the installation in “per-machine” installations.
- The %PATH% environment variable is a shared resource.
  - Use the \[<http://msdn.microsoft.com/en-us/library/windows/desktop/ee872121(v=vs.85>).aspx#appPaths App Paths\] key to prepend information to the %PATH% environment variable on a per-application basis if possible.

## Start Menu/[Start Screen](https://web.archive.org/web/20150217043325/http://windows.microsoft.com/en-us/windows-8/start-screen-tutorial)

- Provide icons for the four supported Start screen \[<http://msdn.microsoft.com/en-us/library/windows/desktop/jj673981(v=vs.85>).aspx scale values\] to ensure that your icons look crisp on all form factors.
- If you install a suite of apps rather than a single app, add one shortcut for each app in the suite. (Be aware that while the Apps view groups tiles and shows the folder name, this name isn't visible when a tile is pinned to the Start screen, so make your tile names sufficiently descriptive.)
  - Create a single-level product folder for suites that contain three or more tiles.
- Don't create a product folder if your suite contains only a single shortcut. Place your shortcut in the top-level \$SMPROGRAMS folder.
- Don't provide multiple shortcuts to the same app (no "safe-mode"/"add-ons disabled" shortcuts).
- [Don't create shortcuts to uninstallers, help files, wizards or web sites](https://docs.microsoft.com/en-us/windows/win32/shell/desktop-app-tiles-on-the-start-screen#decide-the-right-entry-points-to-include-in-the-start-screen). (Windows 8+: Shortcuts that don't map to executables, such as shortcuts that launch web sites or help files, are [filtered out of the Start screen](https://devblogs.microsoft.com/oldnewthing/20190319-00/?p=102342).)
- Don't create shortcuts to features or functionality that can be launched from within the app itself.
- Don't create a tile for a host or runtime for applications, like Silverlight or Java. Provide an entry point to uninstall the framework in Add/Remove Programs and provide any settings entry point in Control Panel.
- [Don't programmatically pin shortcuts](https://web.archive.org/web/20190213053657if_/https://blogs.msdn.microsoft.com/oldnewthing/20141230-00/?p=43273/), the pin list is a place [for users](https://web.archive.org/web/20181213053112if_/https://blogs.msdn.microsoft.com/oldnewthing/20030903-00/?p=42673) to put their favorite icons.
- The Quick Launch bar and Favorites menu [belong to the user](https://web.archive.org/web/20190108141311if_/https://blogs.msdn.microsoft.com/oldnewthing/20061101-03/?p=29153)

## Security

- Do not give all users write access to \$InstDir. Any executable files like .exe and .dll should only be modifiable by trusted users/groups.
- The installer should not be named "setup.exe" because a bug in the Windows compatibility layer allows a 3rd-party to inject DLLs with certain names.

## See also

- \[<http://web.archive.org/web/20131123124852/http://msdn.microsoft.com/en-us/library/hh546985(v=vs.85>).aspx Windows 2000 Application Specification\]:
  - [Chapter 2. Install/Uninstall](http://msdn.microsoft.com/library/ms954376.aspx)
  - [Appendix A. Best Practices](http://msdn.microsoft.com/en-us/library/ms954371)
- \[<http://msdn.microsoft.com/en-us/library/windows/desktop/hh848074(v=vs.85>).aspx Application Compatibility Cookbook\]:
  - [Windows Vista and Windows Server 2008](http://msdn.microsoft.com/library/bb757005.aspx#http://msdn.microsoft.com/library/Aa480152)
  - \[<http://msdn.microsoft.com/library/dd371778(v=VS.85>).aspx Windows 7 and Windows Server 2008 R2\]
  - \[<http://msdn.microsoft.com/en-us/library/dn323741(v=vs.85>).aspx Windows 8 and Windows Server 2012\]
  - \[<http://msdn.microsoft.com/en-us/library/dn323742(v=vs.85>).aspx Windows 8.1 and Windows Server 2012 R2\]
- \[<http://msdn.microsoft.com/en-us/library/windows/desktop/ee872123(v=vs.85>).aspx Guidelines for File Associations and Default Programs\]
  - \[<http://msdn.microsoft.com/en-us/library/windows/desktop/cc144109(v=vs.85>).aspx Registering Programs with Client Types\]
  - \[<http://msdn.microsoft.com/en-us/library/windows/desktop/cc144162(v=vs.85>).aspx Set Program Access and Computer Defaults (SPAD)\]
  - \[<http://msdn.microsoft.com/en-us/library/windows/desktop/cc144156(v=vs.85>).aspx Best Practices for File Associations\]
  - [File Types and File Associations](http://msdn.microsoft.com/en-us/library/windows/desktop/cc144104)
- [Windows App Certification Kit](http://dev.windows.com/en-us/develop/app-certification-kit)
  - [Certification requirements for Windows desktop apps](http://msdn.microsoft.com/library/windows/desktop/hh749939)
  - [Certify your desktop application](http://msdn.microsoft.com/en-us/windows/desktop/jj134964.aspx)
- [Windows Vista Developer Story](http://msdn.microsoft.com/en-us/library/bb757003.aspx)
  - \[<http://msdn.microsoft.com/en-us/library/ee663867(v=vs.85>).aspx Platform Update for Windows Vista\]
- \[<http://msdn.microsoft.com/en-us/library/dd371748(v=vs.85>).aspx Windows 7 Developer Guide\]
- [Windows 8.1 Product Guide](http://web.archive.org/web/20140804033044/http://dev.windows.com/en-us/getstarted/Windows-8-1-product-guide)
- [Windows hardware certification (aka Windows Logo Program for Hardware or WHQL)](http://msdn.microsoft.com/library/windows/hardware/gg463010)
  - \[<http://msdn.microsoft.com/en-us/library/hh848077(v=vs.85>).aspx Windows Hardware Certification Kit\]
- \[<http://msdn.microsoft.com/en-us/library/ee417691(v=vs.85>).aspx Games for Windows Technical Requirements\]
  - [Rich saved games](https://learn.microsoft.com/en-us/previous-versions/windows/desktop/legacy/ee417684(v=vs.85)#http://web.archive.org/web/20070209022548/http://msdn2.microsoft.com:80/en-us/library/bb173456.aspx#section_1_3)
  - [WMC](http://web.archive.org/web/20071017031605/http://msdn2.microsoft.com:80/en-us/library/bb173456.aspx#_1.6) ([SDK](http://github.com/skijump/windows-media-center-sdk))
    - [10-Foot Experience](http://web.archive.org/web/20070225094305/http://msdn2.microsoft.com:80/en-us/library/bb174608.aspx)
  - [GFWL](http://web.archive.org/web/20100816121945/http://msdn.microsoft.com:80/en-us/library/ee417691%28VS.85%29.aspx#_S.1.4)
- [Windows Installer and Logo Requirements](http://docs.microsoft.com/en-us/windows/win32/msi/windows-installer-and-logo-requirements)
  - [Windows Installer Best Practices](http://docs.microsoft.com/en-us/windows/win32/msi/windows-installer-best-practices)

---

Source: [Best practices](https://nsis.sourceforge.io/Best_practices) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Best_practices))
