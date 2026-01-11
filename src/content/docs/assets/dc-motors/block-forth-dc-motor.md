---
title: Forth Code - DC Motor
---

: main begin P1 0 + 0 + c@ 100 mcpwmSetDuty 3000 ms P1 0 + c@ 0 mcpwmSetDuty 1000 ms again ;
