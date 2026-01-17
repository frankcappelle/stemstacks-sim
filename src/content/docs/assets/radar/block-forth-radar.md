---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 RADAR-INIT 0 64 1 s" buildRadarScreen w_RDR1" evaluate
;

initStemStacks 
: main
  begin
    P1 getRadarXY w_RDR1 100 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed ) again
;

