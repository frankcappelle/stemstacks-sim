---
title: Forth Code - LED Array Set Bits (Scanner)
---

: initStemStacks
  init_ports cls
  -1 setPreviewGadgets drawrj45
  P1 LED-ARRAY-INIT
;
initStemStacks

: main
  begin
    %1000 P1 writeLedArray
    100 ms
    %0100 P1 writeLedArray
    100 ms
    %0010 P1 writeLedArray
    100 ms
    %0001 P1 writeLedArray
    100 ms
    %0010 P1 writeLedArray
    100 ms
    %0100 P1 writeLedArray
    100 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed )
  again
;

