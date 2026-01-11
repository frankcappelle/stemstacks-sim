---
title: Forth Code - Light Sensor
---

: main  begin 0 P1 getLightSensor w_LightSensor 100 ms  KEY? if init_ports EXIT THEN again ;
