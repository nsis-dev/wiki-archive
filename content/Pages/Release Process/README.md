# Release Process

This page describes the steps required for a new release of NSIS. The whole process should take no longer than a few hours, mostly depending on the amount of changes in this release and prior testing. A lot of it is scripted to make the process faster and less error prone.

Ideally, a new release should be made every month to keep our users engaged and promote feedback ([release early, release often](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Wikipedia:Release_early,_release_often)).

## Releasing

1.  Verify with other developers that SVN trunk is stable
2.  Decide weather this is a beta release or normal release
    - Big changes that require a lot of user testing should be alpha/beta
3.  Update [Docs\src\history.but](http://nsis.svn.sourceforge.net/viewvc/nsis/NSIS/trunk/Docs/src/history.but) with a list of changes for the new version
    - Follow the pattern of previous release
    - Get change list from SVN log
    - Divide changes into these categories:
      - Major Changes - new features and high visibility issues
      - Minor Changes - fixes for low-visibility issues
      - Translations
      - Build System
      - Utilities and Plug-ins
      - Modern UI
    - Add release notes, if applicable
      - New big features
      - Breaks in backward compatibility
      - Critical fixes
4.  Build a dummy release (`scons dist-installer`) and test it thoroughly
    - Verify all the new features are working
    - Verify all fixed issues are really gone
    - Test as much functionality as possible on every supported platform
      - Windows 95, Windows 98, Windows ME, Windows NT, Windows 2000, Windows XP, Windows Vista, Windows 7, Windows 8
      - The more service packs, the better
      - Test at least running nsis-x.xx-setup.exe on every version of Windows and building a few example installers
    - Think again of any other tests that might be useful based on what changed, as we don't have high coverage of automatic tests
5.  Run [Scripts\release.py](http://nsis.svn.sourceforge.net/viewvc/nsis/NSIS/trunk/Scripts/release.py?revision=HEAD&view=markup)
    - Prepare Scripts\release.conf
      - Update all the values under \[version\]
      - For first time users
        - Copy the template from release.py
        - Copy 7zatarbz2.bat template from release.py and update the paths in it
        - Fix all paths to SVN, plink, etc.
    - Run release.py
      - Follow the instructions of the script
      - After all the files are created, test them one more time
      - Once instructed, go to SourceForge and create a release there
        - SourceForge changes how this is done from time to time
        - Whatever changes, this should always be somewhere in the Project Admin page
        - Folder structure should be one per major version (2.x, 3.x, etc.) and another for its pre-release stage (2.0\[ab\]x, 3.0a0, etc.)
        - Attach the automatically uploaded files to the release
        - Copy the release notes and change log into the release
        - Download back the files and verify they're not corrupt and the installer is still working
          - Some formatting may be required
          - `html2text -nobs` might help
6.  Compile and run RegRestore.nsi to fix your local NSIS installation
7.  Update version in [update.php](http://nsis.svn.sourceforge.net/viewvc/nsis/nsisweb/trunk/update.php?revision=HEAD&view=markup) in the nsisweb repository
    - Don't forget to commit to SVN
    - Update it on SourceForge SSH shell under `/home/project-web/nsis/htdocs/update.php`
    - This is what MakeNSISw uses to check for updates
8.  Notify the world
    - [Forums](http://forums.winamp.com/forumdisplay.php?forumid=65)
    - [IRC](../Community/README.md#irc-channel)

## release.py

The automatic part of this process is contained in [Scripts\release.py](http://nsis.svn.sourceforge.net/viewvc/nsis/NSIS/trunk/Scripts/release.py?revision=HEAD&view=markup). It is responsible for:

- Running all of our tests (not too many of those)
- Verify all files have the correct EOL (native or \r\n)
- Updating and committing [Menu\images\header.gif](http://nsis.svn.sourceforge.net/viewvc/nsis/NSIS/trunk/Menu/images/header.gif?revision=HEAD&view=markup) based on [Menu\images\header-notext.gif](http://nsis.svn.sourceforge.net/viewvc/nsis/NSIS/trunk/Menu/images/header-notext.gif?revision=HEAD&view=markup)
- Testing generated installer it installs all the required files by comparing with `scons install`
- Creating a SVN [tag](http://nsis.svn.sourceforge.net/viewvc/nsis/NSIS/tags/)
- Exporting a clean source tree from SVN
- Creating a source tar.bz2
  - Generating ChangeLog file from history.but
- Building nsis-x.xx-setup.exe
- Creating special builds (8192 strings, log)
- Uploading files to SourceForge
- Prompt for a manual release (no SourceForge API for that at the time script was created)
- Update our Wiki templates to reflect new version ([Template:NSISVersion](http://nsis.sourceforge.net/Template:NSISVersion) and [Template:NSISReleaseDate](http://nsis.sourceforge.net/Template:NSISReleaseDate) that are used throughout the Wiki)

All operations and their results are logged in the Scripts folder. A new log is created for each release.

## To Do

1.  Way more tests to assure quality releases

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Release_Process) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Release_Process)
