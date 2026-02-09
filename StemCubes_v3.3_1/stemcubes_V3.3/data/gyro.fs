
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

