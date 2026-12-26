# WmiInspector plug-in

*Author: L0k1*

## Links

Download:\
[WmiInspector.zip](../../../public/images/6/65/WmiInspector.zip)

[Forum thread](http://forums.winamp.com/showthread.php?s=&threadid=291072)

## Description

This plugin sends request to the system using MS WMI API and returns the value on the stack. Plugin first returns "OK" if successfull, "error" if failed then the requested value or the error description.

*Rem: An empty string might be returned as a result for the requested value. This doesn't mean that an error occurs but that there's not information for this value. See Antivirus exemple.*

## Command line

Plug-in DLL functions (entry points): Request, OS, OSVersion, FullOS, AntiVirus, FireWall, CPU, Resolution, SQLVersion, FullSQLVersion

### Request DLL Function

```nsis
WmiInspector::Request DomainName TableName ValueName
```

If successful, this call returns "OK" string and value, "error" and error description string otherwise.

### OS DLL Function

```nsis
WmiInspector::OS
```

If successful, this call returns "OK" string and OS caption, "error" and error description string otherwise.

This function is equivalent to ***WmiInspector::Request "CIMV2" "Win32_OperatingSystem" "Caption"***.

### OSVersion DLL Function

```nsis
WmiInspector::OSVersion
```

If successful, this call returns "OK" string and OS version number, "error" and error description string otherwise.

This function is equivalent to ***WmiInspector::Request "CIMV2" "Win32_OperatingSystem" "Version"***.

### FullOS DLL Function

```nsis
WmiInspector::FullOS
```

If successful, this call returns "OK" string and full OS informations (including version number and service pack), "error" and error description string otherwise.

This function is a combination of several ***WmiInspector::Request "CIMV2" "Win32_OperatingSystem" "Xxx"*** calls.

### UserName DLL Function

```nsis
WmiInspector::UserName
```

If successful, this call returns "OK" string and current logged user name, "error" and error description string otherwise.

This function is equivalent to ***WmiInspector::Request "CIMV2" "Win32_ComputerSystem" "UserName"***.

### ShortUserName DLL Function

```nsis
WmiInspector::ShortUserName
```

If successful, this call returns "OK" string and current logged user name (without path), "error" and error description string otherwise.

This function is a combination of operation and can't be executed with **'WmiInspector::Request**''.

### UserSID DLL Function

```nsis
WmiInspector::UserSID "name_of_the_user"
```

If successful, this call returns "OK" string and Security Identifier (SID) of the provided user name, "error" and error description string otherwise.

This function is merely equivalent to ***WmiInspector::Request "CIMV2" "Win32_UserAccount" "SID"*** with WHERE clause equal to Name = 'name_of_the_user'. These values are fixed and can't be changed for now so you can't use Request.

### AntiVirus DLL Function

```nsis
WmiInspector::AntiVirus
```

If successful, this call returns "OK" string and installed antivirus name, "error" and error description string otherwise.

This function is equivalent to ***WmiInspector::Request "SecurityCenter" "AntiVirusProduct" "DisplayName"***.

### FireWall DLL Function

```nsis
WmiInspector::FireWall
```

If successful, this call returns "OK" string and installed firewallname, "error" and error description string otherwise.

This function is equivalent to ***WmiInspector::Request "SecurityCenter" "FirewallProduct" "DisplayName"***.

### CPU DLL Function

```nsis
WmiInspector::CPU
```

If successful, this call returns "OK" string and CPU name, "error" and error description string otherwise.

This function is equivalent to ***WmiInspector::Request "CIMV2" "Win32_Processor" "Caption"***.

### Resolution DLL Function

```nsis
WmiInspector::Resolution
```

If successful, this call returns "OK" string and desktop resolution, "error" and error description string otherwise.

This function is a combination of several ***WmiInspector::Request "CIMV2" "Win32_Win32_DesktopMonitor" "Xxx"*** calls.

### SQLVersion DLL Function

```nsis
WmiInspector::SQLVersion
```

If successful, this call returns "OK" string and SQL version number, "error" and error description string otherwise.

This function is merely equivalent to ***WmiInspector::Request "Microsoft\\SqlServer\\ComputerManagement" "SqlServiceAdvancedProperty" "PropertyStrValue"*** with WHERE clause equal to SQLServiceType = 1 AND PropertyName = 'SKUNAME'. These values are fixed and can't be changed for now so you can't use Request.

[You can find SQL Version explanation here](http://support.microsoft.com/?scid=kb%3Ben-us%3B321185&x=12&y=17)

### FullSQLVersion DLL Function

```nsis
WmiInspector::FullSQLVersion
```

If successful, this call returns "OK" string and full SQL Server informations (including version number, service pack and edition name), "error" and error description string otherwise.

This function is a combination of several ***WmiInspector::Request "Microsoft\\SqlServer\\ComputerManagement" "Win32_SqlServiceAdvancedProperty" "Xxx"*** calls.

[You can find SQL Version explanation here](http://support.microsoft.com/?scid=kb%3Ben-us%3B321185&x=12&y=17)

## Examples

```nsis
;Show OS name
START:
     WmiInspector::Request "CIMV2" "Win32_OperatingSystem" "Caption"
     Pop $0
     StrCmp $0 "ok" SHOWVALUE SHOWERROR
SHOWVALUE:
     Pop $1
     MessageBox MB_OK "Value: $1"
     GoTo END
SHOWERROR:
     Pop $1
     MessageBox MB_OK "Error: $1"
END:
```

```nsis
;Show Antivirus name
START:
     WmiInspector::AntiVirus
     Pop $0
     StrCmp $0 "ok" SHOWVALUE SHOWERROR
SHOWVALUE:
     Pop $1
     StrCmp $1 "" SHOWAVNAME NOAV
SHOWAVNAME:
     MessageBox MB_OK "Antivirus detected: $1"
     GoTo END
NOAV:
     MessageBox MB_OK "No antivirus found."
     GoTo END
SHOWERROR:
     Pop $1
     MessageBox MB_OK "Error: $1"
END:
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/WmiInspector_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/WmiInspector_plug-in)
