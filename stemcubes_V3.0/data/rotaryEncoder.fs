
: getRotaryEncoderButton { port } port 2 + c@ digitalRead ;


: ROTARY-ENCODER-INIT { port } previewGadgets if z" /rotary-encoder.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then
        port 2 + c@ input_pullup pinmode
		port c@ 1 - 4 / 1 +  CASE
				1 OF  2 1 encoderAttachP1 ENDOF
				2 OF  6 5 encoderAttachP2 ENDOF
				3 OF  10 9 encoderAttachP3 ENDOF
				4 OF  14 13 encoderAttachP4 ENDOF
			  ENDCASE 
		;
		