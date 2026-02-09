---
title: Untitled Project
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 BRICK-MOTOR-INIT P2 BLANK-INIT P3 BLANK-INIT P4 BLANK-INIT  ;
initStemStacks

: main  begin P1 1  + 0 + c@ 100 mcpwmSetDuty 5000 ms P1 0  + 0 + c@ 100 mcpwmSetDuty 5000 ms  KEY? if init_ports EXIT THEN again ;

