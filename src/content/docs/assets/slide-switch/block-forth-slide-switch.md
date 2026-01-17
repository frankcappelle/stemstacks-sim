---
title: Forth Code - Slide Switch
---

: main
  begin
    1 P1 readSlideSwitch
    P2 writeLedArray
    100 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed )
  again
;
