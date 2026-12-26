# Determining free memory using the System plugin

*Author: sunjammer*

:::caution
This only works correctly for systems with less than 4 GiB RAM. New code should [try GlobalMemoryStatusEx first](../../Examples/System%20Information/README.md).
:::

## Description

KiCHiK came up with this NSIS code to check free RAM using the System plugin ([original forum posting](http://forums.winamp.com/showthread.php?postid=868438&highlight=SystemAlloc#post868438))

## The Function

```nsis
System::Alloc 32
Pop $1
System::Call "Kernel32::GlobalMemoryStatus(i) v (r1)"
System::Call "*$1(&i4 .r2, &i4 .r3, &i4 .r4, &i4 .r5, \
                  &i4 .r6, &i4.r7, &i4 .r8, &i4 .r9)"
System::Free $1
DetailPrint "Structure size (useless): $2 Bytes"
DetailPrint "Memory load: $3%"
DetailPrint "Total physical memory: $4 Bytes"
DetailPrint "Free physical memory: $5 Bytes"
DetailPrint "Total page file: $6 Bytes"
DetailPrint "Free page file: $7 Bytes"
DetailPrint "Total virtual: $8 Bytes"
DetailPrint "Free virtual: $9 Bytes"
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Determining_free_memory_using_the_System_plugin) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Determining_free_memory_using_the_System_plugin)
