# Simple tutorials

*Author: eldri005*

## NSIS Setup

If this page is your first experience of NSIS, you will need the [NSIS compiler](../../Pages/Download/README.md) to transform the following scripts, and any others you create, into functioning installers. You can use the NSIS Menu and under the Compiler section click <i>Compile NSI scripts</i> to start MakeNSISW.

The makensisw.exe in the NSIS installation folder is the actual compiler. It has a graphical front end that explains three ways to load scripts, so it's very easy to use. Once you have installed NSIS, to create an installer, copy a script into a text editor, save the file with a .nsi extension, and load the file into the makensisw compiler.

## The bare minimum

```nsis
# name the installer
OutFile "Installer.exe"

# default section start; every NSIS script has at least one section.
Section

# default section end
SectionEnd
```

## Simple hello world - popup box

This hello world script will create a popup box with the words "hello world" in it and an "OK" button, when the installer is run

```nsis
# set the name of the installer
Outfile "hello world.exe"

# create a default section.
Section

# create a popup box, with an OK button and the text "Hello world!"
MessageBox MB_OK "Hello world!"

SectionEnd 
```

## Simple hello world - writing text to a file

This hello world script will write "hello world" to a text file when the installer is run

```nsis
# declare name of installer file
Outfile "hello world.exe"

# open section
Section

# create a popup box, with an OK button and some text
MessageBox MB_OK "Now We are Creating Hello_world.txt at Desktop!"

/* open an output file called "Hello_world.txt", 
on the desktop in write mode. This file does not need to exist 
before script is compiled and run */

FileOpen $0 "$DESKTOP\Hello_world.txt" w

# write the string "hello world!" to the output file
FileWrite $0 "hello world!"

# close the file
FileClose $0
# Show Success message.
MessageBox MB_OK "Hello_world.txt has been created successfully at Desktop!"


# end the section
SectionEnd 
```

## Simply install a file

This installer script will copy the file "test.txt" to the installation directory. First, create the test.txt file in the same directory as the installer script below then compile the installer script. If the installer script is on the Desktop, delete the test.txt file before running the compiled installer. Running the simple installer installs the test.txt file to the Desktop.

```nsis
# define the name of the installer
Outfile "simple installer.exe"

# define the directory to install to, the desktop in this case as specified  
# by the predefined $DESKTOP variable
InstallDir $DESKTOP

# default section
Section

# define the output path for this file
SetOutPath $INSTDIR

# define what to install and place it in the output path
File test.txt

SectionEnd 
```

## Install a file and create an uninstaller to remove it

This script will do the following: create an installer named "installer.exe"; install a file named "test.txt" to the desktop; create an uninstaller named "uninstaller.exe" on the desktop. The uninstaller will remove itself and the installed text file.

```nsis
# define installer name
OutFile "installer.exe"

# set desktop as install directory
InstallDir $DESKTOP

# default section start
Section

# define output path
SetOutPath $INSTDIR

# specify file to go in output path
File test.txt

# define uninstaller name
WriteUninstaller $INSTDIR\uninstaller.exe


#-------
# default section end
SectionEnd

# create a section to define what the uninstaller does.
# the section will always be named "Uninstall"
Section "Uninstall"

# Delete installed file
Delete $INSTDIR\test.txt

# Delete the uninstaller
Delete $INSTDIR\uninstaller.exe

# Delete the directory
RMDir $INSTDIR
SectionEnd
```

## Simply create a start menu item

This installer creates a start menu item, nothing more

```nsis
# Name the installer
OutFile "installer.exe"

# default section
Section

    # create a shortcut named "new shortcut" in the start menu programs directory
    # presently, the new shortcut doesn't call anything (the second field is blank)
    CreateShortcut "$SMPROGRAMS\new shortcut.lnk" ""

    # to delete shortcut, go to start menu directory and manually delete it

# default sec end
SectionEnd
```

## Simple installer and uninstaller with start menu item

This installer will do the following: create an installer named "installer.exe"; an uninstaller on the desktop; a shortcut in the start menu that points to the uninstaller.

```nsis
# define name of installer
OutFile "installer.exe"

# define installation directory
InstallDir $DESKTOP

# For removing Start Menu shortcut in Windows 7
RequestExecutionLevel user

# start default section
Section
   
    # set the installation directory as the destination for the following actions
    SetOutPath $INSTDIR
   
    # create the uninstaller
    WriteUninstaller "$INSTDIR\uninstall.exe"
   
    # create a shortcut named "new shortcut" in the start menu programs directory
    # point the new shortcut at the program uninstaller
    CreateShortcut "$SMPROGRAMS\new shortcut.lnk" "$INSTDIR\uninstall.exe"
SectionEnd

# uninstaller section start
Section "uninstall"
   
    # Remove the link from the start menu
    Delete "$SMPROGRAMS\new shortcut.lnk"

    # Delete the uninstaller
    Delete $INSTDIR\uninstaller.exe

    RMDir $INSTDIR
# uninstaller section end
SectionEnd
```

## Simply get current version of Java Runtime Environment

This installer just checks the value of the CurrentVersion string for the JRE in the local machine registry using [readRegStr](http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.2.12). If the result is blank, the JRE is probably not installed.

```nsis
# name the installer
OutFile "installer.exe"

#default section start
Section

    # read the value from the registry into the $0 register
    ReadRegStr $0 HKLM "SOFTWARE\JavaSoft\Java Runtime Environment" CurrentVersion
    
    # print the results in a popup message box
    MessageBox MB_OK "version: $0"

# default section end
SectionEnd
```

## Check if user is administrator

Sometimes, it's necessary to check if an installer's user has administrative privileges. This simple script checks for that using the "UserInfo" plugin. There's a more sophisticated alternative at <http://forums.winamp.com/showthread.php?threadid=195020>, but this method seems to work fine. Another example of UserInfo can be found in the NSIS installation directory under \Examples\UserInfo\UserInfo.nsi.

```nsis
# name installer
OutFile "installer.exe"

# default section start
Section
   
    # call UserInfo plugin to get user info.  The plugin puts the result in the stack
    UserInfo::GetAccountType
   
    # pop the result from the stack into $0
    Pop $0
   
    # compare the result with the string "Admin" to see if the user is admin.
    # If match, jump 3 lines down.
    StrCmp $0 "Admin" +3
   
    # if there is not a match, print message and return
    MessageBox MB_OK "not admin: $0"
    Return
   
    # otherwise, confirm and return
    MessageBox MB_OK "is admin"
   
# default section end
SectionEnd 
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Simple_tutorials) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Simple_tutorials)
