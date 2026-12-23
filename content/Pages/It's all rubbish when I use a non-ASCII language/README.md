# It's all rubbish when I use a non-ASCII language

*Author: virtlink*

Issue  
When using a non-ASCII language with NSIS, the characters are shown incorrectly.

<!-- -->

Cause  
NSIS uses MBCS and does not support Unicode languages ([FR \#1238132](http://sourceforge.net/tracker/index.php?func=detail&aid=1238132&group_id=22049&atid=373088)).

<!-- -->

Solution  
Check that you have installed the Windows support for that language, and check that the specified language is the default language for non-Unicode programs. You can check or set it in the *Regional and Language Options* control panel. Click the *Advanced tab* and look in the *Language for non-Unicode programs* groupbox.

A Unicode-compatible version of NSIS is currently under development and its code changes under evaluation for inclusion for a future release. Fore more information, see: [Unicode NSIS](http://www.scratchpaper.com/)

---

Source: [It's all rubbish when I use a non-ASCII language](https://nsis.sourceforge.io/It's_all_rubbish_when_I_use_a_non-ASCII_language) on the NSIS Wiki ([Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/It's_all_rubbish_when_I_use_a_non-ASCII_language))
