---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 OLED-DISPLAY-INIT
;

initStemStacks 
: main P1 OledSelectPort oledCls oledDisplay
  begin
    25 25 1 OledPixel oledDisplay oledDisplay 100 ms
    25 25 0 OledPixel oledDisplay oledDisplay 100 ms
    KEY? if init_ports EXIT THEN again
;

