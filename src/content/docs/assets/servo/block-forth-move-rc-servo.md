---
title: Forth Code Snippet
draft: true
---

: initStemStacks init_ports cls -1 setPreviewGadgets drawrj45 P1 RC-SERVO-INIT z" null" 0 0 70 s" buildHslide w_ServoPosition" evaluate
;

initStemStacks 
: main 0 P1 1 moveServo
  begin
    w_ServoPosition P1 1 moveServo 100 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed ) again
;

