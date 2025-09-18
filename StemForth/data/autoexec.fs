
(   https://espressif.github.io/arduino-esp32/package_esp32_dev_index.json  )

-1 value previewGadgets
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
: ufixed ( n -- b u ) dup >r abs <# # # 46 hold #S r> sign #> ; ( splits 4 digit number into 2 digit fixed point )

fvariable ftemp1
fvariable ftemp2
fvariable ftemp3

align CREATE  P1 1 c, 2 c, 3 c, 4 c,
align CREATE  P2 5 c, 6 c, 7 c, 8 c,
align CREATE  P3 9 c, 10 c, 11 c, 12 c,
align CREATE  P4 13 c, 14 c, 15 c, 16 c,
align CREATE  P5 17 c, 18 c, 41 c, 42 c,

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

create portSupport 8 allot
create pwmStack 0 c, 1 c, 2 c, 3 c, 4 c, 5 c, 6 c, 7 c,
create pwmStackPtr 0 c,
: popPwm pwmStack pwmStackPtr c@ + c@ pwmStackPtr c@ 1 + pwmStackPtr c! ;
: resetPwm 0 pwmStackPtr c! ;
resetpwm

2 set-precision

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

: displayText { text x y tColor bgColor textsize datum }
	tColor bgColor setTextColor
	textsize setTextSize
	datum setTextDatum
	text x y drawString 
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


: testword ." testword" ;

: setBaseColor drop ;
( : setTextColor swap to textColor textColor swap setTextColor ; )
: setBgColor dup to bgColor setBaseColor ;
$0000f setBgColor
$fffff bgColor setTextColor

( : within -rot over swap >= -rot swap <= and ; )
: WITHIN ( test low high -- flag ) OVER - >R - R> U< ;

: withinRect  { xpos ypos x y w h }  ypos y y h + within xpos x x w + within  and ;

( : getTouch getTouch negate ;	)
: touchWithinRect { x y w h } clearTouch gettouchx gettouchy x y w h withinRect ;
: touchUP? getTouch if begin getTouch  0 = until getTouchXY else 0 0  then ;
: checkButtons touchUP? ;

( Sliders )
: hSlide ( x y vol )
   TO _val
   TO y
   TO x
    x ( 5 - ) y  115 45 touchWithinRect if
	gettouchx x - 5 - 100 min 0 max to _val
	x y _val drawHorizSlide _val
	else _val
	then ;
	
( x y --  )
: buildHSlide 2dup
   0 drawHorizSlide 0
   create , , , DOES> >r r@ 8 + @ r@ 4 + @ r@ @  hslide dup r> ! ;

: vSlide ( x y vol )
    TO _val
	TO y
	TO x
	x  y  45 115 touchWithinRect if
	gettouchy y - 100 min 0 max 100 swap - to _val
	x y _val drawVertSlide _val
	else _val
	then ;

( x y -- )
: buildVSlide 2dup
   0 drawVertSlide 0
   create , , , DOES> >r r@ 8 + @ r@ 4 + @ r@ @  vslide dup r> ! ;


: buildDigiDisplay 2dup
   drawDigiDisplay
   create , , DOES> >r s>f 100e f/   ( change 4 digit fixed point to floating point number )
                    r@ 4 + @
					r> @  updateDigiDisplay ;

( x, y, float startScale, float endScale, const char *units )
: buildRadialMeter
    2 pick 2 pick 2 pick 1 fpick 1 fpick
	drawRadialMeter
	drop  ( drop Units )
	0.00e 0.00e ( dummy initial val and old )
    create  sf, sf, sf, sf, , ,  does>
	      ( val old  e  s    y  x  )
	>r  s>f 100e f/   ( change 4 digit fixed point to floating point number )
	    r@ sf!
		r@ sf@
		r@ 20 + @   ( x )
		r@ 16 + @	( y )
		r@ 12 + sf@ ( start )
		r@ 8 + sf@  ( end )
		r@  4 + sf@ ( old )
		r@ 0 + sf@ r> 4 + sf!
		updateRadialNeedle
	;

: setMinMax { val min max }  val min < if min to val then  val max  > if max to val then val ;
: g_startSong ;
: g_playNote drop drop ;
: g_endSong ;
( Meter )
( n3,n2,fp[-1],*fp,n1,n0 )
( : updateAnalogMeter ; )
( float msz,  uint16_t x, uint16_t y, float val, float startScale, float endScale, const char *units, const char *s0, const char *s1, const char *s2, const char *s3, const char *s4 )
( 0 0 0.0e 0.0e 100.0e z" Volts" z" 0" z" 25" z" 50" z" 75" z" 100" buildAMeter m1 )


: getLightSensor { ls port }
	port c@ ls +  analogRead ;
: buildAmeter  7 pick 7 pick 3 fpick 3 fpick 3 fpick 3 fpick 0.0e create sf, sf, sf, sf, sf, , , drawAnalogMeter
	 DOES>
		>r  s>f 100e f/   ( change 4 digit fixed point to floating point number )
		r@ 16 + sf!  ( store new float value )
		r@  24 + @  ( x )
		r@ 20 + @	  ( y )
		r@ 16 + sf@  ( value )
		r@ 12 + sf@  ( M Size )
		r@ 8 + sf@   ( startscale )
		r@ 4 + sf@  ( endscale )
		r@ 0 + sf@   ( old value )
		r@ 16 + sf@ r@ sf! 
		rdrop
		updateAnalogNeedle
 ;			   

( Button )
: drawButton { label x y color }
    1 setTextFont
    MC_DATUM setTextDatum
	x y 60 60 6 color fillroundrect
	x y 60 60 6 0 drawroundrect
	label x 60 2 / +   y 60 2 / + textColor color setTextColor  drawString ;

: drawButtonUp drawButton ;
	
: drawButtonDn { label x y color }
	1 setTextFont
	MC_DATUM setTextDatum
	x y 60 60 6 $fffff color -  fillroundrect
	x y 60 60 6 0 drawroundrect
	label x 60 2 / +   y 60 2 / + $fffff textColor - $fffff color - setTextColor  drawString ;
	
( z" Button" 0 0  $ff000 buildButton b1 )
: buildPushButton ( label x y color --  )
      RGB565 ( convert color to 565 )
	 3 pick 3 pick 3 pick 3 pick CREATE , , , ,
	 drawbutton
     DOES>
		>r
		r@ 12 + @  ( label )
		r@ 8 + @   ( x )
		r@ 4 + @   ( y )
		r> @  ( color )
		
     TO color TO y TO x TO label
	 
	      getTouch 	if getTouchXY y y 60 + within SWAP x x 60 + within AND 		
						if   -1 label x y color drawButtonDn then 
						else 0 label x y color drawButton then ;
	 

( 0 z" tButton" 0 0  $ff000 buildToggleButton tb1 )
: buildToggleButton ( updn label x y color --  )
	 RGB565 ( convert color to 565 )
	 0 4 pick 4 pick 4 pick 4 pick CREATE , , , , ,
	 drawbutton drop
     DOES>
		dup TO doesarrayaddr
		>r
		r@ 16 + @  	TO updn ( updn )
		r@ 12 + @  	TO label ( label )
		r@ 8 + @  	TO x ( x )
		r@ 4 + @  	TO y  ( y )
		r> @  		TO color       ( color )
	     
    getTouch 		if   getTouchXY y y 60 + within SWAP x x 60 + within AND
					if   updn
					if   0 to updn label x y color drawButton else -1 to updn label x y color drawButtonDn 
					then
						begin getTouch 5 ms  0 = until
					then
					then updn dup doesarrayaddr 16 + !  ;

: drawSlideSwitchOff { label x y swColor btnColor -- }
   swColor RGB565 TO swColor
   btnColor RGB565 TO btnColor
   x y 80 30 15 swColor fillRoundRect
   x y 80 30 15 $FFFFF drawRoundRect
   x 16 + y 15 + 14 btnColor fillCircle
   x 16 + y 15 + 14 $fffff drawCircle
   ;

: drawSlideSwitchOn { label x y swColor btnColor -- }
   swColor RGB565 TO swColor
   btnColor RGB565 TO btnColor
   x y 80 30 15 swColor fillRoundRect
   x y 80 30 15 $FFFFF drawRoundRect
   x 64 + y 15 + 14 btnColor fillCircle
   x 64 + y 15 + 14 $fffff drawCircle
   ;
   
 (  0 z" SLIDE" 10 10 $ff000 $000ff buildSlideSwitch ss1 )
: buildSlideSwitch ( state label x y swColor btnColor )
   6 ndup create , , , , , ,
   drawSlideSwitchOff drop
      DOES>
	        dup TO doesArrayAddr
			>r
			r@ 16 + @  TO label
			r@ 12 + @  TO x
			r@ 8 + @   TO y
			r@ 4 + @   TO color
			r> @       TO color1
			color RGB565 TO color
			color1 RGB565 TO color1
			doesArrayAddr 20 + @
			getTouch if   getTouchXY y y 30 + within SWAP x x 40 + within AND
            if drop label x y color color1 drawSlideSwitchOff 0 0 doesArrayAddr 20 + ! then then
			
			getTouch if  getTouchXY y y 30 +  within SWAP x 41 + x 80 + within AND
			if drop label x y color color1 drawSlideSwitchOn -1 -1 doesArrayAddr 20 + ! then then
			 ;
	
: drawRadarScreen { x y size }
    x y 80 size * 80 size * 0 fillRect  ( tft_black )
	x y 80 size * 80 size * $ffffff drawRect 
	9 0 do x   y i 10 size * * +   80 size *   $ffffff Hline loop
	9 0 do x i 10 size * * +   y   80 size *    $ffffff Vline loop
;

: putOldPlot { x y xOffset yOffset size }
	  xOffset 40 size * +   x 100 / size * +  3 - 
	  yOffset 80 size * +   y 100 / size * -  3 -
	  6 6 $000000 fillRect
	  9 0 do xOffset yOffset i 10 size * * +    80 size *   $ffffff Hline loop
	  9 0 do xOffset i 10 size * * +  yOffset   80 size *   $ffffff Vline loop  
;

: plotRadar { x y xOffset yOffset size }
      y -1 <> if
	  xOffset 40 size * +    x 100 / size * + 3 -   
	  yOffset 80 size * +    y 100 / size * - 3 -
	  6 6 $ffffff fillRect
	  else
	  drop drop drop drop drop
	  then
;

: buildRadarScreen ( x y size )
	 0 0 4 pick 4 pick 4 pick  	
     create , , , , ,
	 drawRadarScreen
	 
	 DOES>
	 >r
	 r@ 16 + @	( oldx )
	 r@ 12 + @ 	( oldy )
	 r@ 8 + @   ( xOffset )
	 r@ 4 + @   ( yOffset )
	 r@ 0 + @   ( size ) 
	 putOldPlot
	 
	 r@ 12 + !  ( new y to oldy )
	 r@ 16 + !  ( new x to oldx )
	 
	 r@ 16 + @	( new x )
	 r@ 12 + @ 	( new y )
	 r@ 8 + @   ( xOffset )
	 r@ 4 + @   ( yOffset )
	 r> @       ( size )
	 plotRadar   (  )
;

: drawGyroScreen { x y size }
    x y 100 size * 100 size * 0 fillRect  ( tft_black )
	x y 100 size * 100 size * $ffffff drawRect 
	10 0 do x   y i 10 size * * +   100 size *   $ffffff Hline loop
	10 0 do x i 10 size * * +   y   100 size *    $ffffff Vline loop
;

: plotOldGyro { x y xOffset yOffset size }
      x 90 > if 90 to x then
	  y 90 > if 90 to y then
	  x -90 < if -90 to x then
	  y -90 < if -90 to y then
	  xOffset 50 size * +   x 2 / size * +  3 - 
	  yOffset 50 size * +   y 2 /  size * -  3 -
	  6 6 $000000 fillRect
	  10 0 do xOffset yOffset i 10 size * * +    100 size *   $ffffff Hline loop
	  10 0 do xOffset i 10 size * * +  yOffset   100 size *   $ffffff Vline loop  
;

: plotNewGyro { x y xOffset yOffset size }
		x 90 > if 90 to x then
	  y 90 > if 90 to y then
	  x -90 < if -90 to x then
	  y -90 < if -90 to y then
	  xOffset 50 size * +    x 2 /  size * + 3 -   
	  yOffset 50 size * +    y 2 /  size * - 3 -
	  6 6 $ffffff fillRect
;

: buildGyroScreen ( x y size )
	 0 0 4 pick 4 pick 4 pick  	
     create , , , , ,
	 drawGyroScreen
	 
	 DOES>
	 >r
	 r@ 16 + @	( oldx )
	 r@ 12 + @ 	( oldy )
	 r@ 8 + @   ( xOffset )
	 r@ 4 + @   ( yOffset )
	 r@ 0 + @   ( size ) 
	PlotOldGyro
	 
	 r@ 12 + !  ( new y to oldy )
	 r@ 16 + !  ( new x to oldx )
	 
	 r@ 16 + @	( new x )
	 r@ 12 + @ 	( new y )
	 r@ 8 + @   ( xOffset )
	 r@ 4 + @   ( yOffset )
	 r> @       ( size )
	 plotNewGyro   (  )
;





           
\ =================================================== 
( void tftdrawGraph ( uint32_t x, uint32_t y, uint32_t w, uint32_t h, uint32_t bgColor, float xMin, float xMax, float yMin, float yMax, float xStart, float yStart, float cols, float rows, float xInc, uint32_t gridColor )
( void plotData( xValue xInc uint32_t x, uint32_t y, uint32_t w, uint32_t h, float xMin, float xMax, float yMin, float yMax, float xs, float ys, float xe, float ye, uint32_t color )

:  tftdrawGraph { x y w h cols rows bgc gc }
             x y w h bgc fillRect
			 cols 0 do x w cols / i * +  y   h  gc vLine loop
			 rows 0 do x   y h rows / i * +  w    gc hline loop 
			 x y w h gc drawRect
			 ;

: plotDataF ( xVal yVal xMin xMax yMin yMax pColor )
             fSwap 0.0e 100.0e 0.0e 240.0e mapFloat 0.5e f+ f>s   0.0e 100.0e 160.0e 0.0e mapFloat 0.5e f+  f>s  rot  ;			


(   25 25 240 160 10 10 $f000 $000f $ffff 5.0e 0.0e 100.0e 0.0e 100.0e 0.0e 0.0e buildGraph g1 )
\ : buildGraph (  x y w h cols rows bgc gc dc xInc xMin xMax yMmin yMax xVal yVal  --   )
\ 9 ndup  7 nfdup
\ create sf, sf, sf, sf, sf, sf, sf, , , , , , , , , ,
  \ drop fdrop  fdrop  fdrop  fdrop  fdrop  fdrop  fdrop  ( drop values not needed for tftdrawgraph )
 \ tftdrawGraph
 \ does>  >r 
		\ r@ 1 cells + sf@ r@ 4 cells + sf@ f> IF  ( check if xval is > xmax )
		\ r@ 5 cells + sf@ r@ 1 cells + sf!   ( rest xval to xmin and raster again  )
		\ r@ 15 cells  + @  	( x )
		\ r@ 14 cells  + @  	( y )
		\ r@ 13 cells  + @ 	( w )
		\ r@ 12 cells  + @ 	( h )
		\ r@ 11 cells  + @ 	( cols )
		\ r@ 10 cells  + @  	( rows )
		\ r@ 9 cells  + @  	( bgc )
		\ r@ 8 cells  + @  	( gc )
		\ tftdrawGraph  ( redraw graph when starting raster )
		
		\ THEN   ( draw data point/line onto graph allowing for any x and y position of graph )
		\ ( get xVal then add a store new value with xInc )
		
		\ r@ 0 cells  + sf@ ( xval )  r@ 4 cells  + sf@ ( xMax ) f> if 0.0e r@ 0 cells + sf! then 
		\ r@ 0 cells  + sf@ ( xval )
		\ fdup
		\ r@ 6 cells  + sf@ f+ r@ 0 cells + sf !  ( store incremented xval to xval )
		\ r@ 5 cells  + sf@  ( xMin ) 
		\ r@ 4 cells  + sf@  ( xMax )
		\ 0.0e 240.0e mapFloat 0.5e f+ f>s   r@ 15 cells  + @ +  ( add x pos )
		\ SWAP  f.s
		\ ( y Val is on the fstack )
		\ r@ 3 cells  + sf@  ( yMin ) 
		\ r@ 2 cells  + sf@  ( yMax )
		\ 160.0e 0.0e mapFloat 0.5e f+ f>s  r@ 14 cells + @ +
		\ r@ 7 cells  + @ ( get data color ) 
		\ pixel ( show pixel )
		\ rDrop	
\ ;

\ (   25 25 240 160 10 10 $f000 $000f $ffff 5.0e 0.0e 100.0e 0.0e 100.0e 0.0e 0.0e buildGraph g1 )
\ : buildGraph (  x y w h cols rows bgc gc dc xInc xMin xMax yMmin yMax xVal yVal  --   )
\ 9 ndup  7 nfdup
\ create sf, sf, sf, sf, sf, sf, sf, , , , , , , , , ,
  \ drop fdrop  fdrop  fdrop  fdrop  fdrop  fdrop  fdrop  ( drop values not needed for tftdrawgraph )
 \ tftdrawGraph
 \ does>  >r 
		\ r@ 1 cells + sf@ r@ 4 cells + sf@ f> IF  ( check if xval is > xmax )
		\ r@ 5 cells + sf@ r@ 1 cells + sf!   ( rest xval to xmin and raster again  )
		\ r@ 15 cells  + @  	( x )
		\ r@ 14 cells  + @  	( y )
		\ r@ 13 cells  + @ 	( w )
		\ r@ 12 cells  + @ 	( h )
		\ r@ 11 cells  + @ 	( cols )
		\ r@ 10 cells  + @  	( rows )
		\ r@ 9 cells  + @  	( bgc )
		\ r@ 8 cells  + @  	( gc )
		\ tftdrawGraph  ( redraw graph when starting raster )
		
		\ THEN   ( draw data point/line onto graph allowing for any x and y position of graph )
		\ ( get xVal then add a store new value with xInc )
		
		\ r@ 0 cells  + sf@ ( xval )  r@ 4 cells  + sf@ ( xMax ) f> if 0.0e r@ 0 cells + sf! then 
		\ r@ 0 cells  + sf@ ( xval )
		\ fdup
		\ r@ 6 cells  + sf@ f+ r@ 0 cells + sf!  ( store incremented xval to xval )
		\ r@ 5 cells  + sf@  ( xMin ) 
		\ r@ 4 cells  + sf@  ( xMax )
		\ 0.0e 240.0e mapFloat 0.5e f+ f>s   r@ 15 cells  + @ +  ( add x pos )
		\ SWAP  f.s
		\ ( y Val is on the fstack )
		\ r@ 3 cells  + sf@  ( yMin ) 
		\ r@ 2 cells  + sf@  ( yMax )
		\ 160.0e 0.0e mapFloat 0.5e f+ f>s  r@ 14 cells + @ +
		\ r@ 7 cells  + @ ( get data color ) 
		\ pixel ( show pixel )
		\ rDrop	
\ ;		
	
		
		\ r@ 15 cells  + @  	( x )
		\ r@ 14 cells  + @  	( y )
		\ r@ 13 cells  + @  	( w )
		\ r@ 12 cells  + @  	( h )
		\ r@ 11 cells  + @  	( cols )
		\ r@ 10 cells  + @  	( rows )
		\ r@ 9 cells  + @  	( bgc )
		\ r@ 8 cells  + @  	( gc )
		\ r@ 7 cells  + @  	( dc )
		\ r@ 6 cells  + sf@ ( xInc )
		\ r@ 5 cells  + sf@ ( xMin )
		\ r@ 4 cells  + sf@ ( xMax )
		\ r@ 3 cells  + sf@ ( yMin )
		\ r@ 2 cells  + sf@ ( yMax )
		\ r@ 1 cells  + sf@ ( yVal )
		\ r@ 0 cells  + sf@ ( xVal )



\ ==================================================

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
forth definitions

: readButton + c@ dup input_pullup pinmode digitalread ;


: mcpwmConfig 
  CASE
    1 OF   1 0 100 mcpwm_Config ENDOF
	2 OF   1 1 1000 mcpwm_Config ENDOF
	3 OF   1 2 500 mcpwm_Config ENDOF 
	4 OF   0 0 500 mcpwm_Config ENDOF 
	5 OF   0 1 500 mcpwm_Config ENDOF 
  ENDCASE ;
 
: mcpwmGPIO 
	CASE
	1  OF  0 2  pin 2  output pinmode 	1 0 1  mcpwm_GPIO ENDOF
	2  OF  0 1  pin 1  output pinmode 	1 0 2  mcpwm_GPIO ENDOF
	3  OF  0 4  pin 4  output pinmode 	1 1 3  mcpwm_GPIO ENDOF
	4  OF  0 3  pin 3  output pinmode 	1 1 4  mcpwm_GPIO ENDOF
	5  OF  0 6  pin 6  output pinmode 	1 2 5  mcpwm_GPIO ENDOF
	6  OF  0 5  pin 5  output pinmode 	1 2 6  mcpwm_GPIO ENDOF
	7  OF  0 8  pin 8  output pinmode 	1 3 7  mcpwm_GPIO ENDOF
	8  OF  0 7  pin 7  output pinmode 	1 3 8  mcpwm_GPIO ENDOF
	9  OF  0 10 pin 10 output pinmode	1 4 9  mcpwm_GPIO ENDOF
	10 OF  0 9  pin 9  output pinmode 	1 4 10 mcpwm_GPIO ENDOF
	11 OF  0 12 pin 12 output pinmode 	1 5 11 mcpwm_GPIO ENDOF
	12 OF  0 11 pin 11 output pinmode 	1 5 12 mcpwm_GPIO ENDOF
	13 OF  0 14 pin 14 output pinmode 	0 0 13 mcpwm_GPIO ENDOF
	14 OF  0 13 pin 13 output pinmode 	0 0 14 mcpwm_GPIO ENDOF
	15 OF  0 16 pin 16 output pinmode 	0 1 15 mcpwm_GPIO ENDOF
	16 OF  0 15 pin 15 output pinmode 	0 1 16 mcpwm_GPIO ENDOF
	17 OF  0 18 pin 18 output pinmode 	0 2 17 mcpwm_GPIO ENDOF
	18 OF  0 17 pin 17 output pinmode 	0 2 18 mcpwm_GPIO ENDOF
	41 OF  0 42 pin 42 output pinmode 	0 3 41 mcpwm_GPIO ENDOF
	42 OF  0 41 pin 41 output pinmode 	0 3 42 mcpwm_GPIO ENDOF
	ENDCASE ;
	
	
: mcpwmSetDuty { pinnum duty }
    pinnum
	CASE
	1  OF  pinnum mcpwmGPIO 1 0 0 duty mcpwm_SetDuty ENDOF
	2  OF  pinnum mcpwmGPIO 1 0 0 duty mcpwm_SetDuty ENDOF
	3  OF  pinnum mcpwmGPIO 1 0 1 duty mcpwm_SetDuty ENDOF
	4  OF  pinnum mcpwmGPIO 1 0 1 duty mcpwm_SetDuty ENDOF
	5  OF  pinnum mcpwmGPIO 1 1 0 duty mcpwm_SetDuty ENDOF
	6  OF  pinnum mcpwmGPIO 1 1 0 duty mcpwm_SetDuty ENDOF
	7  OF  pinnum mcpwmGPIO 1 1 1 duty mcpwm_SetDuty ENDOF
	8  OF  pinnum mcpwmGPIO 1 1 1 duty mcpwm_SetDuty ENDOF
	9  OF  pinnum mcpwmGPIO 1 2 0 duty mcpwm_SetDuty ENDOF
	10 OF  pinnum mcpwmGPIO 1 2 0 duty mcpwm_SetDuty ENDOF
	11 OF  pinnum mcpwmGPIO 1 2 1 duty mcpwm_SetDuty ENDOF
	12 OF  pinnum mcpwmGPIO 1 2 1 duty mcpwm_SetDuty ENDOF
	13  OF  pinnum mcpwmGPIO 0 0 0 duty mcpwm_SetDuty ENDOF
	14  OF  pinnum mcpwmGPIO 0 0 0 duty mcpwm_SetDuty ENDOF
	15  OF  pinnum mcpwmGPIO 0 0 1 duty mcpwm_SetDuty ENDOF
	16  OF  pinnum mcpwmGPIO 0 0 1 duty mcpwm_SetDuty ENDOF
	17  OF  pinnum mcpwmGPIO 0 1 0 duty mcpwm_SetDuty ENDOF
	18  OF  pinnum mcpwmGPIO 0 1 0 duty mcpwm_SetDuty ENDOF
	41  OF  pinnum mcpwmGPIO 0 1 1 duty mcpwm_SetDuty ENDOF
	42  OF  pinnum mcpwmGPIO 0 1 1 duty mcpwm_SetDuty ENDOF
	ENDCASE ;
: setPreviewGadgets to previewGadgets ;	
( GADGET INIT WORDS )
: TEMPERATURE-INIT { port } previewGadgets if z" /temp-sensor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;
: PUSH-BUTTON-INIT { port } previewGadgets if z" /push-button.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;
: SLIDE-SWITCH-INIT { port } previewGadgets if z" /slide-switch.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;
: LIGHT-LEVEL-INIT { port } previewGadgets if z" /light-sensor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;
: BRICK-MOTOR-INIT { port } previewGadgets if z" /brick-motor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
							port c@ 1- 4 / 1+  mcpwmConfig ;
: DC-MOTOR-INIT { port }    previewGadgets if z" /dc-motor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then
							port c@ 1- 4 / 1+  mcpwmConfig ;
: GYROSCOPE-INIT { port }   previewGadgets if z" /accelerometer.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
                            port 3 + c@  port 2 + c@  accel_I2C_Setup ;
: LED-ARRAY-INIT { port }   previewGadgets if z" /led-array.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;
: HALL-EFFECT-INIT { port } previewGadgets if z" /hall-effect.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;
: RADAR-INIT { port }       previewGadgets if z" /radar.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
							port 1 + c@ port 0 + c@ setupRadar ;
ledc also
: RC-SERVO-INIT { port } previewGadgets if z" /servos.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then
				poppwm portSupport port 0 + c@ + c! portSupport port 0 + c@ + c@ 50 14 ledcsetup drop port 0 + c@ portSupport port 0 + c@ + c@ ledcAttachPin
				poppwm portSupport port 1 + c@ + c! portSupport port 1 + c@ + c@ 50 14 ledcsetup drop port 1 + c@ portSupport port 1 + c@ + c@ ledcAttachPin ;
				
: REMOTE-SOCKET-INIT { port } previewGadgets if z" /remote-socket.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
                              port 0 + c@ OUTPUT pinMode port 1 + c@ OUTPUT pinMode port socketOff ;						
forth 
420 value servoLow   1930 value servoHigh
-1 setPreviewGadgets drawRj45
: moveServo { val port servo } portSupport port servo 1 - + c@ + c@ val 0 180 servoLow servoHigh map ledcwrite ;

: OLED-DISPLAY-INIT { port } previewGadgets if z" /oled-display.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then
							 port c@ 1- 4 / 1+ port 3 + c@ port 2 + c@ ss_oledInit ;

: ROTARY-ENCODER-INIT { port } previewGadgets if z" /rotary-encoder.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then
		port c@ 1 - 4 / 1 +  CASE
				1 OF  2 1 encoderAttachP1 ENDOF
				2 OF  6 5 encoderAttachP2 ENDOF
				3 OF  10 9 encoderAttachP3 ENDOF
				4 OF  14 13 encoderAttachP4 ENDOF
			  ENDCASE ;

: SPEAKER-INIT { port } previewGadgets if z" /speaker.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;
: STEP-MOTOR-INIT { port } previewGadgets if z" /step-motor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;

create buf 4 allot
0 value fn
serial also

: saveit 
    320 0 DO 
        320 0 DO 
            I J readPixel DUP 255 AND buf 1 + C! 8 RSHIFT buf  C! buf 2 Serial.write DROP 1 ms
        LOOP 1 ms
    LOOP 
; 
			
			

: mountSD 40 sdinit s" /sd/main.sst" file-exists? if
             ." SD-Card Mounted! " 
			 else ." No SD Card "
			 then ;
			 
          
: autoload 
	s" /sd/main.sst" file-exists? if 
	s" /sd/main.sst" included  then 
  ;   
	
	
	TC_DATUM settextdatum
	z" StemCubes" 160 160 drawstring	 
	1000 ms
	
	: marker ;


	
	
	

	
	