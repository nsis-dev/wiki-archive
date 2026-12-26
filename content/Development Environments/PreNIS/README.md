# PreNIS

*Author: Joe Cincotta*

## PreNIS PreProcessor for NSIS

[PreNIS Project Page](http://www.pixolut.com/prenis)

At Pixolüt we have been developing apps using .Net for a while. We generally use NSIS for packaging every kind of release. We found that we can reliably deploy server-based applications using NSIS too which can be a real time saver over silly and unreliable ftp deployment.

The real problem with server based deployments (and some normal apps too) is that the application contains hundreds of dependant files in many subdirectories and tracking which files are active and which are no longer in the project is a massive waste of time duplicating what is essentially already in the .Net project file.

Another thing which can be annoying when developing applications is updating version numbers between the assembly.cs and the NSIS script.

Wouldn't it be great to be able to use the .Net project files to dynamically create the NSI file whilst having all the power and features of NSIS? Well, with PreNIS you can. PreNIS provides a simple set of macro tags which will expand out and repeat for all folders or files specified and create a new NSI file which contains all correct files in the project. There are also commands for inserting version information and other things in the final NSIS script.

Read the docs on the home page for more info. The latest version (1.1) supports Visual Studio 2003 project files and Visual Studio 2005 project files with C# or VB.Net.

Update: PreNIS is now on SourceForge with all source code in SVN. See link below.

Update: PreNIS now has its own [Knowledge Base](http://www.pixolut.com/kb.aspx). Contributions from use in the field is always welcome.

Update: Version 1.1 Released on 10/19/2007 at [PreNIS project on SourceForge](http://www.sf.net/projects/prenis). The latest release includes more powerful control over how scripts operate with including DLL files and also allow more freedom when writing scripts (not so fussy).

Update: Version 1.2 Released on 11/27/2007 at [PreNIS project on SourceForge](http://www.sf.net/projects/prenis). Supports Visual Studio 2008.

Update: There is now a set of [nAnt](http://sourceforge.net/projects/nant) includes for using PreNIS in the build pipeline from Pixolut which can be found [here](http://blog.pixolut.com/2007/11/28/essential-nant-utilities-from-pixolut/)...

## See also

- [Pixolüt Industries Website](http://www.pixolut.com)
- [PreNIS Project Page](http://www.pixolut.com/prenis)
- [PreNIS Source Forge Project](http://sourceforge.net/projects/prenis)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/PreNIS) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/PreNIS)
