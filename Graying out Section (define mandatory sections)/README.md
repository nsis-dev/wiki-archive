# Graying out Section (define mandatory sections)

_Author: [ssp](https://nsis.sourceforge.io/User:ssp)_

## Description

When creating my first installer recently I wondered if it was possible to define section **mandatory**, so that the user can not unselect them (e.g. needed components as shared libraries).

So I stumbled across `SectionSetFlags`

## Procedure

Just add

```nsis
SectionSetFlags ${SEC0000} 17
```

to

```nsis
Function .onInit.
```

17 by the way means `SF_SELECTED` & `SF_RO`, what tells windows select the checkbox before Section `SEC0000` and make it read-only. To get to know all possible `SF_` flags, look at the given reference.

## References

- Manual: 4.9.13.1 (Section Management) at <http://nsis.sourceforge.net/Docs/Chapter4.html#4.9.13>

## Other methods

It's also possible to simply include the following in the section code:

```nsis
SectionIn RO
```

--[kichik](https://nsis.sourceforge.io/User:Kichik) 03:59, 8 September 2006 (PDT)

---

Source: [Graying out Section (define mandatory sections)](https://nsis.sourceforge.io/Graying_out_Section_%28define_mandatory_sections%29) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Graying_out_Section_%28define_mandatory_sections%29))
