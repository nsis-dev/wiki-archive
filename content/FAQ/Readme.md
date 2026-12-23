# NSIS Wiki FAQ

This is where the most common NSIS questions are answered.

## General

### Can I submit / correct translations?

Anyone can add missing or improve existing translation.

#### Instruction

Language files live at:

```text
Contrib/Language files/*.nsh
Contrib/Language files/*.nlf
```

If you want to submit new translations or correct existing files:

- Firstly try to contact to the translator (there is usually an e-mail address in the language file).
- Prepare patch or submit full language file to [official NSIS bug tracker](http://sourceforge.net/tracker/?group_id=22049).
- Or submit full language file to [official NSIS translations forum](http://forums.winamp.com/forumdisplay.php?s=&forumid=159).
- If you have no respond for a week - [contact](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Contact) with NSIS deleopers.

Please use these resources while work on translation:

- [Microsoft computer dictionary with thesaurus](http://www.microsoft.com/Language/en-US/Default.aspx) (authoritative source, say no to crappy translate.google.com!) from English to every Windows supported translation.
- [Microsoft Style Guides](http://www.microsoft.com/Language/en-US/StyleGuides.aspx) for every Windows supported translation.

When creating a new translation, use `C:\Program Files\NSIS\Bin\MakeLangID.exe` to get the correct code page and language id. If your language is not listed, it might be available in MSDN.

#### Reference

- [Official NSIS translations forum](http://forums.winamp.com/forumdisplay.php?s=&forumid=159).
- [Official NSIS bug tracker](http://sourceforge.net/tracker/?group_id=22049).

### How can I install a plugin?

#### Plugin general information

A [plugin](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Category:plugins) is a way of extending application's functionality by adding new functions. NSIS plugins consist of one mandatory file (with the extension ".dll"), usually a header file (with the extension ".nsh") and some informational files ("readme.txt", "license.txt", help files with ".chm" extension). Files with ".dll" extension are the main part of the plugin in form of a [Dynamic Link Library](https://en.wikipedia.org/wiki/Dynamic_Link_Library) (DLL) and ".nsh" files (header files) often contain defines or helper macros that are used when calling the plugin.

> NSIS searches for plug-ins in the Plugins folder under your NSIS directory and lists all of their available functions. You can use [`!addplugindir`](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/!addplugindir) to tell NSIS to search in other directories too.

-- NSIS manual, [chapter 2 "Tutorial: The Basics"](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter2.html#tutplugin).

#### NSIS plugin installation

After downloading and unpacking a plugin one needs to accept the license agreement (residing in the "license.txt" file if applicable). Then the ".dll" files must be put into the "NSIS\Plugins\[\platform\]" subfolder and the ".nsh" file into the "NSIS\Include" subfolder.

NSIS v2 only supports ANSI plug-ins and they are stored in "NSIS\Plugins". NSIS v3 supports multiple targets and **plugins are stored in subfolders under "NSIS\Plugins\\"**.

##### Dialogs plugin installation example

["Dialogs" plugin](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Dialogs_plug-in) is distributed in a form of ZIP-archive named "Dialogs.zip". The archive contains 4 mandatory files: "dialogs.dll", "defines.nsh", "ZipDLL.dll" and "zipdll.nsh". The last two forms [ZipDLL plug-in](https://web.archive.org/web/2026/https://nsis.sourceforge.io/ZipDLL_plug-in) which is used by the "Dialogs" plugin. All ".dll" files must be extracted into the "C:\Program Files\NSIS\Plugins" folder (NSIS v2) and ".nsh" files must be extracted into "C:\Program Files\NSIS\Include" folder, supposing that the NSIS installation path is the default ("C:\Program Files\NSIS").

#### Multiple NSIS installations

If you have several versions of NSIS installed at the same time it can be useful to put all 3rd-party plugins in a common location. When MakeNSIS is started it parses `${NSISDIR}\nsisconf.nsh` and `%AppData%\nsisconf.nsh`. These files provide a helpful place to put instructions shared by all your scripts.

```nsis
; %AppData%\nsisconf.nsh example
!ifdef NSIS_WIN32_MAKENSIS
	!define NSISCONF_3 ";" ; NSIS 2 tries to parse some preprocessor instructions inside "!if 0" blocks!
	!addincludedir "$%AppData%\NSIS\Include"

	!if ${NSIS_PACKEDVERSION} > 0x02ffffff ; NSIS 3+:
		!define /redef NSISCONF_3 ""
		${NSISCONF_3} !addplugindir /x86-ansi "$%AppData%\NSIS\Plugins-i386-ansi"
		${NSISCONF_3} !addplugindir /x86-unicode "$%AppData%\NSIS\Plugins-i386-unicode"
	!else ; NSIS 2:
		!addplugindir "$%AppData%\NSIS\Plugins-i386-ansi"
	!endif ; ~ NSIS_PACKEDVERSION

	!undef NSISCONF_3
!endif ; ~ NSIS_WIN32_MAKENSIS
```

### Something is missing in the FAQ

This FAQ is part of the Wiki. Anyone can edit the Wiki. Read the [help page](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Help:Contents) for more information about editing the Wiki.

To add an item to the FAQ, create a new page with the question as the title, and put it in the appropriate category. Each section in the [FAQ](Readme.md) is a category. For example, put at the end of the newly created page.

## Compiler FAQ

Below are common general problems about the NSIS compiler.

### How can I let the compiled script depend on something dynamic?

Compile your script with /DNAME=value or /X"nsis command" passed on to makensis.exe as command line arguments. The /D switch of the compiler will define NAME as value in the script. The /X switch will add "nsis command" to the top of the script.

Example:

In the compiling script:

```nsis
ExecWait "makensis.exe /DVERSION=1.2 myscript.nsi"
```

In the compiled dynamic script:

```nsis
OutFile myprog${VERSION}.exe
```

Note - These flags \*must\* be specified on a makensis command line before you specify the script name. If you have "makensis.exe myscript.nsi /DVERSION=1.2 " then VERSION will not be set.

### I get an error when compiling large installers

NSIS can theoretically compile installers as large as 2GB. This is first limited by the amount of free disk space on the drive containing the system temporary directory. To get the best results, this drive must be formatted as NTFS and must have enough free space to hold the temporary file, which can get up to 2GB depending on the packed files. This means you can't compile very large installers on Windows 9x because it doesn't support NTFS. The limit is about 700MB on a FAT partition.

More RAM and virtual memory will only help speed up the process but won't increase the limit.

When distributing very large data, it's usually better not to store everything in the executable file, but store the data separately and use CopyFiles or extraction plug-ins to install.

### Why does it complain about my icons?

One icon file can contain mutiple picture formats. The icons of your installer and uninstaller should include exactly the same picture formats, for example 16x16 16 colors, 32x32 256 colors etc.

## Development FAQ

These below are development related common questions regarding bugs, feature requests, patches, and the overall planned development for future versions.

### Building NSIS from SVN

This page should cover all issues around building the NSIS distribution directly from its CVS source tree.

#### What is SVN?

Apache Subversion which is often abbreviated as SVN, is a software versioning and revision control system distributed under an open source license.

#### How to get the source files

*see [Development Files](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Development_Files)*

#### How to setup the build environment

##### Windows

###### Downloads

For compiling makensis and most plugins, you need to download the **Microsoft Platform SDK** and the **Microsoft Visual C++ Express Edition**. Of course, if you already own Visual Studio, you don't need to download the Express Edition.

For compiling the NSIS Menu, you need the **wxWidgets Source** package (2.8 and above).

For compiling the NSIS Documentation, you need the **HTML Help workshop** (already included in Windows XP, 2003 and Vista).

For running the SCons build system you need SCons (0.96.95 and above) installed, which requires Python (1.6 and above).

- [Platform SDK 2003 R2](http://www.microsoft.com/downloads/details.aspx?FamilyId=484269E2-3B89-47E3-8EB7-1F2BE6D7123A)
- [Visual Studio 2005 Express](http://msdn.microsoft.com/vstudio/express/downloads/default.aspx)
- [HTML Help Workshop 1.4](http://www.microsoft.com/downloads/details.aspx?FamilyID=00535334-c8a6-452f-9aa0-d597d16580cc)
- [wxWidgets 2.8.4 Windows Installer](http://prdownloads.sourceforge.net/wxwindows/wxMSW-2.8.4-Setup.exe)
- [SCons 0.97 Windows Installer](http://prdownloads.sourceforge.net/scons/scons-0.97.win32.exe)
- [Python 2.5.1 Windows Installer](http://www.python.org/ftp/python/2.5.1/python-2.5.1.msi)

### I have found a bug!

For information about bug reporting, see the [Bug Reports wiki page](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Bug_Reports).

### I think NSIS is missing a command...

There are a lot of commands that could have been added into NSIS, but most of them will just make NSIS huge, and no one wants that. You will be surprised what you can do with the NSIS scripting language. [Search the forum](http://forums.winamp.com/search.php), and the Wiki, there is a pretty good chance someone has already made what you are looking for.

NSIS can also fire up DLLs to do the job for it. Search the Wiki for such, or try writing your own (have a look at ExDLL in the contrib directory).

If you think the command that is missing should be in NSIS, and it can't possibly be done with NSIS scripting, or it takes 3000 lines of script, post a message in the forum or request a feature.

### Where can I find out what's cooking for the next version?

Have a look at the [change log](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Change_Log).

You can download the latest development version from here or from SVN as explained [here](http://sourceforge.net/svn/?group_id=22049).

## General FAQ

These below are general common questions like about NSIS download, use, compilation of the source and etc..

### A feature isn't doing what I expect

You'll find information about features of NSIS that don't always do what you expect, issues with NSIS that aren't bugs but might be confusing to new users, etc. in the [NSIS Help](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Category:Help) category, right here in the wiki.

### Can I decompile an existing installer?

#### About

Currently NSIS installers cannot be fully decompiled. The installer itself doesn't provide any method to extract files or the script without installation. It is the developer's choice whether the source code and/or the files for the installer are available to the public or not.

#### Extraction Tools

There are, however, external tools that allow this:

- Since version 4.42 \[May 2006\] [7-zip](http://www.7-zip.org) supports decompressing NSIS installers.\
  Since version 9.34 \[Jun 2014\] 7-zip was also able to extract the compiled scriptcode, but this functionality [was removed in 15.06](https://sourceforge.net/p/sevenzip/discussion/45797/thread/5d10a376/).
- The decompression plug-in **InstallExplorer** [InstExpl.wcx](http://www.totalcmd.net/plugring/installexplorer.html) is also available for **TotalCommander**. Beside the files it'll create the file **'script.bin'** compiled scriptcode.For use without the TotalCommander the [Universal Extractor](http://legroom.net/software/uniextract) is a good option.\

Well since \[Feb 2014\] InstExpl suffers from problems naming file names and dirs correctly that were created with NSIS 3. *That's because the implementation [GetNSISString()](http://sourceforge.net/p/sevenzip/bugs/1398) was slightly changed so names like \$INSTDIR, \$PROGRAMFILE ... inside strings are not expanded correctly.*

#### Decompilers

- [7-zip](http://www.7-zip.org) Since version 9.34 \[Jun 2014\] [till 15.06. \[Jun 2015](https://sourceforge.net/p/sevenzip/discussion/45797/thread/5d10a376/#6e1d/3fa3/6840/fe9c)\] it'll extract \*beside the files of the setup\* the compiled script code to a file named **\[NSIS\].nsi**
- **[NullsoftDecompiler](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NullsoftDecompiler)** or NSIDis\
  NSIDis is a open source Python script that'll help you to nearly fully recover your NSIS-installation scripts. Its state is currently alpha - and so not very user friendly and stable.
- [NSIS Reversing Suite](https://github.com/isra17/nrs) NRS is a set of Python librairies used to unpack and analysis NSIS installer's data. It also has an IDA plugin used to disassembly the NSIS Script of an installer.
- [NsisDecompiler](https://github.com/Noice2k/NsisDecompiler)
- [7z-build-nsis](https://github.com/myfreeer/7z-build-nsis)
- [NanaZip](https://github.com/M2Team/NanaZip)

#### Protection against Decompilers

As a general note to software developers, you should use a plugin like [DCryptDll](https://web.archive.org/web/2026/https://nsis.sourceforge.io/DcryptDll_:_Adding_Encryption_to_NSIS) if you need to protect certain files in your installer.

.. or if ya in the mood for compiling the NSIS have a look into *nsis-3.xx-src\Source\exehead\fileform.h*. Mixing up the order of the enum with all the EW\_\* a little bit as recommend in the Comment. It will mess up decompilers output that expect these tokes to be in the standard order.

Or shift or enlarge the .reloc section in the PE-header by 0x400. \<-I saw that trick @ some old 'conduit'-adwareinstaller. Inserting so fill bytes between the EOF-exe at the start of the script might also do the trick to stop 7-zip and maybe some Antiviruses.

#### Technical Details

NSIS instruction encoding was never designed to be stable across versions and any information listed here should be taken with a grain of salt.

###### Detection

- 1.00 Signature EF BE AD DE 6E 73 69 73 69 6E 73 74 61 6C 6C 00
- 1.1e Signature ED BE AD DE 4E 75 6C 6C 53 6F 66 74 49 6E 73 74
- 1.30 Signature EF BE AD DE 4E 75 6C 6C 53 6F 66 74 49 6E 73 74
- 1.60b2 Signature EF BE AD DE 4E 75 6C 6C 73 6F 66 74 49 6E 73 74 (last signature change)
- 1.70b Imports SearchPathA
- 1.90a Imports GetTempFileNameA
- 2.0a0 Imports ImageList_Destroy
- 2.0b0 \[r884\] String `RichEd20`
- 2.0rc1 \[r3306\] \_LANG_INVALIDCRC string changed
- 2.01 \[r3560\] Only imports CreateFontIndirectA, not CreateFontA
- 2.26 \[r5036\] Imports MessageBoxIndirectA instead of MessageBoxA
- 2.29 \[r5195\] String `SHGetFolderPathA`
- 2.35 \[r5459\] \_LANG_INVALIDCRC string changed
- 2.45 PE.OptionalHeader.MajorImageVersion == [6](https://sourceforge.net/p/nsis/bugs/909/)
- 2.47 \[r6659\] & v3.0b1 \[r6506\] String: `InitiateShutdownA`/`W`

<!-- -->

- A Unicode stub imports `CreateFileW` and other wide API functions. Theses stubs support EW_FPUTWS and EW_FGETWS.

<!-- -->

- 2.47 \[r6658\] & 3.0b3 \[r6657\] SetFileSecurityA/W
- 2.51 \[r6719\] & 3.0b3 \[r6706\] String: `CLBCATQ`
- 3.0rc1 \[r6721\] StringTable: `$TEMP\$1u_.exe` changed to `$TEMP\Un_$1.exe`.

<!-- -->

- 3.02 \[r6839\] ShellExecuteA/W has been replaced by ShellExecuteExA/W.
- 3.05 \[r7084\] No longer links to LoadBitmapA/W
- 3.06 \[r7154\] Links to IIDFromString (or SHCLSIDFromString) (possibly by ordinal) and String: `SHGetKnownFolderPath`
- 3.08 \[r7309\] Links to GetVersionExA/W and not GetVersion.
- 3.09 No longer links to SHGetSpecialFolderLocation. StringTable: `$TEMP\Un_$1.exe` changed to `$TEMP\Un.exe`.

###### EW_ASSIGNVAR

- 3.01 \[r6810\] Empty maxlen string is treated as parameter not present.

###### EW_CREATEDIR

- 2.51 \[r6701\] & 3.0b3 \[r6657\] parm2 = CreateRestrictedDirectory

###### EW_CREATESHORTCUT

- 3.0b0 \[r6452\] 0x8000 in parm4 will disable SetWorkingDirectory
- 3.0b3 \[r6638\] parm4 packing changed to support larger icon index.

###### EW_DELREG

- 3.02 \[r6871\] ent.offsets\[4\] can also contain (shifted) KEY_WOW64_xxKEY bits.
- 3.06 \[r7166\] parm4: 0x04 = ONLYIFNOVALUES

###### EW_FPUTWS

- 3.0b3 \[r6626\] parm3 = TryWriteBOM

###### EW_GETDLLVERSION

- 3.08 \[r7310\] parm3 is 2 for /ProductVersion

###### EW_GETOSINFO

- 3.06 \[r7154\] parm0: 0 == TOK_GETKNOWNFOLDERPATH (v1=output, param2=KF string).
- 3.08 \[r7309\] parm3: 0 == TOK_GETKNOWNFOLDERPATH, 1 == TOK_READMEMORY.

###### EW_INTCMP

- 3.03 \[r6929\] parm5 is no longer a BOOL, it is a flags DWORD: bit 0x01 is set for unsigned operations and bit 0x8000 is set for 64-bit operations.

###### EW_INTFMT

- 3.03 \[r6931\] parm3 is != 0 for 64-bit operations

###### EW_INTOP

- 2.0b4 \[r2387\] (parm3 \>= 7) operators changed because the old 7 (\~ bneg) is implemented using ^
- 3.03 \[r6926\] Added \>\>\> (SHR) operator (parm3 == 13)

###### EW_LOADANDSETIMAGE

- 3.05 Renamed EW_SETBRANDINGIMAGE. parm2 now contains flags describing parm0 and parm1 and LR\_\*.
- 3.06 \[7179\] parm0 is now the output var index, the other parameters shifted one place.

###### EW_SETFLAG

- 3.02 \[r6841\] alter_reg_view can be KEY_WOW64_32KEY in 64-bit stubs and KEY_WOW64_64KEY in 32-bit stubs.
- 3.09 \[r7341\] parm2 can also be \< 0

###### EW_SHELLEXEC

- 3.02 \[r6839\] Parameter count changed. parm4 is SHELLEXECUTEINFO.fMask and SEE_MASK_NOCLOSEPROCESS is set for ExecShellWait.

###### EW_WRITEREG

- 3.02 \[r6829\] ent.offsets\[5\] is REG_MULTI_SZ for WriteRegMultiStr.

### How can I add NSIS to a Windows build environment?

If you develop Windows software with the [DDK](http://www.microsoft.com/whdc/devtools/default.mspx) or [PSDK](http://www.microsoft.com/msdownload/platformsdk/sdkupdate/) it might be a nice idea to generate the NSIS executable(s) directly after you have compiled your software. I'll show you a quick and dirty way. I presume that you have already setup your build environment.

#### Steps

- Create a new directory on top of your development tree. I call it *installer*
- Put your NSIS script(s) in this directory and make sure that the paths are setup correctly.
- Copy *makefile* from your %DDK% or %PSDK% directory
- Create a new source file. Let's say *dummy.c*. This file is required because the build environment expect at least one source (\*.c or \*.cpp) file:

```c
int __cdecl main( void )
{
    return 0;
}
```

- Create a new *source* file. For example with this content:

```nsis
TARGETNAME =dummy
TARGETPATH =.
TARGETTYPE =PROGRAM

NTTARGETFILE1 =create-packages.h

UMTYPE =console
SOURCES =dummy.c
```

If you need more information about the *source* file go to [MSDN](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/DevTest_g/hh/DevTest_g/Build_Ref_5c831de2-91fa-4371-b3ae-2c9b331b6cf1.xml.asp). The important line in this file is: "NTTARGETFILE1=create-packages.h". The build environment will try to create *create-packages.h* before the compiler starts.

- How the build environment can create *create-packages.h* is explained in *makefile.inc*. So create a new *makefile.inc*:

```nsis
create-packages.h:
C :\Program Files\NSIS\makensis.exe /V1 <your_software>.nsi
```

The build environment does not check if the *create-packages.h* exists after the command has been finished. :)

- Go to the parent directory of *installer* and add *installer* as last entry of the *dirs* file:

```nsis
DIRS = dir1 dir2 dir3 installer
```

- That's all... :)

#### What happens?

- After the build environment has compiled the file(s) in dir1, dir2 and dir3 it change to the *installer* directory.
- The build environment reads *source* and sees that it has to create *create-packages.h* before it can compile. It executes the command "C:\Program Files\NSIS\makensis.exe /V1 \<your_software\>.nsi"
- Then it compiles *dummy.c*. Anyway, our NSIS installer package has been created and that is what we want. :)
- The only disadvantage of this quick and dirty way is, that we have generated a useless executable. But I don't care... ;)

### How can I help NSIS?

There are numerous ways in which you can help NSIS develop.

First and foremost, the best way to help NSIS is by developing it. You can [submit patches](http://sourceforge.net/tracker/?atid=373087&group_id=22049&func=browse), create plug-ins, write functions and/or write third party applications that use or help using NSIS. You can use this Wiki to publicize your work.

Another great help would be writing documentation and/or improving the [existing documentation](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Support). The more quality documentation there is, the easier it would be for new users to start using NSIS and for current users to get the best out of NSIS.

Using NSIS is also helpful, we wouldn't exist without our users. Being an insightful user that [reports bugs](http://sourceforge.net/tracker/?atid=373085&group_id=22049&func=browse), takes part of [the community](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Community) and spreads the word helps NSIS even more.

Last but not least, donations, in any form (beer/food/money), are always thankfully accepted. Please [contact us](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Contact) for delivery information or use [PayPal](http://sourceforge.net/donate/index.php?group_id=22049) directly.

### Is there any program that would help me to script?

[HM NIS Edit](https://web.archive.org/web/2026/https://nsis.sourceforge.io/HM_NIS_Edit) is an editor with a script creation wizard and dialog designer.

For more editors, have a look at the [NSIS related software category](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Category:Related_Software).

### What is the latest version of NSIS?

The latest version of NSIS is 3.11. You can download it in the [download page](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Download).

The latest NSIS 1 version is 1.98. NSIS 1 development has been discontinued.

### What size does NSIS add to the compressed data?

NSIS is the smallest win32 installer system available. With the default options, it has an overhead of only 34 KB over the compressed data.

If you have added graphics to the interface, have very long scripts or if you are using plug-ins, your installer will be a little larger, but all graphics and plug-ins will also be compressed.

The graphics and scripts code of a standard Modern UI installer/uninstaller will add about 25 KB (but you can reduce this to about 5 KB if you don't use icons with lots of high-color image formats).

### Where can I download NSIS?

See the [download page](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Download) in the website.

### Where can I find some example scripts?

The [Simple tutorials](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Simple_tutorials) has basic examples. More examples can be found in the <i>NSIS program folder</i> under the <i>Examples</i> folder, this wiki [Examples](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Category:Code_Examples) and the \[//nsis.sourceforge.io/Docs/ Documentation\].

### Which command line parameters can be used to configure installers?

These options are also documented in the NSIS documentation [here](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter3.html#3.2.1).

- `/S`\
  Silent installation
  - **Related to:** [`IfSilent`](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/IfSilent), [`SilentInstall`](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.8.1.36), [`SilentUnInstall`](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.8.1.37), [`SetSilent`](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.14.16), [Silent Installers/Uninstallers](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.12)
- `/NCRC`\
  Skip CRC check of the installer, ignored if `CRCCheck force` was set in the installer
  - **Related to:** `CRCCheck`
- `/D=C:\Bla` or `/D=C:\Path with spaces`\
  Set installation folder (`$INSTDIR`)
  - *Must* be the last parameter on the command line and *must not* contain quotes even if the path contains blank spaces.
  - **Related to:** [`$INSTDIR`](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/$INSTDIR)

Note that command line options can be ignored or overridden by the author of an installer.

#### Case-sensitivity

The above command line options are all case-sensitive, so `/S` will work, but `/s` won't. If you need them to work in a case-insensitive matter you have to provide some glue code in `.onInit` such as this one for "silent" functionality:

```nsis
${GetParameters} $R0
${GetOptionsS} $R0 "/s" $0
IfErrors +2 0
SetSilent silent
ClearErrors
```

#### Also see

See function `_tWinMain` in [`Source\exehead\Main.c`](http://nsis.svn.sourceforge.net/viewvc/nsis/NSIS/trunk/Source/exehead/Main.c?view=markup).

### Why do I get NSIS Error?

If you are reaching this page from an error message, you are having a problem installing a program. The downloaded file is either incomplete or modified from the original file. While this page will outline basic solutions:

<span style="font-size:120%;">**Please contact the publisher or developer of the program you are installing for complete support.**</span>

#### What does this message mean?

The installer has failed a self-check. This means that for some actions, the installer file has been altered from its original form. If the install were to continue, the software install would not be complete and will be broken. To prevent further problems, the installer refused to continue.

#### How do I fix the problem?

There are a number of ways the developer can modify the script to avoid this issue, but we'll cover steps to fix the problem on your end. If all these steps don't work, please contact the developers or publishers of the software you are attempting to install or your normal computer support channels.

##### If the software was obtained from the Internet

1.  [Clear your browser's cache.](https://en.wikipedia.org/wiki/Bypass_your_cache)
2.  Disable any [download accelerators or managers](https://en.wikipedia.org/wiki/Download_manager) and download the installer again.
3.  Rename the installer so it is a simple one-word name with no special characters (without removing the .exe suffix)
    - Example: install.exe
4.  Download the installer from another source approved by the software developer or publisher.
    - It might be corrupted on the server, or the connection to the server is unreliable from your location.
5.  Update your anti-virus software (if installed) and download the installer again.
6.  Disable your anti-virus software and download the installer again.
7.  Download the installer using another computer and copy it to the original computer.
8.  If you have the nVidia firewall installed, [uninstall the program](http://forums.winamp.com/showthread.php?postid=1895971#post1895971) and download the installer again.
9.  Scan for, and remove [malware](https://en.wikipedia.org/wiki/Malware) and [viruses](https://en.wikipedia.org/wiki/Computer_virus) on your system.
10. Scan the hard drive using [scandisk](https://en.wikipedia.org/wiki/Scandisk), [chkdsk](https://en.wikipedia.org/wiki/CHKDSK), or any other hard drive repair tool.
11. For people of <b>ROMANIA</b> who use <b>FireFox in Romanian language</b> try this tutorial: <http://www.tutorialepc.ro/nsis-error-error-launching-installer-remediere-problema-2.html>
12. Wait for Windows Update to finish updating drivers.

##### If the software was obtained from a CD, DVD, or other physical media:

If you are receiving this problem from an installer located on a disc or other media besides the Internet, then the problem may be due to a hardware failure or more likely the physical media being damaged. Try reading files from other parts of the media. If you are receiving read errors with other files on the disc, then the problem is likely due to damaged media. You will need to contact the source of the physical media for a replacement.

##### Final options

As a last resort, the installer can be executed even though it's corrupted. To bypass the corruption test, pass */NCRC* on the command line. To do so, go to *Start-\>Run*, type *cmd* and hit *Enter*. A black console window should open. Drag the installer into the window, hit *Space* and type */NCRC*. Hit *Enter* again and the installer should start. This is **not recommended**!

**When all else fails, you will need to contact either the developers of the software you're attempting to download or your personal computer support channels**.

#### Why can't NSIS help me?

NSIS developed the "envelope" that contains the software you are attempting to install, not the software itself. NSIS is an open-source community that develops the software which *installs* software. This allows any software developer, including you, to use NSIS to ease the process of installing software. The problems you are having involve an outside party modifying the installer and is beyond NSIS' control.

Again, we stress that you **contact the developer or publisher of the software you are attempting to install**. NSIS did not create the software you are attempting to install and therefor NSIS can not help you beyond the steps outlined on this page.

#### NSIS Error Messages

For public record, here are what the NSIS error messages look like:

```text
Installer integrity check has failed. Common causes include
incomplete download and damaged media. Contact the
installer's author to obtain a new copy.

More information at:
http://nsis.sf.net/NSIS_Error
```

In NSIS versions prior to 2.35 (independent of installed software), the error states:

```text
The installer you are trying to use is corrupted or incomplete.
This could be the result of a damaged disk, a failed download or a virus.

You may want to contact the author of this installer to obtain a new copy.

It may be possible to skip this check using the /NCRC command line switch
(NOT RECOMMENDED).
```

### Why isn't that example working?

If you are using examples from the forum or the website, make sure you are using the right NSIS version. Most new examples are written for the latest development version.

## Modern User Interface FAQ

This is where most of the common problems encountered with the Modern User Interface (Modern UI or MUI) like compatibility with NSIS commands and between older versions, and problems when using Modern UI in your installers are answered.

### How can I create an installer with a Modern UI?

See the [Modern UI Readme](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Docs/Modern%20UI/Readme.html) in the **Docs\Modern UI** folder.

Modern UI examples can be found in the **Examples\Modern UI** folder.

### Why am I getting errors after downloading the latest version?

You get errors because you are using outdated code. Please check the Modern UI Readme and examples and update your script.

### Why does the language selection dialog hide some languages?

Since NSIS 2.26, the language selection dialog of Modern UI hides languages unsupported by the user's selected codepage by default. This prevents the user from selecting unsupported languages and getting garbage for text. The user can select another codepage in the Regional and Language Options control panel under the Advanced tab in the Language for non-Unicode programs box.

To revert to the old behavior and display all languages, no matter what the user will see when they're selected, use MUI_LANGDLL_ALLLANGUAGES.

```nsis
!define MUI_LANGDLL_ALLLANGUAGES

!insertmacro MUI_LANGUAGE "English"
!insertmacro MUI_LANGUAGE "German"
!insertmacro MUI_LANGUAGE "Japanese"
# etc...
```

### Why doesn't command X work in combination with the Modern UI?

The Modern UI has different interface settings, language files etc. You won't get the result you were expecting when using commands like Icon, CheckBitmap, InstallColors etc. Please see the Modern UI Readme for details about Modern UI settings.

## Plug-ins FAQ

Here is the place where common general problems about plug-ins are answered.

### Building plug-ins without Microsoft Visual C Run-Time (MSVCRT) dependency

This applies to Visual Studio 2008/2010.

1.  Linker -\> Input -\> Ignore All Default Libraries\
    Set to *Yes*. Removes linkage to CRT (but does not remove dependency; see 2).
2.  Linker -\> Manifest File -\> Generate Manifest\
    Set to *Disabled* otherwise your DLL will have a run time error if the required Microsoft Visual C Run Time library isn't installed (even though you're not using it).
3.  Linker -\> Advanced -\> Entry Point\
    Enter "DllMain".
4.  C/C++ -\> Code Generation -\> Buffer Security Check\
    Set to *No* if you get "unresolved external symbol \_\_security_cookie" link errors.
5.  C/C++ -\> Optimization -\> Optimization\
    Set to *Disabled* if you get "unresolved external symbol \_memset" link errors.

If you get other errors then you are using CRT functions and you need to find or write replacements. Some Windows API replacements for CRT are GlobalAlloc, GlobalFree, wsprintf, lstrcpy, lstrcpyn, lstrlen and lstrcat. NSIS also provides string to integer APIs myatoi and myatou.

------------------------------------------------------------------------

I use only one step from this list and it helps. This one:

*Linker -\> Manifest File -\> Generate Manifest : to Disabled* (or to *No* in VS 2008)

This helped me a lot. Also I changed:

*C/C++ -\> Code Generation -\> Runtime Library to Multi-threaded (/MT)* (or *Multi-threaded Debug (/MTd)* for \_DEBUG configurations)

You can also try other steps but when I tried them I got a lot of linker errors. It is very project-specific!

--Slappy 13:40, 8 June 2011 (UTC)

### How can I download files from the Internet?

- Use the [NSISdl plug-in](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NSISdl_plug-in). See the 'Docs\NSISdl' folder for more information.
- Use the [Inetc.zip](../../public/images/c/c9/Inetc.zip) plug-in.

### How does the System plug-in (calling Win32 API) work?

A System plug-in tutorial is available at [this Wiki page](../Pages/Calling%20an%20external%20DLL%20using%20the%20System.dll%20plugin/README.md). There is also a [category in this Wiki](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Category:System_Plugin_Examples) with examples.

### InstallOptions: Is there a GUI available to create dialogs

Yes, there are a few. See the [list in this Wiki](https://web.archive.org/web/2026/https://nsis.sourceforge.io/List_of_InstallOptions_form_designers).

### InstallOptions: Show a custom page when a section has been selected

See [this Wiki page](../Examples/Show%20custom%20page%20when%20a%20section%20has%20been%20selected/README.md).

### NsDialogs FAQ

#### How to Enable/Disable a control

Use the standard NSIS [EnableWindow](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.14.4) command.

NSDialogs lets you pop the hwnd of a control created via [\${NSD_Create\*}](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#mref-create). EnableWindow takes a hwnd as one of its parameters. With this, you can easily enable/disable a control.

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd
Var button

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreateCheckbox} 0 0 50% 6% "Enable button below"
	Pop $hwnd
	${NSD_OnClick} $hwnd EnDisableButton

	${NSD_CreateButton} 25% 25% 50% 50% "Hello World"
	Pop $button
	EnableWindow $button 0 # start out disabled

	nsDialogs::Show
FunctionEnd

Function EnDisableButton
	Pop $hwnd
	${NSD_GetState} $hwnd $0

	${If} $0 == 1
		EnableWindow $button 1
	${Else}
		EnableWindow $button 0
	${EndIf}
FunctionEnd

Section ""
SectionEnd
```

#### How to Show/Hide a control

Use the standard NSIS [ShowWindow](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.14.17) command.

NSDialogs lets you pop the hwnd of a control created via [\${NSD_Create\*}](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#mref-create). ShowWindow takes a hwnd as one of its parameters. With this, you can easily show/hide a control.

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd
Var button

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreateCheckbox} 0 0 50% 6% "Show button below"
	Pop $hwnd
	${NSD_OnClick} $hwnd EnDisableButton

	${NSD_CreateButton} 25% 25% 50% 50% "Hello World"
	Pop $button
	ShowWindow $button ${SW_HIDE} # start out hidden

	nsDialogs::Show
FunctionEnd

Function EnDisableButton
	Pop $hwnd
	${NSD_GetState} $hwnd $0

	${If} $0 == 1
		ShowWindow $button ${SW_SHOW}
	${Else}
		ShowWindow $button ${SW_HIDE}
	${EndIf}
FunctionEnd

Section ""
SectionEnd
```

#### How to create a label with center-aligned text

Center-aligned text - where the text is always centered within the control, no matter its size, is often useful for presentation purposes. Making a label's text center-aligned is simple, using [\${NSD_AddStyle}](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#mref-addstyle) add the \${SS_CENTER} style.

```nsis
!include "nsDialogs.nsh"

OutFile "$%temp%\temp.exe"

Var dialog
Var hwnd
Var null

Page custom Test

Function Test
	nsDialogs::Create 1018
	Pop $dialog

	${NSD_CreateLabel} 0 0 100% 20% "This line will be centered.$\nAnd so will this line."
	Pop $hwnd
	${NSD_AddStyle} $hwnd ${SS_CENTER}

	nsDialogs::Show
FunctionEnd

Section
SectionEnd
```

#### How to create a multi-line edit (text) control

Although multi-line is a Style of a control, for Edit (Text) controls it is one of few styles that cannot be set once the control has already been created - so you can't use \${NSD_AddStyle}.

Instead, you will have to create the control manually:

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreateText} 0 0 100% 40% "This is NOT a$\r$\nmulti-line$\r$\nedit control"
	Pop $hwnd

	nsDialogs::CreateControl EDIT "${__NSD_Text_STYLE}|${WS_VSCROLL}|${ES_MULTILINE}|${ES_WANTRETURN}" \
		"${__NSD_Text_EXSTYLE}" 0 50% 100% 40% "This IS a$\r$\nmulti-line$\r$\nedit control"
	Pop $hwnd

	nsDialogs::Show
FunctionEnd

Section ""
SectionEnd
```

Or, much cleaner, using the [NsDialogs_CreateTextMultiline](../Pages/NsDialogs%20CreateTextMultiline/README.md) header:

```nsis
!include "nsDialogs.nsh"
!include "nsDialogs_createTextMultiline.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreateText} 0 0 100% 40% "This is NOT a$\r$\nmulti-line$\r$\nedit control"
	Pop $hwnd

	${NSD_CreateTextMultiline} 0 50% 100% 40% "This IS a$\r$\nmulti-line$\r$\nedit control"
	Pop $hwnd

	nsDialogs::Show
FunctionEnd

Section ""
SectionEnd
```

#### How to create a Text Password control

See the [nsDialogs](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html) documentation - a Password control is one of the controls supported by default; \${NSD_CreatePassword}

#### How to set the character used by a Text Password control

By default a Text Password control will use asterisks (\*\*\*\*\*) with '[XPStyle](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html?title=XPStyle#4.8.1.46) off', or fat dots with 'XPStyle on' as the password characters to mask the text. You can change this character using [SendMessage](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.14.10) with the [EM_SETPASSWORDCHAR](http://social.msdn.microsoft.com/Search/en-US/?query=win32+EM_SETPASSWORDCHAR) flag.

The password character is identified by its ASCII or UNICODE index; keep in mind that the font you use for your installer may not support the character you wish to use.

**NOTE** If you set the password character to 0 (zero), the text will *not* be masked! You can use this to toggle between the text being visible and masked. See also the [How to hide/show passwords in a Text Password control](../Examples/NsDialogs%20FAQ/README.md) entry.

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreatePassword} 0 0 50% 8% "This is a password field"
	Pop $hwnd
	SendMessage $hwnd ${EM_SETPASSWORDCHAR} 149 0 # 149 = medium dot

	nsDialogs::Show
FunctionEnd

Section ""
SectionEnd
```

#### How to hide/show passwords in a Text Password control

By using [SendMessage](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.14.10) with the [EM_SETPASSWORDCHAR](http://social.msdn.microsoft.com/Search/en-US/?query=win32+EM_SETPASSWORDCHAR) flag, specifying the character as 0 (zero), you can make a password visible, and invisible again by specifying a non-zero character.

See also the [How to set the character used by a Text Password control](../Examples/NsDialogs%20FAQ/README.md#how-to-set-the-character-used-by-a-text-password-control) entry.

**NOTE** The Password control has to be forcibly redrawn after changing the mask character. This is done by hiding and then showing the control using [ShowWindow](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.14.17).

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd
Var passwordControl

Function pre
	nsDialogs::Create 1018
	Pop $dialog

	${NSD_CreateCheckbox} 0 0 25% 8% "Show password"
	Pop $hwnd
	${NSD_OnClick} $hwnd ShowPassword

	${NSD_CreatePassword} 0 10% 50% 8% "This is a password field"
	Pop $passwordControl

	nsDialogs::Show
FunctionEnd

Function ShowPassword
	Pop $hwnd
	${NSD_GetState} $hwnd $0
	ShowWindow $passwordControl ${SW_HIDE}

	${If} $0 == 1
		SendMessage $passwordControl ${EM_SETPASSWORDCHAR} 0 0
	${Else}
		SendMessage $passwordControl ${EM_SETPASSWORDCHAR} 42 0
	${EndIf}

	ShowWindow $passwordControl ${SW_SHOW}
FunctionEnd

Section ""
SectionEnd
```

**NOTE** to re-set the 'fat dot' character seen in the ANSI build when using 'XPStyle on', you cannot use the standard SendMessage (using SendMessageA under the hood) as it is a Unicode character. The System plugin can be used to send a SendMessageW command instead:

```nsis
/* 9679 is the fat dot char */
System::Call "user32::SendMessageW(i $hwnd, i ${EM_SETPASSWORDCHAR}, i 9679, i 0)"
```

#### How to create a Numbers-only Text control

See the [nsDialogs](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html) documentation - a Numbers-only control is one of the controls supported by default; \${NSD_CreateNumber}

#### How to create a Read-only Text control

The read-only state of a Text control can be set using [SendMessage](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.14.10) with the [EM_SETREADONLY](http://social.msdn.microsoft.com/Search/en-US/?Query=win32+EM_SETREADONLY) flag.

Note that a read-only Edit (Text) control is *not* the same as a disabled Text control. A disabled Text control will display its text grayed out, a read-only Text control remains black on a light grey background. In addition, a disabled multi-line Text control cannot be scrolled. A read-only multi-line Text control, on the other hand, *can* be scrolled.

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd
Var textControl

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreateCheckBox} 0 0 50% 6% "Set text field below read-only"
	Pop $hwnd
	${NSD_OnClick} $hwnd SetReadonly
	${NSD_CreateText} 0 12% 100% 8% "Hello World"
	Pop $textControl

	nsDialogs::Show
FunctionEnd

Function SetReadonly
	Pop $hwnd
	${NSD_GetState} $hwnd $0
	SendMessage $textControl ${EM_SETREADONLY} $0 0
FunctionEnd

Section ""
SectionEnd
```

#### Radio buttons

##### Basic radio button usage

```nsis
!include nsDialogs.nsh
Page custom MyPageCreate MyPageLeave

Var StationChoice

Function MyPageCreate
	nsDialogs::Create 1018
	Pop $0
	${NSD_CreateFirstRadioButton} 0 0 40% 6% "NPR"
	Pop $1
	SendMessage $1 ${BM_CLICK} "" "" ; Must select a default
	${NSD_CreateAdditionalRadioButton} 0 12% 40% 6% "BBC"
	Pop $2
	${IfThen} $StationChoice == "BBC" ${|} SendMessage $2 ${BM_CLICK} "" "" ${|}
	nsDialogs::Show
FunctionEnd

Function MyPageLeave
	${NSD_GetChecked} $1 $3

	${If} $3 <> ${BST_UNCHECKED}
		StrCpy $StationChoice "NPR"
	${Else}
		StrCpy $StationChoice "BBC"
	${EndIf}
FunctionEnd

Section
	DetailPrint "Turning the dial to $StationChoice"
SectionEnd
```

##### Update page based on radio changes

```nsis
!include nsDialogs.nsh
Page custom MyPageCreate

Function MyPageCreate
	nsDialogs::Create 1018
	Pop $0

	; Group 1
	${NSD_CreateFirstRadioButton} 0 0 50% 12u "NPR"
	Pop $1
	${NSD_OnClick} $1 onStationChanged
	${NSD_CreateAdditionalRadioButton} 0 14u 50% 12u "BBC"
	Pop $2
	${NSD_OnClick} $2 onStationChanged
	${NSD_CreateLabel} 0 30u 80% 12u ""
	Pop $3
	SendMessage $1 ${BM_CLICK} "" "" ; Must select a default

	; Group 2
	${NSD_CreateFirstRadioButton} 0 50u 50% 12u "FM"
	Pop $0 ; Demo only, don't need the handle later
	${NSD_CreateAdditionalRadioButton} 0 64u 50% 12u "AM"
	Pop $0 ; Demo only, don't need the handle later
	SendMessage $0 ${BM_CLICK} "" "" ; Must select a default

	nsDialogs::Show
FunctionEnd

Function onStationChanged
	Pop $0
	${NSD_GetChecked} $1 $0

	${If} $0 <> ${BST_UNCHECKED}
		${NSD_SetText} $3 "America, f*(# yeah!"
	${Else}
		${NSD_SetText} $3 "Keep Calm and Carry On"
	${EndIf}
FunctionEnd
```

##### How to create two groups of RadioButtons

Use [\${NSD_AddStyle}](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#mref-addstyle) to add the [WS_GROUP](http://social.msdn.microsoft.com/Search/en-US/?Query=win32+WS_GROUP) style to the first radiobutton of each group. In Windows' UI handling, all radiobuttons are considered to be part of the same group if no group starter is defined.

Therefore, to have two radiobutton groups of two radiobuttons each, you must specify a group starter for each, otherwise the third and fourth radiobuttons will be considered part of the first group.

Setting a group starter is easy using \${NSD_AddStyle}, use:

```nsis
${NSD_AddStyle} $hwnd ${WS_GROUP} # WS_GROUP is defined in winmessages.nsh
```

example:

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreateRadioButton} 0 0 40% 6% "Group 1, Radio 1"
	Pop $hwnd
	${NSD_AddStyle} $hwnd ${WS_GROUP}
	${NSD_CreateRadioButton} 0 12% 40% 6% "Group 1, Radio 2"
	Pop $hwnd

	${NSD_CreateRadioButton} 50% 0 40% 6% "Group 2, Radio 1"
	Pop $hwnd
	${NSD_AddStyle} $hwnd ${WS_GROUP}
	${NSD_CreateRadioButton} 50% 12% 40% 6% "Group 2, Radio 2"
	Pop $hwnd

	nsDialogs::Show
FunctionEnd

Section ""
SectionEnd
```

##### How to easily handle radiobutton selections

Often you do not want to specify separate [OnClick](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#ref-onclick) functions for each radiobutton...

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreateRadioButton} 0 0 40% 6% "Group 1, Radio 1"
	Pop $hwnd
	${NSD_AddStyle} $hwnd ${WS_GROUP}
	${NSD_OnClick} $hwnd Group1Radio1Click
	${NSD_CreateRadioButton} 0 12% 40% 6% "Group 1, Radio 2"
	Pop $hwnd
	${NSD_OnClick} $hwnd Group1Radio2Click

	nsDialogs::Show
FunctionEnd

Function Group1Radio1Click
	Pop $hwnd
	MessageBox MB_OK "onClick:Group1Radio1"
FunctionEnd

Function Group1Radio2Click
	Pop $hwnd
	MessageBox MB_OK "onClick:Group1Radio2"
FunctionEnd

Section ""
SectionEnd
```

But the only obvious alternative seems to be to place each in a different variable and comparing the hwnd on the stack when the callback function is called to that variable.

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd

Var Group1Radio1
Var Group1Radio2

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreateRadioButton} 0 0 40% 6% "Group 1, Radio 1"
	Pop $Group1Radio1
	${NSD_AddStyle} $Group1Radio1 ${WS_GROUP}
	${NSD_OnClick} $Group1Radio1 RadioClick
	${NSD_CreateRadioButton} 0 12% 40% 6% "Group 1, Radio 2"
	Pop $Group1Radio2
	${NSD_OnClick} $Group1Radio2 RadioClick

	nsDialogs::Show
FunctionEnd

Function RadioClick
	Pop $hwnd

	${If} $hwnd == $Group1Radio1
		MessageBox MB_OK "onClick:Group1Radio1"
	${ElseIf} $hwnd == $Group1Radio2
		MessageBox MB_OK "onClick:Group1Radio2"
	${EndIf}
FunctionEnd

Section ""
SectionEnd
```

However, you can eliminate both by making use of the [getUserData](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#ref-getuserdata) and [setUserData](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#ref-setuserdata) commands of nsDialogs. Using these \*UserData commands, you can store data in a control and easily retrieve this later.

To simplify the use of these commands, we'll be using the header from [NsDialogs UserData](../Examples/NsDialogs%20UserData/README.md).

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre

Var dialog
Var hwnd

Function pre
	nsDialogs::Create 1018
	Pop $dialog
	${NSD_CreateRadioButton} 0 0 40% 6% "Group 1, Radio 1"
	Pop $hwnd
	${NSD_AddStyle} $hwnd ${WS_GROUP}
	${NSD_SetUserData} $hwnd "Group1Radio1"
	${NSD_OnClick} $hwnd RadioClick
	${NSD_CreateRadioButton} 0 12% 40% 6% "Group 1, Radio 2"
	Pop $hwnd
	${NSD_SetUserData} $hwnd "Group1Radio2"
	${NSD_OnClick} $hwnd RadioClick

	nsDialogs::Show
FunctionEnd

Function RadioClick
	Pop $hwnd
	${NSD_GetUserData} $hwnd $0

	${If} $0 == "Group1Radio1"
		MessageBox MB_OK "onClick:Group1Radio1"
	${ElseIf} $0 == "Group1Radio2"
		MessageBox MB_OK "onClick:Group1Radio2"
	${EndIf}
FunctionEnd

Section ""
SectionEnd
```

Using this method, you can easily set a variable to an internal string stored on the radiobutton control without any If-ElseIf-EndIf or Case selections in the OnClick event function at all.

```nsis
!include "nsDialogs.nsh"
!include "winmessages.nsh"
!include "logiclib.nsh"
OutFile "test.exe"

Page custom pre post

Var dialog
Var hwnd
Var minor

Function pre
	nsDialogs::Create 1018
	Pop $dialog

	${NSD_CreateRadioButton} 0 0 40% 6% "I am 14 years of age or older"
	Pop $hwnd
	${NSD_AddStyle} $hwnd ${WS_GROUP}
	${NSD_SetUserData} $hwnd "false"
	${NSD_OnClick} $hwnd RadioClick
	${NSD_CreateRadioButton} 0 12% 40% 6% "I am younger than 14 of age"
	Pop $hwnd
	${NSD_SetUserData} $hwnd "true"
	${NSD_OnClick} $hwnd RadioClick

	nsDialogs::Show
FunctionEnd

Function RadioClick
	Pop $hwnd
	${NSD_GetUserData} $hwnd $minor
FunctionEnd

Function post
	${If} $minor == ""
		MessageBox MB_OK "Please specify your age group"
		Abort
	${ElseIf} $minor == true
		MessageBox MB_OK "installation will continue with content appropriate for your age"
	${Else}
		MessageBox MB_OK "installation will continue normally"
	${EndIf}
FunctionEnd

Section ""
SectionEnd
```

#### UpDown controls

##### How to create a typical UpDown control

The [UpDown control](http://social.msdn.microsoft.com/Search/en-US?query=win32%20updown&ac=8) is not included with nsDialogs by default, but can easily be created by extending nsDialogs' existing control library.

Typical usage of an UpDown control is in conjunction with a number field, a 'buddy' in Windows controls parlance, created immediately prior to the UpDown control, which integrates the UpDown control and automatically updates as the user clicks the up/down arrows, so the below define will be setup for that use.

```nsis
!define /math UDM_SETBUDDY ${WM_USER} + 105
!define /math UDM_SETRANGE32 ${WM_USER} + 111
!define /math UDM_GETRANGE32 ${WM_USER} + 112
!define /math UDM_SETPOS32 ${WM_USER} + 113
!define /math UDM_GETPOS32 ${WM_USER} + 114

!define UDS_WRAP 0x0001
!define UDS_SETBUDDYINT 0x0002
!define UDS_ALIGNRIGHT 0x0004
!define UDS_ALIGNLEFT 0x0008
!define UDS_AUTOBUDDY 0x0010
!define UDS_ARROWKEYS 0x0020
!define UDS_HORZ 0x0040
!define UDS_NOTHOUSANDS 0x0080
!define UDS_HOTTRACK 0x0100

!define UDN_FIRST -721
!define /math UDN_DELTAPOS ${UDN_FIRST} - 1

!define __NSD_UpDown_CLASS msctls_updown32
!define __NSD_UpDown_STYLE \
	${WS_CHILD}|${WS_VISIBLE}|${UDS_SETBUDDYINT}|${UDS_ALIGNRIGHT}|${UDS_AUTOBUDDY}|${UDS_ARROWKEYS}|${UDS_NOTHOUSANDS}|${UDS_HOTTRACK}
!define __NSD_UpDown_EXSTYLE 0

!insertmacro __NSD_DefineControl UpDown
```

After including this in your script, you can use \${NSD_CreateUpDown} to create the control.

An example use, presuming you have the above in "nsDialogs_updown.nsh", with the range of the UpDown control limited between 0 and 100, and its current value set to 50.

```nsis
!include "nsDialogs.nsh"
!include "nsDialogs_createUpdown.nsh"

OutFile "$%temp%\temp.exe"

Var dialog
Var hwnd
Var null

Page custom Test

Function Test
	nsDialogs::Create 1018
	Pop $dialog

	${NSD_CreateNumber} 0 0 60u 12u ""
	Pop $null
	${NSD_CreateUpDown} 0 0 0 0 ""
	Pop $hwnd
	SendMessage $hwnd ${UDM_SETRANGE32} 0 100000 ; min max
	SendMessage $hwnd ${UDM_SETPOS32} 0 50000 ; 0 value

	nsDialogs::Show
FunctionEnd

Section
SectionEnd
```

Note that because of the \${UDS_AUTOBUDDY} style, the Number control will automatically be used as the UpDown control's 'buddy' - the control receiving the value of the UpDown control through \${UDS_SETBUDDYINT}. If for any reason whatsoever you cannot create the control that should be the UpDown control's 'buddy' immediately prior to creating the UpDown control, use the following to set the correct 'buddy'.

```nsis
SendMessage $hwndUpDownControl ${UDM_SETBUDDY} $hwndBuddyControl
```

Note also that the UpDown control's sizes are all zero. This is because Windows will automatically fit the UpDown arrows within the Number text field - so keep in mind that your Number text field will need some space for the UpDown arrows.

##### How to create a custom-styled UpDown control

Unfortunately, most of the UpDown control's styles can't be set -after- the UpDown control has been created, meaning you can't use [\${NSD_AddStyle}](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#mref-addstyle) to add the style after the fact, and you'd have to either adjust the defines from the typical UpDown control, or create the control manually through [nsDialogs::CreateControl](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#ref-createcontrol).

For example, you may wish to have left/right arrows rather than up/down arrows - and you may wish those separate from the Number text field as otherwise the left/right arrows appear too small. To do this, the \${UDS_ALIGNRIGHT} style needs to be removed, and the \${UDS_HORZ} style added - and, unlike the previous example, the position and size of the UpDown control should be set directly as it won't be integrated with the Number text field 'buddy' anymore:

```nsis
Function Test
	nsDialogs::Create 1018
	Pop $dialog

	${NSD_CreateNumber} 0 0 60u 12u ""
	Pop $null
	nsDialogs::CreateControl msctls_updown32 \
		${DEFAULT_STYLES}|${UDS_SETBUDDYINT}|${UDS_AUTOBUDDY}|${UDS_ARROWKEYS}|${UDS_NOTHOUSANDS}|${UDS_HOTTRACK}|${UDS_HORZ} \
		0 60u 0 20u 12u ""
	Pop $hwnd
	SendMessage $hwnd ${UDM_SETRANGE32} 0 100000 ; min max
	SendMessage $hwnd ${UDM_SETPOS32} 0 50000 ; 0 value

	nsDialogs::Show
FunctionEnd
```

##### How to detect UpDown control interaction

You can detect an UpDown control interaction using the [\${NSD_OnNotify}](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#mref-onnotify) callback, checking whether the message is \${UDN_DELTAPOS} and then getting the information out of the data packet using the System plugin:

```nsis
!include "nsDialogs.nsh"
!include "nsDialogs_createUpdown.nsh"

OutFile "$%temp%\temp.exe"

Var dialog
Var hwnd
Var null

Var msg
Var nmupdown

Page custom Test

Function Test
	nsDialogs::Create 1018
	Pop $dialog

	${NSD_CreateNumber} 0 0 60u 12u ""
	Pop $null
	${NSD_CreateUpDown} 0 0 0 0 ""
	Pop $hwnd
	${NSD_OnNotify} $hwnd updown.onnotify
	SendMessage $hwnd ${UDM_SETRANGE32} 0 100000 ; min max
	SendMessage $hwnd ${UDM_SETPOS32} 0 50000 ; 0 value

	nsDialogs::Show
FunctionEnd

Function updown.onnotify
	Pop $hwnd
	Pop $msg
	Pop $nmupdown

	${If} $msg = ${UDN_DELTAPOS}
		System::Call "*$nmupdown(i, i, i, i.r0, i.r1)"
		; $0 = current value
		; $1 = value that will be added (may be negative)
		IntOp $2 $0 + $1
		; $2 = new value
		MessageBox MB_OK "[$0]+[$1]=[$2]"
	${EndIf}
FunctionEnd

Section
SectionEnd
```

#### Progress bars

##### How to Control a Progress Bar control (using absolute values)

You can control a Progress Bar using sendMessage and the [messages for Progress Bar controls](http://msdn.microsoft.com/en-us/library/bb760818%28VS.85%29.aspx). These are \_almost all\_ defined in the WinMessages.nsh header that comes with NSIS, so be sure to include this header.

There is at least one exception, which is very useful to define yourself because it cuts down on code and makes your source more easily readable, and that is [PBM_SETRANGE32](http://social.msdn.microsoft.com/Search/en-US?query=PBM_SETRANGE32). PBM_SETRANGE32 allows you to set the start and end range as simply two numbers, instead of having to use \${MakeLong} from WinDef.nsh as required by PBM_SETRANGE

```nsis
!define /math PBM_SETRANGE32 ${WM_USER} + 6
```

In order to update the Progress Bar's value, you'll need to use an nsDialogs timer to invoke a function that handles your actual processing. This timer is only invoked once.

Here's a simple example that creates a Progress Bar that has a 0 (zero) to 100 range for a typical full percentage increase, and sets the progress to 25%, 50%, 75% and 100%, using the Sleep command to simulate processing occurring - normally this might be other NSIS calls or calling external applications/installers before your main installation, etc.

```nsis
!include "WinMessages.nsh"
!include "MUI2.nsh"
!include "nsDialogs.nsh"

OutFile "test.exe"

Section
SectionEnd

Var dialog
Var hwnd
Var null

!define /math PBM_SETRANGE32 ${WM_USER} + 6

Page custom page.custom

Function page.custom
	nsDialogs::Create 1018
	Pop $dialog

	${NSD_CreateProgressBar} 0 0 100% 10% "Test"
	Pop $hwnd

	${NSD_CreateTimer} NSD_Timer.Callback 10

	nsDialogs::Show
FunctionEnd

Function NSD_Timer.Callback
	${NSD_KillTimer} NSD_Timer.Callback
	SendMessage $hwnd ${PBM_SETRANGE32} 0 100

	SendMessage $hwnd ${PBM_SETPOS} 25 0
	Sleep 2000
	SendMessage $hwnd ${PBM_SETPOS} 50 0
	Sleep 2000
	SendMessage $hwnd ${PBM_SETPOS} 75 0
	Sleep 2000
	SendMessage $hwnd ${PBM_SETPOS} 100 0
FunctionEnd

!insertmacro MUI_LANGUAGE "English"
```

##### How to Control a Progress Bar control (using step values)

One of the down sides of the previous example is that you always have to keep track of your percentages, when those percentages might not even be important, as long as the user knows there -is- progress. An example where keeping track of your percentages could become problematic is with copy/pasting chunks of code. You might suddenly find yourself with a progress bar that goes from 0% to 50% back to 25% and then up to 75%.

One pretty simple solution to this is to use a stepped progress bar instead. This method lets you define a step increment value, and simply call a step function to always increment the progress bar by that value. Here is an example using this method, which is functionally the same as the previous example. Note that we're setting the range to the number of steps we're expecting in our function.

```nsis
!include "WinMessages.nsh"
!include "MUI2.nsh"
!include "nsDialogs.nsh"

OutFile "test.exe"

Section
SectionEnd

Var dialog
Var hwnd
Var null

!define /math PBM_SETRANGE32 ${WM_USER} + 6

Page custom page.custom

Function page.custom
	nsDialogs::Create 1018
	Pop $dialog

	${NSD_CreateProgressBar} 0 0 100% 10% "Test"
	Pop $hwnd

	${NSD_CreateTimer} NSD_Timer.Callback 10

	nsDialogs::Show
FunctionEnd

Function NSD_Timer.Callback
	${NSD_KillTimer} NSD_Timer.Callback
	SendMessage $hwnd ${PBM_SETRANGE32} 0 4
	SendMessage $hwnd ${PBM_SETSTEP} 1 0

	SendMessage $hwnd ${PBM_STEPIT} 0 0
	Sleep 2000
	SendMessage $hwnd ${PBM_STEPIT} 0 0
	Sleep 2000
	SendMessage $hwnd ${PBM_STEPIT} 0 0
	Sleep 2000
	SendMessage $hwnd ${PBM_STEPIT} 0 0

	SendMessage $hwnd ${PBM_SETPOS} 4 0
FunctionEnd

!insertmacro MUI_LANGUAGE "English"
```

Note that at the end, we still set the progress to 100%. The reason for this is that you might have some conditional steps in your function. If you forget to step the progress, then the progress value will fall short of 100%. This is an oft-reported user interface issue, where the user complains that even though the process is complete, the progress bar is stuck at less than 100%.

You'll still have to take care to not use -more- steps than you have specified in the PBM_SETRANGE32 call, as any steps after that will just show 100% without any apparent progress.

##### How to Create a Marquee (endless loop) Progress Bar control

Sometimes you might not know anything about progress - for example, you're simply executing a task that may take some time but there's no way to tell how far along that task you are. In that case you might want to use a so-called Marquee progress bar that simply loops from left to right endlessly.

There is one caveat to this: You can't use a Marquee progress bar unless you use an interface that uses XP styles (see also [XPStyle](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.8.1.46)).

Other than that, it's smooth sailing by using [\${NSD_AddStyle}](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/nsDialogs/Readme.html#mref-addstyle) to add the [PBS_MARQUEE](http://social.msdn.microsoft.com/Search/en-US/?Query=win32+PBS_MARQUEE) style to the progress bar.

Here's an example of doing exactly that:

```nsis
!include "WinMessages.nsh"
!include "MUI2.nsh"
!include "nsDialogs.nsh"

OutFile "test.exe"

Section
SectionEnd

Var dialog
Var hwnd
Var null

!define PBS_MARQUEE 0x08

Page custom page.custom

Function page.custom
	nsDialogs::Create 1018
	Pop $dialog

	${NSD_CreateProgressBar} 0 0 100% 10% "Test"
	Pop $hwnd
	${NSD_AddStyle} $hwnd ${PBS_MARQUEE}

	${NSD_CreateTimer} NSD_Timer.Callback 10
	nsDialogs::Show
FunctionEnd

Function NSD_Timer.Callback
	${NSD_KillTimer} NSD_Timer.Callback ; Kill the timer
	SendMessage $hwnd ${PBM_SETMARQUEE} 1 50 ; start=1|stop=0 interval(ms)=+N

	_again:
	MessageBox MB_YESNO "Stop the marquee?" IDNO _again
	SendMessage $hwnd ${PBM_SETMARQUEE} 0 0

FunctionEnd

!insertmacro MUI_LANGUAGE "English"
```

Note that a Marquee Progress Bar always runs from left to right - you can't set it to any other position.

##### How to Create a Smooth Progress Bar control

A Smooth Progress Bar is one that is not cut up into small rectangles - i.e. the entire progress is one solid, smooth, bar.

Unfortunately, there are two caveats in this case:

1\. The standard Progress Bar is styled by XP styles which override this style. For the same reason you can't have a Marquee progress bar \_without\_ XP Styles, you can't have a Smooth progress bar \_with\_ XP Styles (see also [XPStyle](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.8.1.46)).

2\. The Smooth style ([PBS_SMOOTH](http://social.msdn.microsoft.com/Search/en-US?query=PBS_SMOOTH)) can't be added -after- the control has been created by nsDialogs. So you have to create it with that style already set.

Below is an example that uses a Smooth Progress Bar, with XP Styles off.

```nsis
!include "WinMessages.nsh"
!include "MUI2.nsh"
!include "nsDialogs.nsh"

OutFile "test.exe"

Section
SectionEnd

Var dialog
Var hwnd
Var null

!define PB_EXSTYLE ${WS_EX_WINDOWEDGE}|${WS_EX_CLIENTEDGE}
!define PBS_SMOOTH 0x01
!define /math PBM_SETRANGE32 ${WM_USER} + 6

Page custom page.custom

Function page.custom
	nsDialogs::Create 1018
	Pop $dialog

	nsDialogs::CreateControl "msctls_progress32" ${DEFAULT_STYLES}|${PBS_SMOOTH} ${PB_EXSTYLE} 0 0 100% 10% "Test"
	Pop $hwnd

	${NSD_CreateTimer} NSD_Timer.Callback 10
	nsDialogs::Show
FunctionEnd

Function NSD_Timer.Callback
	${NSD_KillTimer} NSD_Timer.Callback ; Kill the timer
	SendMessage $hwnd ${PBM_SETRANGE32} 0 100

	SendMessage $hwnd ${PBM_SETPOS} 25 0
	Sleep 2000
	SendMessage $hwnd ${PBM_SETPOS} 50 0
	Sleep 2000
	SendMessage $hwnd ${PBM_SETPOS} 75 0
	Sleep 2000
	SendMessage $hwnd ${PBM_SETPOS} 100 0
FunctionEnd

!insertmacro MUI_LANGUAGE "English"
XPStyle off
```

#### How to let controls receive Hotkey (alt+letter) combinations

Only controls that have labels can be assigned a hotkey, simply by including an ampersand in its title. E.g.

```nsis
${NSD_CreateCheckbox} 3% 3% 20% 8% "The hot&key here is alt+k"
```

However, when the page is first navigated to in NSIS, the NSIS dialog is what has focus, rather than the inner nsDialogs dialog. So set focus to the nsDialogs dialog before you tell nsDialogs to show it:

```nsis
nsDialogs::Create 1018
Pop $dialog ; assuming you have a 'dialog' variable!
; further code here
SendMessage $dialog ${WM_SETFOCUS} $HWNDPARENT 0
nsDialogs::Show
```

The NSIS dialog will still handle e.g. alt+N for the Next button as the hotkey event simply 'bubbles up' to the parent window if window with current focus does not react to it. ( Hint: That means you shouldn't set any hotkeys for the B(ack) or N(ext) letters! )

Using these methods, you can easily create an installer that can be navigated entirely and easily by keyboard-only.

#### How to create a sorted droplist control

Sometimes you may have to display a dropdown list with sorted information - for example, a list of folders or files (retrieved through one of the many filesearch scripts) that may not have come in sorted.

One solution would be to pre-sort the results using a sorting script or the [Array](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Arrays_in_NSIS) plugin.

Another solution is to use a dropdown list which has a 'sorted' style, [CBS_SORT](http://msdn.microsoft.com/en-us/library/7h63bxbe%28VS.80%29.aspx), set on it so that its listings are automatically sorted.

Unfortunately this is not a style you can not add after the control has been created, so you have to create it yourself.

Below is a header file I wrote for use in our installer which lets us use the same syntax as nsDialogs uses for other controls.

```nsis
/*
nsDialogs_createDroplistSorted.nsh
Header file for creating a sorted droplist control.

Usage:
  ${NSD_CreateDroplistSorted} left top width height ""
  Creates the sorted droplist at the location specified.
*/

!ifndef NSDIALOGS_createDroplistSorted_INCLUDED
	!define NSDIALOGS_createDroplistSorted_INCLUDED
	!verbose push
	!verbose 3

	!include WinMessages.nsh

	!define __NSD_DropListSorted_CLASS COMBOBOX
	!define __NSD_DropListSorted_STYLE \
		${DEFAULT_STYLES}|${WS_TABSTOP}|${WS_VSCROLL}|${WS_CLIPCHILDREN}|${CBS_AUTOHSCROLL}|${CBS_HASSTRINGS}|${CBS_DROPDOWNLIST}|${CBS_SORT}
	!define __NSD_DropListSorted_EXSTYLE ${WS_EX_WINDOWEDGE}|${WS_EX_CLIENTEDGE}

	!insertmacro __NSD_DefineControl DropListSorted

	!verbose pop
!endif
```

## Scripting FAQ

Below are the most common scripting problems such as the use of plug-ins, installing or uninstalling libraries, instructions usages and so on...

### Abort

The Abort command has a different effect depending on where it is called. The full list of effects is not detailed in the Scripting Reference, so I've done some tests and documented the results here:

When calling Abort from any function, no further instructions in that function are executed and we either terminate the installer or jump to another page/function.

| Function | Triggered by | Abort effect |
|----|----|----|
| .onInit | Installer executing. | Installer terminates. No further callback functions. |
| .onGUIInit | Immediately after .onInit | Jump to .onGUIEnd |
| Page 'pre' | When entering the page (backwards or forwards). | Skip the page (in the direction the user is navigating). |
| Page 'show' | Immediately after 'pre' callback. | None (other than skipping remaining instructions in the function). |
| Page 'leave' | When leaving the page (backwards or forwards). | Stay on the page. |
| Section | Immediately after InstFiles page 'show' callback. | Install stops. Only button enabled is Cancel. |
| .onInstFailed | User clicking Cancel after Aborted install. | Jump to .onGUIEnd |
| .onInstSuccess | User clicking Close after completed install. | Jump to .onGUIEnd |
| .onGUIEnd | Immediately after .onInstFailed or .onInstSuccess | Installer terminates. No further callback functions. |
| Custom Function | Manual Call from other function/section. | Abort command effect is as if it was executed by the calling function. |

### Can I prevent the user from running multiple instances of the installer?

The best way is to use a kernel mutex. You can call the Win32 API using the [System plug-in](https://web.archive.org/web/2026/https://nsis.sourceforge.io/System_plug-in). Put this code in the .onInit function:

```nsis
System::Call 'kernel32::CreateMutex(i 0, i 0, t "myMutex") i .r1 ?e'
Pop $R0
StrCmp $R0 0 +3
MessageBox MB_OK|MB_ICONEXCLAMATION "The installer is already running."
Abort
```

'myMutex' should be replaced by a unique value (e.g. ProgramSetup.exe).\
See also System Plugin Example: [Allow only one installer instance](../Pages/Allow%20only%20one%20installer%20instance/README.md)

### File Association

*Author: Vytautas* *Author: intersol* *Author: chefkoch*

#### Description

Macro for registering and unregistering file extensions in NSIS scripts.

Can easily be used in installer AND uninstaller sections and functions. Won't overwrite any variables like \$0 \$1 ..... and \$R0 \$R1....... .

#### Usage

```nsis
!include "FileAssociation.nsh"
...
# later, inside a section:
${registerExtension} "c:\myplayer.exe" ".mkv" "MKV_File"

${unregisterExtension} ".mkv" "MKV File"
```

#### FileAssociation.nsh

```nsis
/*
_____________________________________________________________________________

                       File Association
_____________________________________________________________________________

 Based on code taken from http://nsis.sourceforge.net/File_Association

 Usage in script:
 1. !include "FileAssociation.nsh"
 2. [Section|Function]
      ${FileAssociationFunction} "Param1" "Param2" "..." $var
    [SectionEnd|FunctionEnd]

 FileAssociationFunction=[RegisterExtension|UnRegisterExtension]

_____________________________________________________________________________

 ${RegisterExtension} "[executable]" "[extension]" "[description]"

"[executable]"     ; executable which opens the file format
                   ;
"[extension]"      ; extension, which represents the file format to open
                   ;
"[description]"    ; description for the extension. This will be display in Windows Explorer.
                   ;


 ${UnRegisterExtension} "[extension]" "[description]"

"[extension]"      ; extension, which represents the file format to open
                   ;
"[description]"    ; description for the extension. This will be display in Windows Explorer.
                   ;

_____________________________________________________________________________

                         Macros
_____________________________________________________________________________

 Change log window verbosity (default: 3=no script)

 Example:
 !include "FileAssociation.nsh"
 !insertmacro RegisterExtension
 ${FileAssociation_VERBOSE} 4   # all verbosity
 !insertmacro UnRegisterExtension
 ${FileAssociation_VERBOSE} 3   # no script
*/

!ifndef FileAssociation_INCLUDED
	!define FileAssociation_INCLUDED

	!include Util.nsh

	!verbose push
	!verbose 3

	!ifndef _FileAssociation_VERBOSE
		!define _FileAssociation_VERBOSE 3
	!endif

	!verbose ${_FileAssociation_VERBOSE}
	!define FileAssociation_VERBOSE "!insertmacro FileAssociation_VERBOSE"
	!verbose pop

	!macro FileAssociation_VERBOSE _VERBOSE
		!verbose push
		!verbose 3
		!undef _FileAssociation_VERBOSE
		!define _FileAssociation_VERBOSE ${_VERBOSE}
		!verbose pop
	!macroend

	!macro RegisterExtensionCall _EXECUTABLE _EXTENSION _DESCRIPTION
		!verbose push
		!verbose ${_FileAssociation_VERBOSE}
		Push "${_DESCRIPTION}"
		Push "${_EXTENSION}"
		Push "${_EXECUTABLE}"
		${CallArtificialFunction} RegisterExtension_
		!verbose pop
	!macroend

	!macro UnRegisterExtensionCall _EXTENSION _DESCRIPTION
		!verbose push
		!verbose ${_FileAssociation_VERBOSE}
		Push "${_EXTENSION}"
		Push "${_DESCRIPTION}"
		${CallArtificialFunction} UnRegisterExtension_
		!verbose pop
	!macroend

	!define RegisterExtension "!insertmacro RegisterExtensionCall"
	!define un.RegisterExtension "!insertmacro RegisterExtensionCall"

	!macro RegisterExtension
	!macroend

	!macro un.RegisterExtension
	!macroend

	!macro RegisterExtension_
		!verbose push
		!verbose ${_FileAssociation_VERBOSE}

		Exch $R2 ; exe
		Exch
		Exch $R1 ; ext
		Exch
		Exch 2
		Exch $R0 ; desc
		Exch 2
		Push $0
		Push $1

		ReadRegStr $1 HKCR $R1 "" ; read current file association
		StrCmp "$1" "" NoBackup ; is it empty
		StrCmp "$1" "$R0" NoBackup ; is it our own
		WriteRegStr HKCR $R1 "backup_val" "$1" ; backup current value

		NoBackup:
		WriteRegStr HKCR $R1 "" "$R0" ; set our file association

		ReadRegStr $0 HKCR $R0 ""
		StrCmp $0 "" 0 Skip
		WriteRegStr HKCR "$R0" "" "$R0"
		WriteRegStr HKCR "$R0\shell" "" "open"
		WriteRegStr HKCR "$R0\DefaultIcon" "" "$R2,0"

		Skip:
		WriteRegStr HKCR "$R0\shell\open\command" "" '"$R2" "%1"'
		WriteRegStr HKCR "$R0\shell\edit" "" "Edit $R0"
		WriteRegStr HKCR "$R0\shell\edit\command" "" '"$R2" "%1"'

		Pop $1
		Pop $0
		Pop $R2
		Pop $R1
		Pop $R0

		!verbose pop
	!macroend

	!define UnRegisterExtension "!insertmacro UnRegisterExtensionCall"
	!define un.UnRegisterExtension "!insertmacro UnRegisterExtensionCall"

	!macro UnRegisterExtension
	!macroend

	!macro un.UnRegisterExtension
	!macroend

	!macro UnRegisterExtension_
		!verbose push
		!verbose ${_FileAssociation_VERBOSE}

		Exch $R1 ; desc
		Exch
		Exch $R0 ; ext
		Exch
		Push $0
		Push $1

		ReadRegStr $1 HKCR $R0 ""
		StrCmp $1 $R1 0 NoOwn ; only do this if we own it
		ReadRegStr $1 HKCR $R0 "backup_val"
		StrCmp $1 "" 0 Restore ; if backup="" then delete the whole key
		DeleteRegKey HKCR $R0
		Goto NoOwn

		Restore:
		WriteRegStr HKCR $R0 "" $1
		DeleteRegValue HKCR $R0 "backup_val"
		DeleteRegKey HKCR $R1 ; Delete key with association name settings

		NoOwn:

		Pop $1
		Pop $0
		Pop $R1
		Pop $R0

		!verbose pop
	!macroend

!endif # !FileAssociation_INCLUDED
```

#### Info

Any references to execute.exe should be replaced with the appropriate command to perform the specified action.

This page was based on information provided in "Examples\makensis.nsi" and this thread: [<http://forums.winamp.com/showthread.php?s=&threadid=140254>](http://forums.winamp.com/showthread.php?s=&threadid=140254)

Vytautas

### How can I create or change an environment variable?

This Wiki contains all the information you need to know about this:

[Setting Environment Variables](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Setting_Environment_Variables), [Setting Environment Variables to Active Installer Process](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Setting_Environment_Variables_to_Active_Installer_Process).

It also contains information about changing the PATH environment variable:

[Path Manipulation](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Path_Manipulation), [Path manipulation with all users/current user selection in run-time](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Path_manipulation_with_all_users/current_user_selection_in_run-time).

### How can I get input from the user?

Use InstallOptions plug-in to create custom dialogs during the installation process. For an examples, see the 'Examples\InstallOptions' folder. For documentation, see the ['Docs\InstallOptions'](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/InstallOptions/Readme.html) folder.

### How can I get the installer filename?

As of NSIS 2.26, **\$EXEPATH** contains the full path to the installer.

For earlier versions, you can get the filename of your installer using the System plug-in:

```nsis
System::Call "kernel32::GetModuleFileNameA(i 0, t .R0, i 1024) i r1"

; $R0 will contain the installer filename
```

More information can be found at [Get installer filename](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Get_installer_filename)

### How can I install the Visual Basic 6.0 runtimes?

See appendix B of the NSIS 2.01 Users Manual or [this Wiki page](https://web.archive.org/web/2026/https://nsis.sourceforge.io/How_to_install_the_VB6_runtimes).

### How can I let my application appear in Add/Remove Programs?

See appendix D of the NSIS Documentation (NSIS User Manual) or [this Wiki page](../Pages/Add%20uninstall%20information%20to%20Add-Remove%20Programs/README.md).

### How can I make sure the user installing my software has admin rights?

Use the UserInfo plug-in. For an example see the 'Examples\UserInfo' folder.

### How can I read or write files?

Use [FileOpen](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.5.2), [FileRead](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.5.3), [FileWrite](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.5.6), [FileSeek](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.5.5), and [FileClose](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.5.8) to manipulate files.

You can find a small example showing how to replace a line [here](../Examples/Reading%20and%20Writing%20in%20files/README.md).

Note that if INI files are in the question, it might be easier to use [WriteINIStr](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.2.13), [ReadINIStr](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.2.10), [DeleteINIStr](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.2.2), and [DeleteINISec](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.2.1).

### How can I use conditional execution (If ... EndIf equivalent)?

The LogicLib provides macros for logical structures such as conditional execution and loops. To use the LogicLib, add the following at the top of the script:

```nsis
!include LogicLib.nsh
```

Then, you can use \${If}, \${Else} and more.

```nsis
${If} $R0 == "bla"
	MessageBox MB_OK "$$R0 is 'bla'"
${Else}
	MessageBox MB_OK "$$R0 is not 'bla'"
${EndIf}
```

See LogicLib.nsi for more examples.

You can also use the good old commands like StrCmp and IntCmp. Example (If ... EndIf equalivent):

```nsis
StrCmp $R0 "bla" 0 nobla ; Goes to nobla when $R0 =! bla, otherwise continue

; ...Do something when $R0 = bla...
nobla:
```

You can also use multiple commands. Example (If ... ElseIf ... EndIf equalivent):

```nsis
StrCmp $R0 "bla" 0 nobla ; Goes to nobla when $R0 =! bla, otherwise continue
; ...Do something when $R0 = bla...
Goto done ; Do nothing else

nobla:

StrCmp $R0 "bla2" 0 done ; Goes to done when $R0 =! bla2, otherwise continue

; ...Do something when $R0 = bla2...
done:
```

### How can I use quotes in a string?

There are three types of possible quotes: single quotes, double quotes and backward single quotes. Any command parameter can be surrounded by any of these three types. Therefore, to use a double quote in a string, simply surround the string with a single quote. It's also possible to escape quotes using a dollar and backslash. For example:

```nsis
MessageBox MB_OK "I'll be happy" ; this one puts a ' inside a string
MessageBox MB_OK 'And he said to me "Hi there!"' ; this one puts a " inside a string
MessageBox MB_OK `And he said to me "I'll be damned!"` ; this one puts both ' and "s inside a string
MessageBox MB_OK '"A quote from a wise man" said the wise man' ; this one shows escaping of quotes
MessageBox MB_OK "That would be $$60" ; this the first $ will escape the second.
```

For more information see the [Script File Format](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/Chapter4.html#4.1) section in the documentation.

#### Build a RegExp that will grab NSIS strings

Okay let's start with a very simple version:

*"*\[^"\]\**"*

-\> Match any char in between *"* and *"* that is not a "

Okay next step let's add a group "(\[^"\])\*" so we might get the string without quotes + we can do things like alternation with **\|**

To take care for escape chars **\$\\"** and **\$\$** the RegExp will be:

"(\[^\$"\]\|**\$\\"**\|**\$\$**)\*"

-\>Match any char in between *"* and *"* that is not a " or \$\
but keep on matching if it's '\$\\"' or '\$\$'

Well that's not quite far from being perfect - but in a real world RE **\$** as well as **\\** have special meanings in a RE.

To use them as char you must escape them like this **\\\\** or **\\\$** so the working RE is this:

"(\[^\$"\]\|**\\\$\\\\**"\|**\\\$\\\$**)\*"

Note: the '\$' inside the char group (sometimes!) don't needs escaping (depending on RE-implementation. Do some testing on that to see what's working)

Now aggregating the double quotes, single quotes and backward single quotes Versions

"(\[^\$"\]\|\\\$\\\\"\|\\\$\\\$)\*"\
'(\[^\$'\]\|\\\$\\\\'\|\\\$\\\$)\*'\
\`(\[^\$\`\]\|\\\$\\\\\`\|\\\$\\\$)\*\`\

Into one:

**("(\[^\$"\]\|\\\$\\\\"\|\\\$\\\$)\*"\|'(\[^\$'\]\|\\\$\\\\'\|\\\$\\\$)\*'\|\`(\[^\$\`\]\|\\\$\\\\\`\|\\\$\\\$)\*\`)**

and now you've got the ultimate NSIS RE Monster string that will match all NSIS-strings complete and correctly.

###### What to do with this RE now?

Use it for NSIS syntax highlighting in ya editor's configuration or for better comparing scripts in 'Beyond compare' by been able to priorise comparison by keywords, strings, Opt out comments. (\<- of course you'll need a definition file or define keywords and what's a comment ya self)

### How do I start/stop/create/remove/check a service?

There are currently 6 known methods to handle services using NSIS scripting:

- Use Sunjammer's services plug-in: [Services.zip](../../public/images/5/51/Services.zip).
- Use dselkirk's [NSIS Service Lib](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NSIS_Service_Lib).
- Use sl's [nsSCM](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Service_Control_Manager_plugin_(install_services_and_drivers_on_NT/2K/XP))
- Use doberlec's all-in-one Swiss scripting knife - [Nopey](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Nopey_-_system_setting_tool).
- Use Speed78's [NSIS Simple Service Plugin](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NSIS_Simple_Service_Plugin)
- Execute the NET command (use Exec, ExecWait or nsExec).
- Execute your service EXE with special command line switches telling it what to do (use Exec, ExecWait or nsExec).
- Execute sc.exe that comes with WinXP (C:\windows\system32\sc.exe). Also allows to define specific user account to run the service.

*Addition to Sunjammer's services plug-in to autostart services*

```c
// in sendservicecommand.c
else if (stricmp("autostart",command) == 0)
   {
    okay = ChangeServiceConfig(hService,
     SERVICE_NO_CHANGE,SERVICE_AUTO_START,SERVICE_NO_CHANGE ,NULL,NULL,NULL,NULL,NULL,NULL,NULL );
   }
   else if (stricmp("manualstart",command) == 0)
   {
    okay = ChangeServiceConfig(hService,
     SERVICE_NO_CHANGE,SERVICE_DEMAND_START,SERVICE_NO_CHANGE ,NULL,NULL,NULL,NULL,NULL,NULL,NULL );
   }
```

### I am having problems with CreateShortcut

Make sure you have separated the parameters from the target file.

For example, if you want to create a shortcut to notepad with \$INSTDIR\Readme.txt as a parameter, don't use this:

```nsis
CreateShortcut "myshortcut.lnk" "notepad.exe $INSTDIR\Readme.txt"
```

Instead, use two separate strings:

```nsis
CreateShortcut "myshortcut.lnk" "notepad.exe" "$INSTDIR\Readme.txt"
```

### I am reading a file name from another file and Delete/FileOpen/CopyFiles don't work with the file name

You probably forgot to remove the new line character from the end of the line. Use [TrimNewlines](https://web.archive.org/web/2026/http://nsis.sourceforge.net/Docs/AppendixE.html#E.2.14) to remove it.

### I want to create a syntax file for my favorite editor, how do I get a list of all NSIS commands

Run makensis.exe /CMDHELP to get a list of available commands. The nsExec example does this so you can just copy of the install log using the context menu. The same list is available in Source\tokens.cpp. The list of variables is in Source\build.cpp on the top.

### InstallDir doesn't work

Make sure InstallDirRegKey isn't setting \$INSTDIR. InstallDir only sets the default value of \$INSTDIR, in case no other values can be found. The priority of \$INSTDIR values, from highest to lowest, is as follows:

1.  Value passed on command line with /D
2.  Value read from registry key specified by InstallDirRegKey
3.  Value specified by InstallDir

### Macro vs Function

*Author: Animaether* Macros and Functions in NSIS are powerful tools to help make coding your installer easier and more flexible. They can also be very powerful tools, allowing you to extend the NSIS scripting language to an extent - [LogicLib](../Pages/LogicLib/README.md) is a great example of this.MACROS ARE PREDEFINED DIRECTIVES.

#### Definitions

##### Macros

From the NSIS help file: "Macros are used to insert code at compile time, depending on defines and using the values of the defines. The macro's commands are inserted at compile time. This allows you to write general code only once and use it a lot of times but with few changes."

If you need to use macros please make sure you create a nsh file and it's saved into your `Include` folder. Your script has to include the nsh file where the macro is defined. Of course, please make sure output file is defined. [Please see example](https://picasaweb.google.com/lh/photo/eFxWMVTCTAe7Hj9a18KJ2w?feat=directlink)

If you are new to macros in any scripting language, then this may sound a bit confusing. Let's go through a few examples to show what the above means.

###### "Macros are used to insert code at compile time"

What this means is that the code you define in a macro will simply be inserted at the location of your [`!insertmacro`](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/!insertmacro), as if copy/pasted, when you compile your installer script.

<small>Example 1.1.1</small>

```nsis
!macro Hello
	DetailPrint "Hello world"
!macroend

Section Test
	!insertmacro Hello
SectionEnd
```

Could be seen as just:

<small>Example 1.1.2</small>

```nsis
Section Test
	DetailPrint "Hello world"
SectionEnd
```

The above is obviously just a simple example with a single line and really wouldn't be a good use of macros. But if you have multiple lines of code that you may have to use over and over again, it may be a good idea to start using a macro for it; it allows you to just make the any changes once in the macro, and it will automatically be changed anywhere you insert it. It also just makes your code look a lot cleaner (a single `!insertmacro` line vs perhaps a dozen lines) which makes it a lot easier to follow and edit.

###### "depending on defines and using the values of the defines"

That bit is most likely to sound confusing, but gets a little more clear once you read the definition of macros in another section of the NSIS help:

###### "macro definitions can have one or more parameters defined. The parameters may be accessed the same way a !define would (e.g. \${PARMNAME}) from inside the macro."

If you are familiar with scripting in other languages, this may sound familiar to you, except in the context of functions - but please do not mix this up with Functions as they exist in the NSIS language.. we'll get to those later.

What the above means is that you can have a macro take parameters, or arguments, and use those within the macro:

<small>Example 1.1.3</small>

```nsis
!macro Hello What
	DetailPrint "Hello ${What}"
!macroend

Section Test
	!insertmacro Hello "World"
	!insertmacro Hello "Tree"
	!insertmacro Hello "Flower"
SectionEnd
```

Could be seen as just:

<small>Example 1.1.4</small>

```nsis
Section Test
	DetailPrint "Hello World"
	DetailPrint "Hello Tree"
	DetailPrint "Hello Flower"
SectionEnd
```

However, you only needed a single macro definition to get these three different results. Let's take a more complex example, straight from the NSIS Help. In NSIS, a Function can only be specified as being for the Installer, or the Uninstaller (prefixed by "un."). The reason for this is that it allows the compiler to make a smaller Uninstaller if it does not need the Installer's functions, and vice-versa. However, sometimes you may have a function that both the Installer and the Uninstaller require. You could then code the Function twice:

<small>Example 1.1.5</small>

```nsis
Function SomeFunc
	; Lots of code here
FunctionEnd

Function un.SomeFunc
	; Lots of code here
FunctionEnd
```

However, as it should be apparent, if there's lots of code involved you have two separate areas where you have to make code changes, your code looks less clean, etc.

With the use of macros, this can easily be resolved by writing a macro around the function that simply adds the "un." prefix when requested:

<small>Example 1.1.6</small>

```nsis
!macro SomeFunc un
	Function ${un}SomeFunc
		; lots of code here
	FunctionEnd
!macroend

!insertmacro SomeFunc ""
!insertmacro SomeFunc "un."
```

The above will then be written out as example 1.1.5, but now you only have a single portion of code to maintain.

For more information on this specific topic, see: [Sharing functions between Installer and Uninstaller](../Examples/Sharing%20functions%20between%20Installer%20and%20Uninstaller/README.md)

##### Functions

Let's start again with what the NSIS Help file says on them:

"Functions are similar to Sections in that they contain zero or more instructions."

Let's try a different definition. Functions are like macros, except that the code does -not- actually get inserted or copy/pasted, if you will, when compiling. The compiled code only exists just once in your final installer.

A Function use equivalent to the Macro example 1.1.1 would be:

<small>Example 1.2.1</small>

```nsis
Function Hello
	DetailPrint "Hello world"
FunctionEnd

Section Test
	Call Hello
SectionEnd
```

You also cannot pass parameters/arguments to Functions as easily as you can with Macros. I.e. the following is NOT a valid code equivalent of Example 1.1.3:

<small>Example: 1.2.2</small>

```nsis
Function Hello What
	DetailPrint "Hello ${What}"
FunctionEnd

Section Test
	Call Hello "World"
	Call Hello "Tree"
	Call Hello "Flower"
SectionEnd
```

You could, of course, try to take a page out of the earlier installer/uninstaller book and wrap the function in a macro:

<small>Example 1.2.3</small>

```nsis
!macro Hello What
	Function Hello
		DetailPrint "Hello ${What}"
	FunctionEnd
!macroend

Section Test
	!insertmacro Hello "World"
SectionEnd
```

But this is -also- invalid code, as the code would end up having a Function definition within a section, which is not allowed:

<small>Example 1.2.4</small>

```nsis
Section Test
	Function Hello
		DetailPrint "Hello ${What}"
	FunctionEnd
SectionEnd
```

(even if Function definitions were allowed within Sections, keep in mind that you would have more than a single Function named "Hello" - which is also not allowed)

Instead, passing parameters/arguments to Functions is typically done through variables...

<small>Example 1.2.5</small>

```nsis
Var myVar

Function Hello
	DetailPrint "Hello $myVar"
FunctionEnd

Section Test
	StrCpy $myVar "World"
	Call Hello
SectionEnd
```

... or, more commonly, the stack (to save memory used by variables)

<small>Example 1.2.6</small> SectionEnd \</highlight-nsis\>

Which ends up acting as (but please note that the code is not actually inserted as such!):

<small>Example 1.2.7</small>

```nsis
Section Test
	Push "World"
	; At this point, the stack looks like the following (top is left, bottom is right)
	; :: "World" -rest of the stack, if anything-
	Exch $0
	; At this point the old value of $0 is now at the top of the stack, while "World" is copied into variable $0
	; :: old$0 -rest of the stack, if anything-
	DetailPrint "Hello $0"
	Pop $0
	; At this point the old value of $0 is restored, and the stack just looks like the following:
	; :: -rest of the stack, if anything-
SectionEnd
```

Functions can either clear the stack relevant to the function, as in the above, or they can leave an item on the stack for use after the function.

<small>Example 1.2.8</small>

```nsis
Function isDir
	Exch $0
	IfFileExists "$0\*.*" _dir _notdir

	_dir:
	StrCpy $0 "true"
	Return

	_notdir:
	StrCpy $0 "false"
FunctionEnd

Section Test
	Push "some path on your drive"
	Call isDir
	Pop $0
SectionEnd
```

Where in the above code, after the call to "isDir", `$0` contains "true" if the path was a directory, and "false" if not.

#### Hybrid

Mainly because of the fact that you can't easily pass parameters to Functions, many users adopt a hybrid approach employing both macros -and- functions, and a little bit of a [`!define`](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/!define) (a `!define` just allows you to say that e.g. "NSIS" means "Nullsoft Scriptable Install System" without having to write out as much).

<small>Example 2.1</small>

```nsis
!define writeFile "!insertmacro writeFile"

!macro writeFile File String
	Push "${String}"
	Push "${File}"
	Call writeFile
!macroend

Function writeFile
	; Stack: <file> <string>
	ClearErrors
	; Notice we are preserving registers $0, $1 and $2
	Exch $0 ; Stack: $0 <string>
	Exch ; Stack: <string> $0
	Exch $1 ; Stack: $1 $0
	Push $2 ; Stack: $2 $1 $0
	; $0 = file
	; $1 = string
	FileOpen $2 "$0" "a"
	FileSeek $2 0 END
	FileWrite $2 "$1"
	FileClose $2
	Pop $2 ; Stack: $1 $0
	Pop $1 ; Stack: $0
	Pop $0 ; Stack: -empty-
FunctionEnd

Section Test
	${writeFile} "$TEMP\a_log_file.txt" "A log entry"
SectionEnd
```

As you can see, this allows you to combine the best of both worlds by reducing code redundancy both in your installation script -and- in the compiled installer and allowing you to 'pass' parameters/arguments to a function by using a macro as an intermediate. And in the end, your code looks even cleaner.

#### Caveats - or Pros/Cons

Now you might think that macros and functions rather look the same - when should you use which? That all depends on your needs/desires for the most part. However, there are certainly pros/cons to both.

As pointed in the definitions already, there are some immediately obvious advantages over each other:

**Macros**

- \+ easier follow (the code simply gets copy/pasted)
- \+ can easily pass parameters / arguments
- \- code gets duplicated in the compiled result

Note that the code duplication is marginal (the files you are installing are typically much larger than the base installer code), and with compression it becomes even less of an issue.

**Functions**

- \+ code does not get duplicated in the compiled result
- \- cannot easily pass parameters / arguments
- \- a bit less easy to follow

(The Hybrid approach pretty much eliminates the parameter/argument passing con of Functions)

However, there are also some less obvious Pros/Cons. For example, Macros are faster to execute than Functions, as there are no opcodes for calling/returning required in the installer. However, this is also marginal and even on older hardware negligible.

Also, code in Functions is not taken into account in the Progress bar, only code in Sections. Depending on what you want to reflect to the user, you may want to move some code into Functions or on the contrary move back code from functions into macros inside Sections.

More intricate Pros/Cons are described in the next sections.

##### Macros

###### labels

As a Macro literally gets inserted, or copy/pasted, into your code when compiling you may find yourself running into an issue of duplicating labels:

<small>Example 3.1.1</small>

```nsis
!macro LoopThreeTimes
	StrCpy $0 0

	loop:
	IntOp $0 $0 + 1
	IntCmp $0 3 end
	Goto loop

	end:
!macroend

Section Test
	IfFileExists "$TEMP\install.log" end
	!insertmacro LoopThreeTimes

	end:
SectionEnd
```

The above could be read as:

<small>Example 3.1.2</small>

```nsis
Section Test
	IfFileExists "$TEMP\install.log" end
	StrCpy $0 0

	loop:
	IntOp $0 $0 + 1
	IntCmp $0 3 end
	Goto loop

	end:
	end:
SectionEnd
```

And the problem should be clear - there are now two labels named "end", which is not allowed. You could rename your labels in your macros to be supposedly unique - in example 3.1.1 you could call them "LoopThreeTimes_loop" and "LoopThreeTimes_end". But what if you use the macro more than once in the same section?

<small>Example 3.1.3</small>

```nsis
Section Test
	IfFileExists "$TEMP\install.log" end
	StrCpy $0 0

	loop:
	IntOp $0 $0 + 1
	IntCmp $0 3 LoopThreeTimes_end
	Goto loop

	LoopThreeTimes_end:
	StrCpy $0 0

	loop:
	IntOp $0 $0 + 1
	IntCmp $0 3 LoopThreeTimes_end
	Goto loop

	LoopThreeTimes_end:
	end:
SectionEnd
```

You then again get a duplicate label name. A common way to prevent this is to actually make the label names unique for each time the macro is inserted. You can do this by adding a line number that is first defined to the label;

<small>Example 3.1.3</small>

```nsis
!macro LoopThreeTimes
	!define ID ${}
	StrCpy $0 0

	loop_${ID}:
	IntOp $0 $0 + 1
	IntCmp $0 3 end_${ID}
	Goto loop_${ID}

	end_${ID}:
	!undef ID
!macroend

Section Test
	IfFileExists "$TEMP\install.log" end
	!insertmacro LoopThreeTimes

	end:
SectionEnd
```

Which would then end up as (presuming the line number the !define was on was 55): <small>Example 3.1.4</small>

```nsis
Section Test
	IfFileExists "$TEMP\install.log" end
	StrCpy $0 0

	loop_55:
	IntOp $0 $0 + 1
	IntCmp $0 3 end_55
	Goto loop_55

	end_55:
	end:
SectionEnd
```

You can read more about this in: [Tutorial: Using labels in macro's](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Tutorial:_Using_labels_in_macro's)

Although this is a reasonably minor Con, given the easy workaround, it should be clear that Functions do not suffer from any issues with labels at all.

##### Functions

###### File command

When you use a Macro, the code gets inserted or copy/pasted if you will into the area of use. This becomes especially important when you use the File command. Consider the following two examples:

<small>Example 3.2.1 - Macro</small>

```nsis
!macro InstallFilesTo Path Filespec
	SetOutPath "${Path}"
	File "${Filespec}"
!macroend

Section Test
	!insertmacro InstallFilesTo "$INSTDIR" "data\*.*"
SectionEnd
```

<small>Example 3.2.2 - Function</small>

```nsis
Function InstallFilesTo
	Exch $0
	Exch
	Exch $1
	SetOutPath "$1"
	# File "$0" ; Does not work!
	Pop $1
	Pop $0
FunctionEnd

Section Test
	Push "data\*.*"
	Push "$INSTDIR"
	Call InstallFilesTo
SectionEnd
```

<del>The two perform exactly the same job, namely installing all files in the installer source's "data" sub-folder to the installation folder.

The big difference is that with the Macro variant, the size of the files can directly be added to the Section. Which means that your installer will correctly report the amount of free space required on the drive, and the "SectionGetSize" command will work correctly.

With the Function variant, the compiler doesn't know to figure this out, and the required space is not calculated correctly, nor does "SectionGetSize" work correctly.

A workaround for this would be to use "SectionSetSize" where appropriate, but it does mean that you would need to know the size of the files -before- you use "SectionSetSize", which would have to be handled by a separate NSIS script, or some cheating by extracting the file before actually installing, getting the file size, and then moving it or deleting it when installing/not installing. In other words, there is no easy/proper workaround for it. </del>

#### Conclusion

Although Macros and Functions are very similar beasts, each has its strengths and weaknesses, and certainly things to look out for. In general, however, you can follow these guidelines:

- if you're not using the code more than once and it's just a single line or a few lines, don't bother using either a Macro or a Function.
- if you're not using the code more than once, but it's a good number of lines and is really a procedure that you want to easily be able to maintain or is otherwise just clogging up the view of the surrounding code, consider putting it into a Macro.
- if you're using non-trivial code more than once, always consider putting it into a Macro or Function
- if it's a lot of code (many, many lines), consider using a Function rather than a Macro
- if it's code that gets used only once in the installer -and- only once in the uninstaller, consider using a macro rather than a function, as this saves un.Function hassles
- if you need to use the File command, consider using a Macro rather than a Function - or, if possible, re-think the process to keep the File command outside of the Function.
- if you don't want to fuss around with labels, consider using a Function rather than a Macro - or consider using the work-around which is really quite painless.
- consider setting up a !define for your Macros to make the code cleaner
- consider using the Hybrid approach whenever you decided to go with a Function but need to pass parameters/arguments

### Shortcuts removal fails on Windows Vista

Windows Vista and Windows 7 automatically identify installer executables, including NSIS installers, and ask the user permission to run them with elevated privileges. Automatic detection, however, comes with the price of automatic backward compatibility tricks. One of which is automatic relocation of shortcuts created in the Start Menu to the All Users' Start Menu.

To workaround this, use the new [RequestExecutionLevel](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/RequestExecutionLevel) command or create the shortcuts in All Users' folders in the first place, using [SetShellVarContext](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Reference/SetShellVarContext).

```nsis
OutFile vista.exe
Name Vista

RequestExecutionLevel user

Section
	CreateDirectory "$SMPROGRAMS\Vista Test"
	CreateShortcut "$SMPROGRAMS\Vista Test\hello.lnk" $WINDIR\notepad.exe
	WriteUninstaller $EXEDIR\uninst.exe
SectionEnd

Section uninstall
	Delete "$SMPROGRAMS\Vista Test\hello.lnk"
	RMDir "$SMPROGRAMS\Vista Test"
SectionEnd
```

```nsis
OutFile vista.exe
Name Vista

RequestExecutionLevel admin # NOTE: You still need to check user rights with UserInfo!

Function .onInit
	# TODO: call UserInfo plugin to make sure user is admin
FunctionEnd

Section
	SetShellVarContext all
	CreateDirectory "$SMPROGRAMS\Vista Test"
	CreateShortcut "$SMPROGRAMS\Vista Test\hello.lnk" $WINDIR\notepad.exe
	WriteUninstaller $EXEDIR\uninst.exe
SectionEnd

Section uninstall
	SetShellVarContext all
	Delete "$SMPROGRAMS\Vista Test\hello.lnk"
	RMDir "$SMPROGRAMS\Vista Test"
SectionEnd
```

### Skipping Pages

To skip a built-in page, use Abort in the pre callback function. To skip a custom page, simply don't call the plug-in that shows the page, or use Abort in custom page function.

To define a pre callback function, use the Page command. For example:

```nsis
Name skip
OutFile skip.exe

InstallDir $TEMP

Page license
Page custom customPage
Page components
Page directory dirPre
Page instfiles

Section
SectionEnd

Function customPage
	MessageBox MB_YESNO "Skip custom page?" IDNO noskip
	Abort

	noskip:
	StartMenu::Select "This is a custom page"
	Pop $0
FunctionEnd

Function dirPre
	MessageBox MB_YESNO "Skip directory page?" IDNO noskip
	Abort

	noskip:
FunctionEnd
```

When using the Modern UI, use the MUI_PAGE_CUSTOMFUNCTION_PRE define. For example:

```nsis
!include "MUI2.nsh"

Name skip
OutFile skip.exe

InstallDir $TEMP

!insertmacro MUI_PAGE_LICENSE "${NSISDIR}\license.txt"
!insertmacro MUI_PAGE_COMPONENTS
!define MUI_PAGE_CUSTOMFUNCTION_PRE dirPre
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES

!insertmacro MUI_LANGUAGE "English"

Section "Main Section" SECTION1
	...
SectionEnd

Function dirPre
	${Unless} ${SectionIsSelected} ${SECTION1}
		Abort
	${EndUnless}
FunctionEnd
```

### What is the best way to upgrade a (system) DLL file?

Since NSIS 2.01, a new library installation system is included with NSIS. See [appendix B of the Users Manual](https://web.archive.org/web/2026/http://nsis.sf.net/Docs/AppendixB.html) for details.

### When I use ExecWait uninstaller.exe it doesn't wait for the uninstaller?

The NSIS uninstaller copies itself to the temporary directory, runs the temporary uninstaller created and then exits. This is done so it will be able to delete itself.

You can disable this system using the following command line parameter:

```nsis
ExecWait '"$INSTDIR\uninstall.exe" _?=$INSTDIR'
```

You will, of course, have to replace uninstall.exe with the name of your uninstaller.

### When I use ExecWait, it doesn't wait?

Some installers, including the [NSIS uninstaller](Readme.md#when-i-use-execwait-uninstallerexe-it-doesnt-wait-for-the-uninstaller), extract another executable, execute it and immediately exit. ExecWait waits only for the first installer, but since that installer exits after executing the sub-installer, ExecWait can't wait on the sub-installer. The result is an executed installer which ExecWait doesn't wait for.

To get around this problem, the executed installer must be told to wait for the sub-installer or simply do the work itself. That can usually be done using some command line switches. For example, passing /SMS on the command line of InstallShield installers disables this behavior.

A very extensive list of available command line switches for common installers is available from [Unattended](http://unattended.sourceforge.net/installers.php).

Within a Windows batch file, to wait for the installer to complete, use the start command with the /wait flag: eg, "start /wait installer.exe"

**See also:**

- [When I use ExecWait uninstaller.exe it doesn't wait for the uninstaller](Readme.md#when-i-use-execwait-uninstallerexe-it-doesnt-wait-for-the-uninstaller)
- <http://unattended.sourceforge.net/installers.php>

### Where can I get a list of Windows Messages?

<http://wiki.winehq.org/List_Of_Windows_Messages> (includes hex & dec values for each message)

See \${NSISDIR}\Include\WinMessages.nsh for NSIS's implementation. If you are using the MUI, you don't need to include WinMessages.nsh -- MUI.nsh will include it for you.

### Why doesn't the uninstaller remove my shortcuts for all users?

When you have used "SetShellVarContext all" in an installer section, you have to set it before removing the shortcuts in the uninstaller section too.

## Wiki FAQ

Wiki related questions & answers.

### Starting a new page

To start a new page, simply type the new page's soon-to-be URL, and edit the empty page. For testing purpose, use the [sandbox](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NSIS_Wiki:Sandbox). For more information about creating new pages, see the help.

### Uploading files

Files, up to 100kb, can be uploaded using the upload page.

Linking to the new upload is done using the \<attach\> tag. For example, the following:

```xml
<attach>Nopey.zip</attach>
```

would result in:

[Nopey.zip](../../public/images/0/06/Nopey.zip)

---

Source: [FAQ](https://nsis.sourceforge.io/Category:FAQ) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Category:FAQ))
