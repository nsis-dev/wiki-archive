# Removing MSI packages with MSI related functions

*Author: MathiasSimmack*

## Description

This is an extension to [Uninstalling a previous MSI (Windows installer package)](../../Other%20Products%20Version%20Detection%20Functions/Uninstalling%20a%20previous%20MSI/README.md). It's another version to remove an installed MSI product. I wrote a simple function and a few symbols:

## How To Use

What you need is the ProductID (ProductCode) of your previous MSI installation. Send it onto the stack and call the function

```nsis
Push "{48E5A72D-whatever-xxxx}"
call CallMsiDeinstaller
```

## The Function

```nsis
!define OLDVERSIONWARNING \
  "An older version of $(^Name) was found on your system. It is recommended that you uninstall the old version before installing the new version.$\r$\n$\r$\nDo you want to uninstall the old version of $(^Name)?"
!define OLDVERSIONREMOVEERROR \
  "A problem was encountered while removing the old version of $(^Name). Please uninstall it manually using Programs and Features in Control Panel."


!define INSTALLSTATE_DEFAULT "5"
!define INSTALLLEVEL_MAXIMUM "0xFFFF"
!define INSTALLSTATE_ABSENT "2"
!define ERROR_SUCCESS "0"


Function CallMsiDeinstaller
  Pop $R0

  System::Call "msi::MsiQueryProductStateA(t '$R0') i.r0"
  StrCmp $0 "${INSTALLSTATE_DEFAULT}" 0 Done

  MessageBox MB_YESNO|MB_ICONQUESTION "${OLDVERSIONWARNING}" \
  IDNO BreakMe

  System::Call "msi::MsiConfigureProductA(t '$R0', \
    i ${INSTALLLEVEL_MAXIMUM}, i ${INSTALLSTATE_ABSENT}) i.r0"
  StrCmp $0 ${ERROR_SUCCESS} Done

    MessageBox MB_OK|MB_ICONEXCLAMATION \
    "${OLDVERSIONREMOVEERROR}"

  BreakMe:
    Abort

  Done:
FunctionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Removing_MSI_packages_with_MSI_related_functions) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Removing_MSI_packages_with_MSI_related_functions)
