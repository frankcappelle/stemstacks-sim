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
   create , , , DOES> 
   >r 
   r@ 8 + @ 
   r@ 4 + @ 
   r@ @  
   hslide dup 
   r> ! ;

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
