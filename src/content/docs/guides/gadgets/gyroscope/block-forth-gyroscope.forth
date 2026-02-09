---
title: Untitled Project
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 GYROSCOPE-INIT P2 BLANK-INIT P3 BLANK-INIT P4 BLANK-INIT 60 64 2 s" buildGyroScreen w_GYRO1" evaluate  ;
initStemStacks

: main  begin getGyroScopeXY w_GYRO1 100 ms  KEY? if init_ports EXIT THEN again ;

