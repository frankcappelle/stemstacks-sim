---
title: Forth Code - Remote Socket
---

: main
  begin
    P1 socketOn
    5000 ms
    P1 socketOff
    5000 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed )
  again
;
