---
title: Untitled Project
---

: initStemStacks
  init_ports cls
  -1 setPreviewGadgets drawrj45
  P1 LED-ARRAY-INIT
;
initStemStacks

: main
  begin
    %0000 P1 writeLedArray
    100 ms
    %0000 P1 writeLedArray
    100 ms
    %0000 P1 writeLedArray
    100 ms
    KEY? if init_ports EXIT THEN
  again
;

