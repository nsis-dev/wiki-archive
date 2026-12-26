# IO2 Tutorial Label

*Author: Joel*

*`Author: DannyStaple`*

# Install Options 2 - Tutorial For Labels

1 Place the cursor in the middle of dialog 105 and select insert control.

2 Choose "label", add some text in the "caption" than hit "ok".

3 The control will appear in the dialog, you resize and stretch as many times and forms you like.

![IOTutorialLabelScreenShot1.png](../../../public/images/f/f8/IOTutorialLabelScreenShot1.png)

4 Once you finish, with Resource Hacker, hide the dialog.

5 You'll get the controls units.

![IOTutorialLabelScreenShot2.png](../../../public/images/1/15/IOTutorialLabelScreenShot2.png)

6 In the screenshot example, 61 93 72 9, will be the order for Left, Top, Right, Bottom values for the INI.

7 So this will be, for:

```nsis
  Left=61 
  Top=93
  ;Right =  72+left_value(61)=72+61=133 
  Right=133 
  ;Bottom = 9+Top_value(93)=9+93=102 
  Bottom=32
```

8 Create your INI, with the new values:

```nsis
  Left=61 
  Top=93 
  Right=133 
  Bottom=102 
```

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/IO2_Tutorial_Label) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/IO2_Tutorial_Label)
