---
title: Forth Code Snippet
draft: true
---

: main P5 RFIDSelectPort
  begin
    waitForRFID RFIDdata 100 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed ) again
;

