---
title: Forth Code - Stepper Motor
---

: initStemStacks
  init_ports cls
  -1 setPreviewGadgets drawrj45
  P1 STEP-MOTOR-INIT
;
initStemStacks

: main
  begin
    200 -1 0 P1 g_stepMotor
    1000 ms
    200 1 0 P1 g_stepMotor
    1000 ms
    KEY? if init_ports EXIT THEN
  again
;
