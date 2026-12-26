# Mysql connector

## How to check and install MySQL .NET Connector

The following is a peice of script to check and install MySQL Connector 5.0.3 for .NET

`   ; check MYSQL Connector 5.0.3`\
`   IfFileExists "${PROGRAMFILES}\MySQL\MySQL Connector Net 5.0.3\*.*" mysqlfound`\
`       Return`\
`   `\
`   mysqlfound:`\
`       File MySql.Data.msi`\
`       ExecWait "$TEMP\MySql.Data.msi /quiet"`

--Ugosweb 01:47, 11 June 2007 (PDT)

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Mysql_connector) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Mysql_connector)
