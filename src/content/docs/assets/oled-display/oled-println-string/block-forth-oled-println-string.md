---
title: oled-println-string
---

: initStemStacks
  init_ports cls -1 setPreviewGadgets drawrj45
  P1 OLED-DISPLAY-INIT
;

initStemStacks

: main
  P1 OledSelectPort oledCls oledDisplay
  begin
    oledCls oledDisplay
    0 0 oledSetCursor
    s" Line 1" 1 1 OledPrintln
    s" Line 2" 1 1 OledPrintln
    oledDisplay
    2000 ms
    KEY? if init_ports EXIT THEN
  again
;
