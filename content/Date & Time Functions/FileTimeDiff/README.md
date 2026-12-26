# FileTimeDiff

*Author: Lloigor*

## Description

Gets the difference between two files times as a positive or negative number of seconds.

## Usage

```nsis
# Gets difference between last write times in $0
${FileTimeDiff} $0 "${SRCDIR}\${FILETOCHECK}" "${BKPDIR}$BKPNUM\${FILETOCHECK}"

# Gets difference between last access times in $0 (1=creation, 2=access, 3(or "")=modification)
${FileTimeDiff2} $0 "${SRCDIR}\$FILEA" "${DSTDIR}\$FILEB" 2
```

## Code

```nsis
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
;; Get UTC file time in 1 sec unit
;; P1 :out: Number of seconds (Int64)
;; P2 :in:  File
;; Returns "" and sets the error flag if the file is inaccessible
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
!define GetFileTimeS "!insertmacro _GetFileTimeS"
!macro _GetFileTimeS _Time_ _File_
   Push "${_File_}"
   Call GetFileTimeS
   Pop ${_Time_}
!macroend
Function GetFileTimeS
   Exch $0  ;; File / hi
   Push $1  ;; lo

   ClearErrors
   GetFileTime "$0" $0 $1
   IfErrors err
   System::Call '*(i r1, i r0) i .r0'
   System::Call '*$0(l .r0)'
   System::Int64Op $0 / 10000000  ;; Conversion From '100 ns' to '1 sec' unit
   Goto end

   err:
      Push ""
      SetErrors
      Goto +3
   end:
   System::Free $0
   Exch 2
   Pop $0
   Pop $1
FunctionEnd

;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
;; Get the difference between two file times (last write)
;; P1 :out: Number of seconds between the two files, is negative if File A is older
;; P2 :in:  File A
;; P3 :in:  File B
;; Returns "" and sets the error flag if one of the files is inaccessible
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
!define FileTimeDiff "!insertmacro _FileTimeDiff"
!macro _FileTimeDiff _RetVal_ _FileA_ _FileB_
   Push "${_FileB_}"
   Push "${_FileA_}"
   Call FileTimeDiff
   Pop ${_RetVal_}
!macroend
Function FileTimeDiff 
   Exch $0  ;; FileA
   Exch 
   Exch $1  ;; FileB
   
   ${GetFileTimeS} $0 "$0"
   IfErrors err
   ${GetFileTimeS} $1 "$1"
   IfErrors err
   System::Int64Op $0 - $1
   Goto end
   
   err:
      Push ""
      SetErrors
   end:
   Exch 2
   Pop $0
   Pop $1
FunctionEnd
```

<u><i>Another version that can also return Access or Creation time difference:</i></u>

```nsis
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
;; Get the difference between two file times
;; P1 :out: Number of seconds between the two files, can be negative of positive
;; P2 :in:  File name A.
;; P3 :in:  File name B.
;; P4 :in:  Query mode : 1=creation, 2=access, 3=modification (""=3)
;; Returns "" and sets the errors flag if one of the files is inaccessible
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
!define FileTimeDiff2 "!insertmacro _FileTimeDiff2"
!macro _FileTimeDiff2 _Diff_ _File1_ _File2_ _Mode_
   Push ${_Mode_}
   Push ${_File2_}
   Push ${_File1_}
   Call FileTimeDiff2
   Pop ${_Diff_}
!macroend

!macro ___FileTimeUTCSeconds _File_
   System::Call 'kernel32::FindFirstFileA(t "${_File_}", i r3) i .r5'  ;; Find file info
   IntCmp $5 -1 0 0 +4  ;; If handle <= -1 : not ok
      StrCpy $1 ""
      SetErrors
      Goto _ftdexit     ; skip everything
;- else (valid handle)
      System::Call 'kernel32::FindClose(i) i(r5)'
      IntCmp $2 2 +3 +5 0  ;; Switch(Mode) - get file time from struct
   ;- case >2 (3) - Last Write
         System::Call '*$3(i, l, l, l .r5, i, i, i, i, &t260, &t14)'
         Goto +4
   ;- case =2 (2) - Last Access
         System::Call '*$3(i, l, l .r5, l, i, i, i, i, &t260, &t14)'
         Goto +2
   ;- case <2 (1) - Creation
         System::Call '*$3(i, l .r5, l, l, i, i, i, i, &t260, &t14)'
      System::Int64Op $5 / 10000000  ;; Conversion From '100 ns' to '1 sec' unit
!macroend

Function FileTimeDiff2  ;; $0:File_1, $1:File_2, $2:Mode(1=create, 2=access, 3=modif)
   Exch $0  ;; File 1 
   Exch
   Exch $1  ;; File 2 / File-2 Time (UTC) (Seconds) / Return value
   Exch 2
   Exch $2  ;; Mode
 
   Push $3  ;; File Info (struct)
   Push $4  ;; File-1 Time (UTC) (Seconds)
   Push $5  ;; File Search Handle / File Time (UTC) (100 ns unit, Int64)
 
   ClearErrors
   System::Call '*(i, l, l, l, i, i, i, i, &t260, &t14) i .r3'  ;; Create WIN32_FIND_DATA Struct
 
   StrCmp "" "$2" 0 +2
      StrCpy $2 3  ;; default mode (if="") = 3
   !insertmacro ___FileTimeUTCSeconds "$0"  ;; Get File1 UTC Time in Seconds
   Pop $4
   !insertmacro ___FileTimeUTCSeconds "$1"  ;; Get File2 UTC Time in Seconds
   Pop $1
   System::Int64Op $4 - $1                  ;; Calculate File Time Difference
   Pop $1
 
   _ftdexit:
   System::Free $3  ; free WIN32_FIND_DATA Struct
   Pop $5
   Pop $4
   Pop $3
 
   Pop $2
   Pop $0
   Exch $1
FunctionEnd
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/FileTimeDiff) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/FileTimeDiff)
