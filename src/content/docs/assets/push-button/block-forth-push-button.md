---
title: Untitled Project
---

: initStemStacks
  init_ports cls
  -1 setPreviewGadgets drawrj45
  P1 PUSH-BUTTON-INIT
  P2 LED-ARRAY-INIT
;
initStemStacks

: main
  begin
    P1 1 readButton
    P2 writeLedArray
    250 ms
    KEY? if init_ports EXIT THEN
  again
;

