---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 OLED-DISPLAY-INIT
;

initStemStacks 
: main P1 OledSelectPort oledCls oledDisplay
  begin
    50 20 20 oledSetCursor 2 OledTextsize 1 oledTextC oledNum oledDisplay 100 ms
    50 20 20 oledSetCursor 2 OledTextsize 1 oledTextC oledNum oledDisplay 100 ms
    KEY? if init_ports EXIT THEN again
;

