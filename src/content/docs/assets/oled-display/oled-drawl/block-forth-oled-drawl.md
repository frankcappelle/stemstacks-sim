---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 OLED-DISPLAY-INIT
;

initStemStacks 
: main P1 OledSelectPort oledCls oledDisplay
  begin
    null null null null null OledDrawL oledDisplay 250 ms
    null null null null null OledDrawL oledDisplay 250 ms
    KEY? if init_ports EXIT THEN again
;

