---
title: Untitled Project
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 LIGHT-LEVEL-INIT P2 BLANK-INIT P3 BLANK-INIT P4 BLANK-INIT 0 64 0e 1e 0e 100e z" %" z" 0" z" 25" z" 50" z" 75" z" 100" s" buildAmeter w_LightSensor" evaluate  ;
initStemStacks

: main  begin 0 P1 getLightSensor w_LightSensor 100 ms  KEY? if init_ports EXIT THEN again ;

