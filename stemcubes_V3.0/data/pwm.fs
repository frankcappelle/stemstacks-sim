


create portSupport 8 allot
create pwmStack 0 c, 1 c, 2 c, 3 c, 4 c, 5 c, 6 c, 7 c,
create pwmStackPtr 0 c,
: popPwm pwmStack pwmStackPtr c@ + c@ pwmStackPtr c@ 1 + pwmStackPtr c! ;
: resetPwm 0 pwmStackPtr c! ;
resetpwm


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
	