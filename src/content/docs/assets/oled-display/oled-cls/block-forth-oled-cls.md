---
title: clear-oled
---

: initStemStacks
  init_ports cls
  -1 setPreviewGadgets drawrj45
  P1 OLED-DISPLAY-INIT
;
initStemStacks

: main
  P1 OledSelectPort oledCls oledDisplay
  begin
    KEY? if init_ports EXIT THEN
  again
;

