# Enumerate User Privileges

_Author: [CancerFace](https://nsis.sourceforge.io/User:CancerFace)_

NSIS forum [thread](http://forums.winamp.com/showthread.php?s=&threadid=242565) started by user [RobGrant](http://forums.winamp.com/member.php?s=&action=getinfo&userid=155780)

## Description

The following code will enumerate the rights that a given user has. For a list of rights check [this](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/secauthz/security/authorization_constants.asp) MSDN page. The code demonstrates how the rights can be passed to an NSIS variable (`$4`). The `LsaEnumerateAccountRights` return code registered on `$R8` can be translated into a Windows Error Code using `LsaNtStatusToWinError`. If the user has no extra rights the error code registered on `$R9` is equal to 2.

## Code

```nsis
!define POLICY_LOOKUP_NAMES 0x00000800
!define strLSA_OBJECT_ATTRIBUTES "(i,i,w,i,i,i)i"
!define strLSA_UNICODE_STRING "(&i2,&i2,w)i"

System::Call "*${strLSA_OBJECT_ATTRIBUTES}(24,n,n,0,n,n).r0"
System::Call "advapi32::LsaOpenPolicy(w n, i r0, i ${POLICY_LOOKUP_NAMES}, *i .R0) i.R8"
StrCpy $2 "$UserName" # define this somewhere
StrCpy $3 ${NSIS_MAX_STRLEN}
System::Call "*(&w${NSIS_MAX_STRLEN})i.R1"
System::Call "Advapi32::LookupAccountNameW(w n, w r2, i R1, *i r3, w .R8, *i r3, *i .r4) i .R8"

# Enumerate the rights
; R2 is the pointer to an array of LSA_UNICODE_STRING structures
; R3 is a variable that receives the number of privileges in the R2 array
System::Call "advapi32::LsaEnumerateAccountRights(i R0, i R1, *i .R2, *i .R3)i.R8"
System::Call "advapi32::LsaNtStatusToWinError(i R8) i.R9"

# Get the rights out to $4
StrCpy $9 0

loop:
StrCmp $9 $R3 stop
System::Call "*$R2${strLSA_UNICODE_STRING}(.r2,.r3,.r4)"
DetailPrint "Got Privilege $4"
IntOp $R2 $R2 + 8
IntOp $9 $9 + 1
Goto loop

stop:

System::Free $0
System::Free $R1
System::Call "advapi32::LsaFreeMemory(i R2) i .R8"
System::Call "advapi32::LsaClose(i R0) i .R8"
```

## Notes

- If the `LsaOpenPolicy` call is succesful then `$R8` = 0
- If the `LookupAccountName` call is succesful then `$R8` \<> 0
- If the `LsaEnumerateAccountRights` call is succesful then `$R8` = 0
- If the user has no rights then the `LsaNtStatusToWinError` call returns `$R9` = 2

## Resources and Links

- NSIS forum [thread](http://forums.winamp.com/showthread.php?s=&threadid=242565) started by user [RobGrant](http://forums.winamp.com/member.php?s=&action=getinfo&userid=155780)
- [List](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/secauthz/security/authorization_constants.asp) of possible rights returned by the `LsaEnumerateAccountRights` API call

API Functions used:

- [`LSAOpenPolicy`](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/secauthn/security/lsaopenpolicy.asp)
- [`LookupAccountName`](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/secauthz/security/lookupaccountname.asp)
- [`LSAEnumerateAccountRights`](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/secmgmt/security/lsaenumerateaccountrights.asp)
- [`LsaNtStatusToWinError`](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/secmgmt/security/lsantstatustowinerror.asp)
- [`LSAFreeMemory`](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/secmgmt/security/lsafreememory.asp)
- [`LSAClose`](http://msdn.microsoft.com/library/default.asp?url=/library/en-us/secmgmt/security/lsaclose.asp)

[CancerFace](https://nsis.sourceforge.io/User:CancerFace) 03:31, 3 February 2007 (PST)

---

Source: [Enumerate User Privileges](https://nsis.sourceforge.io/Enumerate_User_Privileges) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Enumerate_User_Privileges))
