---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 OLED-DISPLAY-INIT
;

initStemStacks 
: main P1 OledSelectPort oledCls oledDisplay
  begin
    oledCls oledDisplay 64 32 10 1 OledCirc 1000 ms
    oledDisplay 1000 ms
    KEY? if init_ports EXIT THEN again
;

