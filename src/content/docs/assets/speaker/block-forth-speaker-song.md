---
title: Forth Code - Speaker Song
---

: initStemStacks
  init_ports cls
  -1 setPreviewGadgets drawrj45
  P1 SPEAKER-INIT
;
initStemStacks

: g_My_Song
  forth also music also
  P1 c@ initTones .|
  OCT3 C D E F
  MUSICCHANNEL ledcDetachPin
;

: main
  begin
    g_My_Song
    1000 ms
    KEY? if init_ports EXIT THEN ( quit loop if key pressed )
  again
;

