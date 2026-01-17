---
title: Forth Code - LED Array Write Bits (Counter)
---

: initStemStacks
  init_ports cls
  -1 setPreviewGadgets drawrj45
  P1 LED-ARRAY-INIT
;
initStemStacks

: main
  0
  begin
    1+ dup 15 > if drop 0 then
    dup P1 writeLedArray
    200 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed )
  again
;

