# IO2 Tutorial Link

# Tutorial for Link

1.  Place the cursor in the middle of dialog 105 and select insert control.
2.  Choose "LABEL", add some text in the "caption" than hit "ok".
3.  The control will appear in the dialog, you resize and stretch as many times and form you like, see.
4.  Once you finish, with Resource Hacker, hide the dialog.
5.  You'll get the controls units, see.
6.  In the screenshot example, 82 113 55 9, will be the order for Left, Top, Right, Bottom values for the INI.
7.  So this will be, for:
8.  Left=82
9.  Top=113
10. Right=55+left_value(82)=55+82=137
11. Bottom=9+Top_value(113)=9+113=122
12. Create your INI, with the new values:
13. Left=82
14. Top=113
15. Right=137
16. Bottom=122

### Notes:

- Use "State" to add the url and "Text" to to be the clickable label.
- State=<http://nsis.sourceforge.net/>
- Text=Go to NSIS Site

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/IO2_Tutorial_Link) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/IO2_Tutorial_Link)
