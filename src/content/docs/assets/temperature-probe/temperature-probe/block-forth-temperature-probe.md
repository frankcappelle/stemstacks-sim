---
title: Untitled Project
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 TEMPERATURE-INIT 0 132 0e 2e 0e 100e z" C" z" 0" z" 25" z" 50" z" 75" z" 100" s" buildAmeter w_Temp" evaluate  ;
initStemStacks

: main  begin  0 P1 + @ Temperature w_Temp 1000 ms  KEY? if init_ports EXIT THEN again ;

