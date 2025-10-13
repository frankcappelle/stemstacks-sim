

: mountSD 40 sdinit s" /sd/main.sst" file-exists? if
             ." SD-Card Mounted! " 
			 else ." No SD Card "
			 then ;

0 value _fh

: appendToFile  {  a0 len }
	a0 len file-exists? -1 <> if
	a0 len w/o create-file 2drop 
	then
	a0 len w/o open-file drop to _fh 
	_fh file-size drop
	_fh reposition-file drop
	_fh write-file drop
	_fh close-file drop 
;