---
title: read rotary encoder
---

: initStemStacks
  init_ports cls
  -1 setPreviewGadgets drawrj45
  P1 ROTARY-ENCODER-INIT
  0 64 0e 1e 0e 100e z" Pos" z" 0" z" 25" z" 50" z" 75" z" 100" s" buildAmeter w_position" evaluate
;
initStemStacks

: main
  begin
    encoderCountP1 w_position
    100 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed )
  again
;

