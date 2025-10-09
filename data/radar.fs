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
