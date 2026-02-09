---
title: Untitled Project
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 LED-ARRAY-INIT P2 BLANK-INIT P3 BLANK-INIT P4 BLANK-INIT  ;
initStemStacks

: main  begin  %1010 P1 writeLedArray 100 ms  KEY? if init_ports EXIT THEN again ;

