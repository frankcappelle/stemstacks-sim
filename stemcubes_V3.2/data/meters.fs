( 0 0 0.0e 0.0e 100.0e z" Volts" z" 0" z" 25" z" 50" z" 75" z" 100" buildAMeter m1 )	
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