---
title: Forth Code - Temperature Probe
---

: main
  begin
    0 P1 + @ Temperature w_TempMeter
    1000 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed )
  again
;
