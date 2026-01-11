---
title: Forth Code - Wait For Low
---

: main  begin P1 1 waitForLowPulse P1 1  readButton P2 writeLedArray P1 1 waitForHighPulse P1 1  readButton P2 writeLedArray  KEY? if init_ports EXIT THEN again ;
