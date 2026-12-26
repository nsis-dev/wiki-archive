# NsODBC plug-in

*Author: sl*

## Description

nsODBC is NSIS ODBC Configuration Manager. Works over odbcinst32.dll. Based on SQLInstall Win API.

## Download Link

[NsODBC.zip](../../../public/images/e/e7/NsODBC.zip)\
[NsODBC-unicode.zip](../../../public/images/d/d0/NsODBC-unicode.zip)

## Methods

```nsis
    ::AddDSN       ;[DriverName] Parameters pairs follows: [DSN=XXX] [UID=0x777] ...
    ::AddSysDSN    ;[DriverName] Parameters pairs follows: [DSN=XXX] [UID=0x777] ...
    ::ConfDSN      ;[DriverName] Parameters pairs follows: [DSN=XXX] [UID=0x777] ...
    ::ConfSysDSN   ;[DriverName] Parameters pairs follows: [DSN=XXX] [UID=0x777] ...
    ::RemoveDSN    ;[DriverName] Parameters pairs follows: [DSN=XXX] [UID=0x777] ...
    ::RemoveSysDSN ;[DriverName] Parameters pairs follows: [DSN=XXX] [UID=0x777] ...
    ::RemoveDefDSN ;[DriverName] Parameters pairs follows: [DSN=XXX] [UID=0x777] ...
```

## Example Scripts

```nsis
  ; Create MS Access DSN & Data Base
  nsODBC::AddSysDSN "Microsoft Access Driver (*.mdb)" "DSN=SERVER_${PRJ_NAME}_DB"
"DBQ=$INSTDIR\${PRJ_NAME}.mdb"

  ; Remove DSN
  nsODBC::RemoveSysDSN "Microsoft Access Driver (*.mdb)" "DSN=SERVER_${PRJ_NAME}_DB"
```

It is also possible to create, compact, and repair Microsoft Access mdb files with this plugin. A link below explains the syntax for compacting and repairing the database. **Notice:** Be sure to put the path to the database file in escaped quotes as the command will fail if there are spaces in the file name otherwise.

```nsis
  ; Create a JetSQL (mdb) file.
  nsODBC::AddDSN "Microsoft Access Driver (*.mdb)" "CREATE_DB=$\"$INSTDIR\foo.mdb$\" General"
```

## References

[MS Knowledge base article that demonstrates CREATE_DB, REPAIR_DB, and COMPACT_DB](http://support.microsoft.com/kb/126606/EN-US/)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/NsODBC_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NsODBC_plug-in)
