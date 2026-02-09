
: TEMPERATURE-INIT { port } previewGadgets if z" /temp-sensor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;
: PUSH-BUTTON-INIT { port } previewGadgets if z" /push-button.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
                            port 0 + c@ input_pullup pinmode
							port 1 + c@ input_pullup pinmode
							port 2 + c@ input_pullup pinmode
							port 3 + c@ input_pullup pinmode ;
							
							
: SLIDE-SWITCH-INIT { port } previewGadgets if z" /slide-switch.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;

: LIGHT-LEVEL-INIT { port } previewGadgets if z" /light-sensor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then ;

: MOISTURE-SENSOR-INIT { port } previewGadgets if z" /moisture-sensor.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then port c@ open_drain pinmode  ;


: GYROSCOPE-INIT { port }   previewGadgets if z" /accelerometer.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
                            port 3 + c@  port 2 + c@  accel_I2C_Setup ;


: HALL-EFFECT-INIT { port } previewGadgets if z" /hall-effect.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
							port 0 + c@ INPUT_PULLUP pinMode ;

: RADAR-INIT { port }       previewGadgets if z" /radar.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then 
							port 1 + c@ port 0 + c@ setupRadar ;
ledc also
				
forth 
420 value servoLow   1930 value servoHigh
-1 setPreviewGadgets drawRj45
: moveServo { val port servo } portSupport port servo 1 - + c@ + c@ val 0 180 servoLow servoHigh map ledcwrite ;



: ROTARY-ENCODER-INIT { port } previewGadgets if z" /rotary-encoder.jpg" port c@ 1-  16 *  0 drawSPIFFjpg then
        port 2 + c@ input_pullup pinmode
		port c@ 1 - 4 / 1 +  CASE
				1 OF  2 1 encoderAttachP1 ENDOF
				2 OF  6 5 encoderAttachP2 ENDOF
				3 OF  10 9 encoderAttachP3 ENDOF
				4 OF  14 13 encoderAttachP4 ENDOF
			  ENDCASE 
		;




: getMoistureSensor { port }
	port c@ analogRead 1700 3600 100 0 map ;

: getLightSensor { ls port }
	port c@ ls +  analogRead ;
	
	: readButton + 1 - c@ digitalread 0 = if -1 else 0 then ;

: waitForMagnetPulse { port }  begin port c@ digitalRead 0 = until  begin port c@ digitalRead 1 = until ;