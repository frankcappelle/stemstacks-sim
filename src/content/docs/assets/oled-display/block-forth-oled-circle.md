---
title: oled-circle
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 OLED-DISPLAY-INIT  ;
initStemStacks

: main P1 OledSelectPort oledCls oledDisplay  begin oledCls oledDisplay 30 30 30 1 oledCircF oledDisplay  oledDisplay 1000 ms  KEY? if init_ports EXIT THEN again ;

