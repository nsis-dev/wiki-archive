# Setting Environment Variables to Active Installer Process

*Author: KiKoLo*

## English Section

### Links

To Download the plugin, take it from the NSIS forum at this link:

[setenv.rar](http://forums.winamp.com/attachment.php?s=&postid=893422)

[setenv.zip](http://forums.winamp.com/attachment.php?s=&postid=893433)

### Description

This page is related only to how to change variables environment to the Installer Process.

Related to  
[Setting Environment Variables](../../Disk,%20Path%20&%20File%20Functions/Setting%20Environment%20Variables/README.md) by KiCHiK

There are two ways that i know to change the environment variables

The First Way  
You can use the system.dll plugin and in the code call to de SetEnvironmentVariable on the windows kernel

The Second Way  
Use a custom plugin, that do this, and this is that i made. :)

### Examples

You must change PATH to %PATH%;C:\MYAPP

The First Way  

```nsis
ReadEnvStr $R0 "PATH"
StrCpy $R0 "$R0;C:\MYAPP"
System::Call 'Kernel32::SetEnvironmentVariable(t, t) i("PATH", R0).r0'
```

The Second Way  

```nsis
ReadEnvStr $R0 "PATH"
StrCpy $R0 "$R0;C:\MYAPP"
SetEnv::SetEnvVar "PATH" $R0
```

## Spanish Section

### Enlaces

Para Descargarse el plugin, cogerlo desde el foro del nsis en estos enlaces:

[setenv.rar](http://forums.winamp.com/attachment.php?s=&postid=893422)

[setenv.zip](http://forums.winamp.com/attachment.php?s=&postid=893433)

### Descripción

Esta página trata solo de como cambiar variables de entorno del proceso del instalador

Relacionado (sólo inglés)  
[Setting Environment Variables](../../Disk,%20Path%20&%20File%20Functions/Setting%20Environment%20Variables/README.md) por KiCHiK

Hay dos maneras que yo sepa para cambiar las variables de entorno

La Primera  
Puedes usar el plugin system.dll y llamar a la función 'call' para llamar a la función del nucleo de Windows (kernel32) 'SetEnvironmentVariable'

<!-- -->

La Segunda  
Usar un plugin personalizado, que haga esto. Y esto es lo que yo he hecho. :)

### Ejemplos

Tienes que cambiar PATH a %PATH%;C:\MYAPP

La Primera Manera  

```nsis
ReadEnvStr $R0 "PATH"
StrCpy $R0 "$R0;C:\MYAPP"
System::Call 'Kernel32::SetEnvironmentVariable(t "PATH", t R0)i.r0'
```

La Segunda Manera  

```nsis
ReadEnvStr $R0 "PATH"
StrCpy $R0 "$R0;C:\MYAPP"
SetEnv::SetEnvVar "PATH" $R0
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Setting_Environment_Variables_to_Active_Installer_Process) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Setting_Environment_Variables_to_Active_Installer_Process)
