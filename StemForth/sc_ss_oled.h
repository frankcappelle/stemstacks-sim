
#include <ss_oled.h>

//#define SDA_PIN 21
//#define SCL_PIN 22
#define RESET_PIN -1
#define OLED_ADDR -1
#define FLIP180 0
#define INVERT 0
#define USE_HW_I2C 0
//#define MY_OLED OLED_128x64 
static uint8_t ucBackBuffer[1024];
SSOLED ssoled[4];
BBI2C bbi2c;
#define OPTIONAL_SS_OLED\
  Y(testoled,  Serial.print("hello");)\
  Y(ss_oledInit,  oledInit(&ssoled[n2], OLED_128x64, 0x03c, 0, 0, 0, n1, n0, -1, 4000000L); oledSetBackBuffer(&ssoled[n2], ucBackBuffer); DROPn(3))\
  Y(ss_oledBuffer,oledSetBackBuffer(&ssoled[n0], ucBackBuffer);DROP)\
  Y(ss_oledShow,oledDumpBuffer(&ssoled[n0], NULL);DROP)\
  Y(ss_oledWriteString, oledWriteString(&ssoled[n6],n5,n4,n3,(char *)c7, n2, n1, n0);DROPn(8))\
  Y(ss_oledCls, oledFill(&ssoled[n0], 0, 1);DROP)\
  Y(ss_oledSetCursor, oledSetCursor(&ssoled[n2],n1,n0);DROPn(3))\
  Y(ss_oledDrawLine, oledDrawLine(&ssoled[n5],n4, n3, n2, n1, n0);DROPn(6))\
  Y(ss_oledRectangle, oledRectangle(&ssoled[n6], n5, n4, n3, n2, n1, n0);DROPn(7))\ 
  Y(ss_oledEllipse, oledEllipse(&ssoled[n6], n5, n4, n3, n2, n1, n0);DROPn(7))\
  Y(ss_oledScaledString, oledScaledString(&ssoled[n7],n6, n5, (char *)c8, n4, n3, n2, n1, n0);DROPn(9))\

// z" test" P1 c@ 1- 4 / 1+ xscroll xpos ypos fontsize ss_oledWriteSting
// z" tester" P3 c@ 1- 4 / 1+  0 0 0 1 0 1 ss_oledwritestring
//int oledInit(SSOLED *pOLED, int iType, int iAddr, int bFlip, int bInvert, int bWire, int sda, int scl, int reset, int32_t iSpeed)
// P3 c@ 1- 4 / 1+ P3 3 + c@ P3 2 + c@ ss_oledInit
//void oledSetBackBuffer(SSOLED *pOLED, uint8_t *pBuffer)
//int oledWriteString(SSOLED *pOLED, int iScroll, int x, int y, char *szMsg, int iSize, int bInvert, int bRender)
//void oledFill(SSOLED *pOLED, unsigned char ucData, int bRender)
//void oledSetCursor(SSOLED *pOLED, int x, int y)
//void oledDrawLine(SSOLED *pOLED, int x1, int y1, int x2, int y2, int bRender)
//void oledRectangle(SSOLED *pOLED, int x1, int y1, int x2, int y2, uint8_t ucColor, uint8_t bFilled) 
  
//#define DRAW_ELLIPSES
//#define DRAW_RECTS
//
//void loop() {
//  int i, x, y, x2, y2, r1, r2;
//  uint8_t ucColor;
//
//#ifdef DRAW_ELLIPSES
//  oledFill(&ssoled, 0, 1);
//  oledWriteString(&ssoled, 0, 0, 0, (char *)"Ellipses", FONT_NORMAL, 0, 1);
//  delay(2000);
//  oledFill(&ssoled, 0, 1);
//  for (i=0; i<100; i++)
//  {
//    x = random(128);
//    y = random(64);
//    r1 = random(64);
//    r2 = random(32);
//    oledEllipse(&ssoled, x, y, r1, r2, 1, 0);
//    oledDumpBuffer(&ssoled, NULL);    
//  }
//  oledFill(&ssoled, 0, 1);
//  oledWriteString(&ssoled, 0, 0, 0, (char *)"Filled Ellipses", FONT_NORMAL, 0, 1);
//  delay(2000);
//  oledFill(&ssoled, 0, 1);
//  for (i=0; i<100; i++)
//  {
//    x = random(128);
//    y = random(64);
//    r1 = random(64);
//    r2 = random(32);
//    ucColor = random(2);
//    oledEllipse(&ssoled, x, y, r1, r2, ucColor, 1);
//    oledDumpBuffer(&ssoled, NULL);
//  }
//#endif // DRAW_ELLIPSES
//
//#ifdef DRAW_RECTS
//  oledFill(&ssoled, 0, 1);
//  oledWriteString(&ssoled, 0, 0, 0, (char *)"Rectangles", FONT_NORMAL, 0, 1);
//  delay(2000);
//  oledFill(&ssoled, 0, 1);
//  for (i=0; i<100; i++)
//  {
//    x = random(128);
//    y = random(64);
//    x2 = random(128);
//    y2 = random(64);
//    oledRectangle(&ssoled, x, y, x2, y2, 1, 0);
//    oledDumpBuffer(&ssoled, NULL);
//  }
//  oledFill(&ssoled, 0, 1);
//  oledWriteString(&ssoled, 0, 0, 0, (char *)"Filled Rects", FONT_NORMAL, 0, 1);
//  delay(2000);
//  oledFill(&ssoled, 0, 1);
//  for (i=0; i<100; i++)
//  {
//    x = random(128);
//    y = random(64);
//    x2 = random(128);
//    y2 = random(64);
//    ucColor = random(2);
//    oledRectangle(&ssoled, x, y, x2, y2, ucColor, 1);
//    oledDumpBuffer(&ssoled, NULL);
//  }
//#endif // DRAW_RECTS
//
//  delay(4000);
//} /* loop() */
