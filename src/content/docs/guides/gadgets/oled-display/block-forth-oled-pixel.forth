---
title: Untitled Project
---

: initStemStacks init_ports cls  -1 setPreviewGadgets drawrj45   P1 OLED-DISPLAY-INIT P2 BLANK-INIT P3 BLANK-INIT P4 BLANK-INIT  ;
initStemStacks

: main P1 OledSelectPort oledCls oledDisplay  begin 0 3 1 OledPixel oledDisplay 100 ms 1 3 1 OledPixel oledDisplay 100 ms 2 3 1 OledPixel oledDisplay 100 ms 3 3 1 OledPixel oledDisplay 100 ms 4 3 1 OledPixel oledDisplay 100 ms 5 3 1 OledPixel oledDisplay 100 ms 6 3 1 OledPixel oledDisplay 100 ms 7 3 1 OledPixel oledDisplay 100 ms  KEY? if init_ports EXIT THEN again ;

