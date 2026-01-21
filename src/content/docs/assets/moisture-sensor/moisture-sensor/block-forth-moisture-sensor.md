---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 MOISTURE-SENSOR-INIT 0 64 0e 1e 0e 100e z" %" z" 0" z" 25" z" 50" z" 75" z" 100" s" buildAmeter w_M1" evaluate
;

initStemStacks 
: main
  begin
    P1 getMoistureSensor w_M1 100 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed ) again
;

