
( : within -rot over swap >= -rot swap <= and ; )
: WITHIN ( test low high -- flag ) OVER - >R - R> U< ;

: withinRect  { xpos ypos x y w h }  ypos y y h + within xpos x x w + within  and ;

( : getTouch getTouch negate ;	)
: touchWithinRect { x y w h } clearTouch gettouchx gettouchy x y w h withinRect ;
: touchUP? getTouch if begin getTouch  0 = until getTouchXY else 0 0  then ;
: checkButtons touchUP? ;


: setMinMax { val min max }  val min < if min to val then  val max  > if max to val then val ;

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
	