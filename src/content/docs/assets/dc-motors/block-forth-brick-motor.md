---
title: Forth Code - Brick Motor
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 DC-MOTOR-INIT  ;
initStemStacks

: main  begin P1 0 + 0 + c@ 100 mcpwmSetDuty 3000 ms P1 -1 + 0 + c@ 0 mcpwmSetDuty 1000 ms  KEY? if init_ports EXIT THEN again ;
