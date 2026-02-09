
 ledc also
: setLcdBrightness 0 swap ledcWrite ; 

forth
( Basic Ardiuno Constants )
 3 	constant OUTPUT
 4 	constant PULLUP
 5 	constant INPUT_PULLUP
 8 	constant PULLDOWN
 9 	constant INPUT_PULLDOWN
16 	constant OPEN_DRAIN
18  constant OUTPUT_OPEN_DRAIN
192 constant  ANALOG

0	CONSTANT	TL_DATUM	(	Top left  default 	)
1	CONSTANT	TC_DATUM	(	Top centre	)
2	CONSTANT	TR_DATUM	(	Top right	)
3	CONSTANT	ML_DATUM	(	Middle left	)
4	CONSTANT	MC_DATUM	(	Middle centre	)
5	CONSTANT	MR_DATUM	(	Middle right	)
6	CONSTANT	BL_DATUM	(	Bottom left	)
7	CONSTANT	BC_DATUM	(	Bottom centre	)
8	CONSTANT	BR_DATUM	(	Bottom right	)
9	CONSTANT	L_BASELINE	(	Left character baseline )
10	CONSTANT	C_BASELINE	(	Centre character baseline	)
11	CONSTANT	R_BASELINE	(	Right character baseline	)

: flag_true -1 ;
: flag_false 0 ;
: fixed>$ ( n -- b u ) dup >r abs <# # # 46 hold #S r> sign #> ; ( splits 4 digit number into 2 digit fixed point )
: num>$ ( n -- b u  ) dup >r abs <# #S r> sign #> ;
fvariable ftemp1
fvariable ftemp2
fvariable ftemp3

( align CREATE  P1 1 c, 2 c, 3 c, 4 c,
align CREATE  P2 5 c, 6 c, 7 c, 8 c,
align CREATE  P3 9 c, 10 c, 11 c, 12 c,
align CREATE  P4 13 c, 14 c, 15 c, 16 c,
align CREATE  P5 17 c, 18 c, 41 c, 42 c, )

align CREATE  P1 1 c, 2 c, 10 c, 11 c,
align CREATE  P2 4 c, 5 c, 12 c, 13 c,
align CREATE  P3 6 c, 7 c, 14 c, 15 c,
align CREATE  P4 8 c, 9 c, 16 c, 17 c,


0 value bgColor
$fffff value textColor
0 value invertBtn
0 value exeword
0 value x1
0 value x2
0 value y1
0 value y2
0 value r
0 value updn
0 value doesarrayaddr
0 value color
0 value color1
0 value label
0 value w
0 value h
0 value elementnumber
0 value temporary
0 value meterdata
0 value tempValue
0 value x
0 value y
0 value label
0 value _rotation
0 value state
0 value _val

: clearstack depth 0 > if depth 0 do drop loop then ;

2 set-precision
: clearstack depth 0 > if depth 0 do drop loop then  ;
: noType  
    2drop ; 
