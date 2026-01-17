---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 OLED-DISPLAY-INIT
;

initStemStacks 
: main P1 OledSelectPort oledCls oledDisplay
  begin
    20 20 80 30 5 1 0 OledRoundRect oledDisplay 100 ms
    KEY? if init_ports EXIT THEN again
;

