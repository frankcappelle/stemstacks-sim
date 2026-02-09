---
title: Untitled Project
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 OLED-DISPLAY-INIT P2 BLANK-INIT P3 BLANK-INIT P4 BLANK-INIT  ;
initStemStacks

: main P1 OledSelectPort oledCls oledDisplay  begin 55 2 8 oledSetCursor 0 OledTextsize 1 oledTextC oledNum oledDisplay  oledDisplay 2000 ms oledCls oledDisplay  oledDisplay 2000 ms  KEY? if init_ports EXIT THEN again ;