visual 
: xEdit 
    ['] noType is type 
    edit 
    ['] default-type is type 
  ; 

create crlf 13 C, 10 C,
create lf 10 C,
( create cr 13 C,)

: init_ports
1 INPUT pinmode
2 INPUT pinmode
3 INPUT pinmode
4 INPUT pinmode
5 INPUT pinmode
6 INPUT pinmode
7 INPUT pinmode
8 INPUT pinmode
9 INPUT pinmode
10 INPUT pinmode
11 INPUT pinmode
12 INPUT pinmode
13 INPUT pinmode
14 INPUT pinmode
15 INPUT pinmode
16 INPUT pinmode
17 INPUT pinmode
18 INPUT pinmode
41 INPUT pinmode
42 INPUT pinmode
;

init_ports

create crlf 13 C, 10 C,
: RECORDFILE
 bl parse
 W/O CREATE-FILE throw >R
 BEGIN
 tib #tib accept
 tib over
 S" <EOF>" startswith?
 DUP IF
 swap drop
 ELSE
 swap
 tib swap
 R@ WRITE-FILE throw
 crlf 2 R@ WRITE-FILE throw
 THEN
 UNTIL
 R> CLOSE-FILE throw
;

: 2SWAP >R -ROT R> -ROT ;

: displayText { text x y tColor bgColor datum }
	tColor rgb565 bgColor rgb565 setTextColor
	datum setTextDatum
	text s>z x y drawString 
;
	
: isItTrue 0 <> ;
: isItFalse 0 = ;

-1 value socketStatus
: socketOff { port } socketStatus -1 = if port 1 + c@ 0 digitalwrite port 0 + c@ 1 digitalwrite 50 ms port 0 + c@ 0 digitalwrite 0 to socketStatus then  ;
: socketOn  { port } socketStatus  0 = if port 0 + c@ 0 digitalwrite port 1 + c@ 1 digitalwrite 50 ms port 1 + c@ 0 digitalwrite -1 to socketStatus then  ;

( routines i'm not sure about )

: nop ;
: setRotation dup setRotation to _rotation ;
: getRotation _rotation ;
: cleartouch nop ;

: pick ( x0 i*x u.i -- x0 i*x x0 )
  dup 0= if drop dup exit then  swap >r 1- recurse r> swap ;

: nDup dup 1- to tempValue 0 do tempValue pick loop ;
: nFdup dup 1- to tempValue 0 do tempValue fpick loop ;

: setBaseColor drop ;
( : setTextColor swap to textColor textColor swap setTextColor ; )
: setBgColor dup to bgColor setBaseColor ;
$0000f setBgColor
$fffff bgColor setTextColor

:  tftdrawGraph { x y w h cols rows bgc gc }
             x y w h bgc fillRect
			 cols 0 do x w cols / i * +  y   h  gc vLine loop
			 rows 0 do x   y h rows / i * +  w    gc hline loop 
			 x y w h gc drawRect
			 ;

: plotDataF ( xVal yVal xMin xMax yMin yMax pColor )
             fSwap 0.0e 100.0e 0.0e 240.0e mapFloat 0.5e f+ f>s   0.0e 100.0e 160.0e 0.0e mapFloat 0.5e f+  f>s  rot  ;			

: noShowError ( a n n -- ) drop drop drop ;
: noerrors ( a n n -- )
   if drop drop -1 throw then ;
   
( ' noErrors  internals 'notfound  ! )
forth definitions

variable cmd 64 allot
also serial
: ser2emit ( n -- ) >r rp@ 1 serial2.write rdrop ;
: ser2cr 13 ser2emit drop nl ser2emit drop ;
: ser2type serial2.write drop ;
: ser2typeCR ser2type ser2cr ;
: ser2space bl ser2emit ;

: getSerial serial.available 0 > if cmd serial.available serial.readBytes cmd swap evaluate then ;
: getSerial2 serial2.available 0 > if cmd serial2.available serial2.readBytes cmd swap evaluate then ;
: ser2read serial2.readBytes drop ;
: sendFloat ( r -- ) <# #fs #> ser2type s" e" ser2typeCR ;
: sendTOS ( n -- ) <# #s #>  ser2typeCR ;
: ser2wait begin serial2.available 0 > until ;
: ser2flush BEGIN serial2.available 0 > WHILE cmd 1 serial2.readbytes drop REPEAT ;

 ( n1, n0, fp[-3], fp[-2], fp[-1], *fp )
forth definitions
: CtoF 1.8000e f* 32.00e f+ ;
: screenInit cls ;
: stopCheck  key? key 13 = if exit then ;
: getTos ( -- n ) s" sendTOS" ser2typecr ser2wait getSerial2 ;
: getFloat ( -- r ) s" sendFloat" ser2typecr ser2wait getSerial2 ;

-1 value previewGadgets

: drawrj45  previewGadgets if 
			z" /rj45.jpg" 0 0 drawSPIFFjpg
			z" /rj45.jpg" 64 0 drawSPIFFjpg
			z" /rj45.jpg" 128 0 drawSPIFFjpg
			z" /rj45.jpg" 192 0 drawSPIFFjpg
			z" /rj45.jpg" 256 0 drawSPIFFjpg
			else
			cls
			then
;

: setPreviewGadgets to previewGadgets ;	
-1 setPreviewGadgets drawRj45
		 
include /spiffs/pwm.fs
include /spiffs/pid.fs
include /spiffs/buttons.fs
include /spiffs/sliders.fs
include /spiffs/rotaryEncoder.fs
include /spiffs/inputGadgets.fs
include /spiffs/meters.fs
include /spiffs/radar.fs	
include /spiffs/gyro.fs
include /spiffs/outputGadgets.fs
include /spiffs/rcServo.fs	
include /spiffs/fileops.fs

( s" text" string $display )
: string ( a0 len )
      CREATE , , 
     DOES>
		>r
		r@ 4 + @   ( a0 )
		r> @  ( len )
		;
	 
: waitForHighPulse { port i/o } begin port i/o  + 1 - c@  digitalread 1 = until ;
: waitForLowPulse { port i/o } begin port i/o  + 1 - c@  digitalread 0 = until ;

: readPushButton { port i/o } port i/o + 1 - c@ digitalread 0 = ;

0 value wire1scl
0 value wire1sda
: clearWire1 wire1scl 0 <> if wire1scl input pinmode 0 to wire1scl then wire1sda 0 <> if wire1sda input pinmode 0 to wire1sda then ;

wire also oled also
: oledinitport { port } wire1.end clearWire1  port 3 + c@ port 2 + c@  wire1.begin 0 oledaddr !  port 3 + c@ to wire1sda port 2 + c@  to wire1scl oledinit ;

: oledClsPort { port } wire1.end clearWire1  port 3 + c@ port 2 + c@  wire1.begin 0 oledaddr ! 
			   port 3 + c@ to wire1sda port 2 + c@  to wire1scl oledcls oleddisplay ;

: OledSelectPort { port } wire1.end clearWire1  port 3 + c@ port 2 + c@  wire1.begin 0 oledaddr !  port 3 + c@ to wire1sda port 2 + c@  to wire1scl oledinit ;

create rfidDataStore 16 allot
: rfidClearDataStore s"                 " rfidDataStore swap cmove ;
: RFIDSelectPort  { port } wire1sda 42 <> wire1scl 41 <>  and if ." Looking for RFID Card..." cr wire1.end clearWire1  port 3 + c@ port 2 + c@  wire1.begin  port 3 + c@ to wire1sda port 2 + c@  to wire1scl then rfidInit ;

: RFIDgetBlock ( block -- ) rfidReadBlock drop rfidGetData ;

: displayBlock 16 0 do dup i + c@ dup 0 = if drop else emit then loop drop ;

: displayStore 16 0 do dup i + c@ dup 0 = if drop else emit then loop drop ;

: rfidWriteDataBlock { block rfiddata length } rfidClearDataStore rfiddata rfidDataStore length cmove rfiddatastore block rfidwriteblock ;
forth

create _wordtoexecute 750 allot 
0 value _counter
: incrCounter _counter 1+ to _counter ;

: rfidDisplayCardData rfidReadID if 64 4 do i 4 mod 3 <> if i rfidAuthBlock drop rfidReadBlock drop drop rfidGetData displayBlock then loop then ; 

: rfidReadCardExecute rfidReadID  if 0 to _counter 64 4 do i 4 mod 3 <> if i rfidAuthBlock drop rfidReadBlock drop drop rfidGetData 16 0 do dup i + c@ dup 0 <> if _wordtoexecute _counter + c! incrCounter else drop then loop drop then loop then _wordtoexecute _counter evaluate   ; 

CREATE data-chunk 16 ALLOT

VARIABLE p-data       ( Pointer to the source data )
VARIABLE data-len     ( Remaining length of source data )
VARIABLE current-block ( Current Mifare block number to write )
	
: ?trailer? ( u-block# -- f )
  4 MOD 3 = ;

: write-string-to-card ( c-addr u-len -- )
  data-len !      ( Save total length )
  p-data !        ( Save start address of data )
  4 current-block ! ( We start writing at block 4 )

  BEGIN
    data-len @ 0 > ( Loop as long as there are bytes remaining )
  WHILE
    current-block @ 63 > IF
      ." Error: Ran out of available blocks." CR
      ." Data writing incomplete." CR
      EXIT ( Abort the word )
    THEN

    current-block @ ?trailer? IF
      1 current-block +! ( Increment block number and loop again )
    ELSE
      data-chunk 16 0 FILL ( Clear buffer to ensure 0-padding )
      data-len @ 16 MIN 
      
      DUP 0 > IF ( Only copy if there's anything left )
        p-data @ data-chunk rot CMOVE ( Copy data to buffer )
      THEN  ( DROP )
      current-block @ rfidAuthBlock drop drop data-chunk current-block @   RfidWriteBlock
      IF ( Write was successful )
        16 p-data +!        ( Advance data source pointer by 16 )
        -16 data-len +!     ( Decrement remaining length by 16 )
        1 current-block +!  ( Advance to the next block number )
      ELSE
        ." Error: Failed to write to block " current-block @ . CR
        EXIT ( Abort the word )
      THEN
    THEN
  REPEAT

  ." Data writing complete." CR ;

: deadzone { diff N0 N1 } n0 n1 - abs diff  <  if 0 else n0 n1 - diff >= if 1 else n0 n1 - diff negate <= if -1 then then then  ;
  
(  : rfidPortP5 P5 RFIDSelectPort rfidInit ; )

TC_DATUM settextdatum
	z" StemStacks" 160 160 4 drawCenterString
	z" ssv3.31 scv0.52.pb" 275 300 1 drawCenterString	
	
( \ rfidPortP5  )
( \ rfidReadCardExecute  )


: marker ;
 

	
	
	


	
	
	

	
	