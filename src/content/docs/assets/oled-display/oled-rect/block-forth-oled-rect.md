---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 OLED-DISPLAY-INIT
;

initStemStacks 
: main P1 OledSelectPort oledCls oledDisplay
  begin
    10 10 20 20 1 1 OledRect 40 10 20 20 1 0 OledRect oledDisplay 100 ms
    KEY? if init_ports EXIT THEN again
;

