---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 BRICK-MOTOR-INIT
;

initStemStacks 
: main
  begin
    P1 1 + 0 + c@ 100 mcpwmSetDuty 500 ms
    P1 -1 + 0 + c@ 0 mcpwmSetDuty 500 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed ) again
;

