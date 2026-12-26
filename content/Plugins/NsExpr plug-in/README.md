# NsExpr plug-in

*Author: Afrow UK*

## Description

A small plug-in that evaluates Boolean and mathematical expressions.

```nsis
!include nsExpr.nsh
...

; Executes code given an expression is true.
${If} ${Expr} `$R0 == 0 || $R1 == 1`

; Loops while the expression is true.
${DoWhile} ${Expr} `(R9 > 10 || r9 != 5) && R2 > 3`

; Evaluates an expression and returns the result in $R0
${ExprEval} `$R2 < 2 && ($R2 + 5) >= 3` $R0
```

## Download

[NsExpr.zip](../../../public/images/1/14/NsExpr.zip)

Stu

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/NsExpr_plug-in) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/NsExpr_plug-in)
