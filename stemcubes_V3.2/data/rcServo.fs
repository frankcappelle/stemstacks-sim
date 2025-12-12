420 value servoLow   1780 value servoHigh

: moveServo { val port servo } portSupport port servo 1 - + c@ + c@ val 0 180 servoLow servoHigh map ledcwrite ;