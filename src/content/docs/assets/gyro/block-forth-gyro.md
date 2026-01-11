---
title: Gyro
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 GYROSCOPE-INIT 0 64 1 s" buildGyroScreen w_GYRO1" evaluate  ;
initStemStacks

: main  begin getGyroScopeXY 100 ms  KEY? if init_ports EXIT THEN again ;

