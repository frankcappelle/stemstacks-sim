variable Kp
variable Ki
variable Kd
variable INTEGRAL
variable PREV-ERROR

: PID-UPDATE ( setpoint process_variable -- output )
  -
  DUP DUP
  KP @ * SWAP
  INTEGRAL @ + DUP INTEGRAL ! KI @ * + SWAP
  PREV-ERROR @ - KD @ * +
  DUP PREV-ERROR !
;