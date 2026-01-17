---
title: oled-setcursor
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
    s" Top-Left" 1 1 OledPrintln
    60 50 oledSetCursor
    s" Bottom-Right" 1 1 OledPrintln
    oledDisplay
    2000 ms
    KEY? if init_ports EXIT THEN
  again
;
