: BRICK-MOTOR-INIT { port } previewGadgets if z" /brick-motor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
							port c@ 1- 4 / 1+  mcpwmConfig ;
: DC-MOTOR-INIT { port }    previewGadgets if z" /dc-motor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then
							port c@ 1- 4 / 1+  mcpwmConfig ;
	
: LED-ARRAY-INIT { port }   previewGadgets if z" /led-array.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;	
	
: RC-SERVO-INIT { port } previewGadgets if z" /servos.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then
				poppwm portSupport port 0 + c@ + c! portSupport port 0 + c@ + c@ 50 14 ledcsetup drop port 0 + c@ portSupport port 0 + c@ + c@ ledcAttachPin
				poppwm portSupport port 1 + c@ + c! portSupport port 1 + c@ + c@ 50 14 ledcsetup drop port 1 + c@ portSupport port 1 + c@ + c@ ledcAttachPin ;
				
: REMOTE-SOCKET-INIT { port } previewGadgets if z" /remote-socket.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
                              port 0 + c@ OUTPUT pinMode port 1 + c@ OUTPUT pinMode port socketOff ;		

: OLED-DISPLAY-INIT { port } previewGadgets if z" /oled-display.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then
							 port c@ 1- 4 / 1+ port 3 + c@ port 2 + c@ ss_oledInit ;

: SPEAKER-INIT { port } previewGadgets if z" /speaker.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;

: STEP-MOTOR-INIT { port } previewGadgets if z" /step-motor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;
							 
							( I/O stack words )
: DCmotor { bit0 bit1 port motor#  }
			port c@ motor# 2 * +  output pinmode 
			port c@ motor# 2 * + 1 +  output pinmode
			port c@ motor# 2 * +  bit0 digitalwrite
			port c@ motor# 2 * + 1 +  bit1 digitalwrite
;

: writeLedArray { bits port }
			port 0 + c@ output  pinmode
			port 1 + c@ output  pinmode
			port 2 + c@ output  pinmode
			port 3 + c@ output  pinmode
			
			port 0 + c@ bits %0001 and digitalwrite
			port 1 + c@ bits %0010 and 1 rshift digitalwrite
			port 2 + c@ bits %0100 and 2 rshift digitalwrite
			port 3 + c@ bits %1000 and 3 rshift digitalwrite
;

( MUSIC   Great Book of Forth  )
2 constant MusicChannel

\ frequency is multiplied by 1000
create NOTES
\ octave -1
 15350 , 17330 , 18360 , 19450 , 20600 , 21830 ,
 23130 , 24500 , 25960 , 27500 , 29140 , 30870 ,
\ octave 0
 32700 , 34650 , 36710 , 38890 , 41200 , 43650 ,
 46250 , 49000 , 51910 , 55000 , 58270 , 61740 ,
\ octave 1
 65410 , 69300 , 73420 , 77780 , 82410 , 87310 ,
 92500 , 98000 , 103830 , 110000 , 116540 , 123470 ,
\ octave 2
 130810 , 138590 , 146830 , 155560 , 164810 , 174610 ,
 185000 , 196000 , 207650 , 220000 , 233080 , 246940 ,
\ octave 3
 261630 , 277180 , 293660 , 311130 , 329630 , 349230 ,
 369990 , 392000 , 415300 , 440000 , 466160 , 493880 ,
\ octave 4
 523250 , 554370 , 587330 , 622250 , 659260 , 698460 ,
 739990 , 783990 , 830610 , 880000 , 932330 , 987770 ,
\ octave 5
1046500 , 1108730 , 1174660 , 1244510 , 1318510 , 1396910 ,
1479980 , 1567980 , 1661220 , 1760000 , 1864660 , 1975530 ,
\ octave 6
2093000 , 2217460 , 2349320 , 2489020 , 2637020 , 2793830 ,
2959960 , 3135960 , 3322440 , 3520000 , 3729310 , 3951070 ,
\ octave 7
4186010 , 4434920 , 4698640 , 4978030 , 5274040 , 5587650 ,
5919910 , 6271930 , 6644880 , 7040000 , 7458620 , 7902130 ,
\ octave 8
 8372020 , 8869840 , 9397280 , 9956060 , 10548080 , 11175300 ,
11839820 , 12543860 , 13289760 , 14080000 , 14917240 , 15804260 ,

: initTones ( Pin# -- )
  MUSICCHANNEL ledcAttachPin ;
3 value OCTAVE
: set.octave to OCTAVE ;

: get.note ( n[1..12] -- )
 1- OCTAVE 1+ 12 * + cell * 		\ calc. offset in NOTES array
 NOTES + @ 	 ;						\ fetch frequency of selected note

: OCT6 ( -- ) 6 set.octave ;
: OCT5 ( -- ) 5 set.octave ;
: OCT4 ( -- ) 4 set.octave ;
: OCT3 ( -- ) 3 set.octave ;
: OCT2 ( -- ) 2 set.octave ;
: OCT1 ( -- ) 1 set.octave ;

1600 constant WHOLE-NOTE-DURATION
WHOLE-NOTE-DURATION value duration
vocabulary music
music definitions
music also
\ set duration of a whole note
: o ( -- )
 WHOLE-NOTE-DURATION to duration
 ;
\ set duration of a white note
: o| ( -- )
 WHOLE-NOTE-DURATION 2/ to duration
 ; 
 \ set duration of a black note
: .| ( -- )
 WHOLE-NOTE-DURATION 2/ 2/ to duration
 ;
\ set duration of a half black note
: .|' ( -- )
 WHOLE-NOTE-DURATION 2/ 2/ 2/ to duration
 ;
\ set duration of a quarter black note
: .|" ( -- )
 WHOLE-NOTE-DURATION 2/ 2/ 2/ 2/ to duration
 ; 

\ sustain of note, in interval [0..100]
90 value SUSTAIN
ledc
\ sustain note in interval [0..100]
: sustain.note ( -- )
 duration SUSTAIN 100 */ ms
 MUSICCHANNEL 0 ledcWriteTone drop
 duration 100 SUSTAIN - 100 */ ms
 ; 
 : create-note
 \ compile position in octave
 create ( position -- )
 ,
 \ get note frequency in current octave
 does>
 @ 1- get.note
 MUSICCHANNEL swap ledcWriteTone drop
 sustain.note
 ;
\ notes in english notation
 1 create-note C
 2 create-note C#
 3 create-note D
 4 create-note D#
 5 create-note E
 6 create-note F
 7 create-note F#
 8 create-note G
 9 create-note G#
10 create-note A
11 create-note A#
12 create-note B

: SIL ( -- )
 MUSICCHANNEL 0 ledcWriteTone drop
 duration ms
 ;
 
: g_startSong ;
: g_playNote drop drop ;
: g_endSong ;