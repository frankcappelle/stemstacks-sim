---
title: oled-print-string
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
    s" Hello World" 0 0 1 1 OledString
    oledDisplay
    1000 ms
    KEY? if init_ports EXIT THEN
  again
;
