// bodmer file

/*

#define TFT_MISO 37
#define TFT_MOSI 35
#define TFT_SCLK 36
#define TFT_CS   46  // Chip select control pin
#define TFT_DC    45  // Data Command control pin
#define TFT_RST   47  // Reset pin (could connect to RST pin)
//#define TFT_RST  -1  // Set TFT_RST to -1 if display RESET is connected to
ESP32 board RST

ST7796
#define TFT_WIDTH 320
#define TFT_HEIGHT 320
#define TFT_MISO 37
#define TFT_MOSI 35
#define TFT_SCLK 36
#define TFT_CS    46   // Chip select control pin
#define TFT_DC    45  // Data Command control pin
#define TFT_RST   47  // Reset pin (could connect to RST pin)
/*#define OUTPUT            0x03
//#define PULLUP            0x04
//#define INPUT_PULLUP      0x05
//#define PULLDOWN          0x08
//#define INPUT_PULLDOWN    0x09
//#define OPEN_DRAIN        0x10
//#define OUTPUT_OPEN_DRAIN 0x12
#define ANALOG            0xC0
*/
#define TFT_NAVY $C
#define I2C_SDA 38
#define I2C_SCL 39
#define FS_NO_GLOBALS
#define nn0 ((uint16_t *)tos)
#define nn1 (*(uint16_t **)&n1)

#define TOUCH_SDA 38
#define TOUCH_SCL 39

#include <NfcAdapter.h> // Optional, for NDEF operations
#include <PN532.h>
#include <PN532_I2C.h> // Include the I2C specific header

PN532_I2C pn532i2c(Wire1);
PN532 nfc(pn532i2c);

#define TOUCH_INT 21
#define TOUCH_RST -1
#define TOUCH_WIDTH 320
#define TOUCH_HEIGHT 320
#define minimum(a, b) (((a) < (b)) ? (a) : (b))
#include "LGFX_Config.h"
#include "SPIFFS.h"
#include "driver/mcpwm.h"
#include <AsyncDelay.h>
#include <DallasTemperature.h>
#include <ESP32Encoder.h>
#include <OneWire.h>
#include <TJpg_Decoder.h>

LGFX tft;
typedef lgfx::LGFX_Sprite TFT_eSprite;

#define LOAD_GFXFF
#define setViewport(x, y, w, h, r) setClipRect(x, y, w, h)

#include <TAMC_GT911.h>
// TFT_eSprite rdr = TFT_eSprite(&tft); // radar dot
TFT_eSprite bgSprite(&tft);
TFT_eSprite btnSprite(&tft);
// TFT_eSprite canvas(&tft);
TFT_eSprite bar = TFT_eSprite(&tft);
#include "Free_Fonts.h" // Include the header file attached to this sketch
#include "ameterfloat.h"
#include "digiDisplay.h"
#include "rmeter.h"
#include <bb_imu.h> // bb_i2c adxl345 reader

BBIMU imu;
uint16_t points[4];
float msz;
// bool tft_output(int16_t x, int16_t y, uint16_t w, uint16_t h, uint16_t*
// bitmap);
uint16_t plotBuffer[320 * 2]; // radar plot buffer
float X_out, Y_out, Z_out;    // Outputs
float roll, pitch, rollF, pitchF = 0;
//============= rfid============
uint8_t uid[] = {0, 0, 0, 0, 0, 0, 0}; // Buffer to store the returned UID
uint8_t uidLength; // Length of the UID (4 or 7 bytes depending on ISO14443A
                   // card type)
uint8_t data[16];
uint8_t keya[6] = {0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF};
uint8_t dataToWrite[16];
//============================
typedef struct RadarTarget {
  float distance; // mm
  float angle;    // radians
  float speed;    // cm/s
  int16_t x;      // mm
  int16_t y;      // mm
  bool detected;
} RadarTarget;
RadarTarget target; // single target
#define LCD_BACKLIGHT_PIN 48
// MCPWM configuration
#define MCPWM_UNIT MCPWM_UNIT_0
#define MCPWM_TIMER MCPWM_TIMER_0
#define MCPWM_OPERATOR MCPWM_OPR_A
#define MCPWM_GENERATOR MCPWM_GEN_A
#define MCPWM_FREQUENCY 500 // 5 kHz frequency is good for avoiding flicker

#if __has_include("sc_ss_oled.h")
#include "sc_ss_oled.h"
#else
#define OPTIONAL_SS_OLED
#endif

TAMC_GT911 tp = TAMC_GT911(TOUCH_SDA, TOUCH_SCL, TOUCH_INT, TOUCH_RST,
                           TOUCH_WIDTH, TOUCH_HEIGHT);
bool tft_output(int16_t x, int16_t y, uint16_t w, uint16_t h, uint16_t *bitmap);

struct LedcChannelConfig {
  uint32_t freq;
  uint8_t resolution;
  uint8_t pin;
} ledc_configs[16];

void setup2() {

  tft.init();
  tft.setBrightness(255);          // Turn on backlight
  tft.setRotation(0);              // v. 3232.03302025
  tft.setClipRect(0, 0, 320, 320); // v. 3232.03302025
  tft.fillScreen(TFT_NAVY);
  tft.setCursor(10, 0, 4);
  tft.setTextColor(TFT_WHITE, TFT_NAVY);
  tp.begin();
  TJpgDec.setJpgScale(1);
  TJpgDec.setSwapBytes(true);
  TJpgDec.setCallback(tft_output);
  tp.setRotation(1);
  //  if(!SD.begin(40)){
  //        Serial.println("Card Mount Failed");
  //        return;
  //    }
  pinMode(1, INPUT_PULLUP);
  pinMode(2, INPUT_PULLUP);
  pinMode(3, INPUT_PULLUP);
  pinMode(4, INPUT_PULLUP);
  pinMode(5, INPUT_PULLUP);
  pinMode(6, INPUT_PULLUP);
  pinMode(7, INPUT_PULLUP);
  pinMode(8, INPUT_PULLUP);
  pinMode(9, INPUT_PULLUP);
  pinMode(10, INPUT_PULLUP);
  pinMode(11, INPUT_PULLUP);
  pinMode(12, INPUT_PULLUP);
  pinMode(13, INPUT_PULLUP);
  pinMode(14, INPUT_PULLUP);
  pinMode(15, INPUT_PULLUP);
  pinMode(16, INPUT_PULLUP);
  pinMode(17, INPUT_PULLUP);
  pinMode(18, INPUT_PULLUP);
  pinMode(41, INPUT_PULLUP);
  pinMode(42, INPUT_PULLUP);

 
    // Backlight control using mcpwm
    mcpwm_gpio_init(MCPWM_UNIT_0, MCPWM2B, LCD_BACKLIGHT_PIN);
    mcpwm_config_t pwm_config;
    pwm_config.frequency = MCPWM_FREQUENCY;
    pwm_config.cmpr_a = 50.0; // Start with backlight off (0% duty cycle)
    pwm_config.cmpr_b = 50.0;
    pwm_config.counter_mode = MCPWM_UP_COUNTER;
    pwm_config.duty_mode = MCPWM_DUTY_MODE_0;
    mcpwm_init(MCPWM_UNIT_0, MCPWM_TIMER_2, &pwm_config);

}
//========== RFID Start ================
void rfidInit() {
  nfc.begin();
  nfc.setPassiveActivationRetries(0xFE); // Set max retries for card detection
  nfc.SAMConfig(); // Configure the PN532 as a Secure Access Module (SAM)
}

bool rfidReadID() {
  bool success =
      nfc.readPassiveTargetID(PN532_MIFARE_ISO14443A, uid, &uidLength);
  return success;
}

// bool rfidReadBlock(uint8_t block){
//         bool success = nfc.mifareclassic_ReadDataBlock(block, data);
//         return success ;
// }

// rfidWriteBlock(4,"notmorethan16byt");
// bool rfidWriteBlock(uint8_t block, dataToWrite ){
//        bool success = nfc.mifareclassic_WriteDataBlock(block, dataToWrite);
//        return success ;
//}

bool rfidAuthBlock(uint8_t block) {
  bool success =
      nfc.mifareclassic_AuthenticateBlock(uid, uidLength, block, 0, keya);
  return success;
}

// ========== RFID End =============================
bool tft_output(int16_t x, int16_t y, uint16_t w, uint16_t h,
                uint16_t *bitmap) {
  if (y >= tft.height())
    return 0;
  tft.pushImage(x, y, w, h, bitmap);
  return 1;
}

void drawSPIFFjpg(const char *name, uint16_t x, uint16_t y) {
  uint16_t w = 0, h = 0;
  TJpgDec.getFsJpgSize(&w, &h, name); // Note name preceded with "/"
  TJpgDec.drawFsJpg(x, y, name);
}

void drawSDjpg(const char *name, uint16_t x, uint16_t y) {
  uint16_t w = 0, h = 0;
  TJpgDec.getSdJpgSize(&w, &h, name); // Note name preceded with "/"
  TJpgDec.drawSdJpg(x, y, name);
}

uint16_t readTemperatureC(uint8_t pin) {
  OneWire oneWire(pin);
  DallasTemperature sensors(&oneWire);
  sensors.begin();
  sensors.setResolution(9);
  sensors.requestTemperatures();
  float tempC = sensors.getTempCByIndex(0);
  return uint16_t(round(tempC * 100.0));
}

void drawVertSlide(int32_t x, int32_t y, int32_t vol) {
  uint8_t width = 25;
  uint8_t height = 105;
  uint8_t vol_max = 100;
  uint8_t slide_center_w = 2;

  static TFT_eSprite bar = TFT_eSprite(&tft);
  static bool create = true;

  if (create) {
    bar.createSprite(width, height);
    create = false;
  }

  bar.fillSprite(TFT_BLACK);
  bar.fillRect(12, 0, slide_center_w, height, 0x632F);
  bar.fillRect(0, vol_max - vol, width, 10, 0x6C7F);
  bar.pushSprite(x, y);
}

void drawHorizSlide(int32_t x, int32_t y, int32_t vol) {
  uint8_t width = 110;
  uint8_t height = 25;
  //  uint8_t vol_max = 100;
  uint8_t slide_center_w = 2;
  static TFT_eSprite bar = TFT_eSprite(&tft);
  static bool create = true;

  if (create) {
    bar.createSprite(width, height);
    create = false;
  }

  bar.fillSprite(TFT_BLACK);
  bar.fillRect(0, 12, width, slide_center_w, 0x632F);
  bar.fillRect(vol, 0, 10, height, 0x6C7F);
  bar.pushSprite(x, y);
}

int getTouch() {
  tp.read();
  delay(25);
  tp.read();
  return tp.isTouched * -1;
}

void getTouchXY() {
  if (getTouch()) {
    tp.read();
    delay(25);
    tp.read();
    points[0] = tp.points[0].x;
    points[1] = tp.points[0].y;
  }
}

float mapFloat(float ip, float ipmin, float ipmax, float tomin, float tomax) {
  return tomin + (((tomax - tomin) * (ip - ipmin)) / (ipmax - ipmin));
}

long RGB565(long color) { // converts RGB888 to RGB565
  return (((color & 0xf80000) >> 8) + ((color & 0xfc00) >> 5) +
          ((color & 0xf8) >> 3));
}

void newLineTFT() {
  tft.println();
  tft.setCursor(2, tft.getCursorY());
}
void displayTFT(String text) {
  // tft.setFreeFont(FF2);
  //  if (tft.getCursorX() + tft.textWidth(text) > 479-tft.textWidth(". ")){
  //      newLine();
  //    }
  //    tft.print(text);
}

void radar_setup(int RX, int TX) {
  // Serial.begin(115200);                  // Debugging
  Serial1.begin(256000, SERIAL_8N1, RX, TX);
  Serial1.setRxBufferSize(64); // Set buffer size
}

bool RadarSensor_parseData(const uint8_t *buf, size_t len) {
  if (len != 24)
    return false;

  // Only parse first 8 bytes for the first target
  int16_t raw_x = buf[0] | (buf[1] << 8);
  int16_t raw_y = buf[2] | (buf[3] << 8);
  int16_t raw_speed = buf[4] | (buf[5] << 8);
  uint16_t raw_pixel_dist = buf[6] | (buf[7] << 8);

  target.detected =
      !(raw_x == 0 && raw_y == 0 && raw_speed == 0 && raw_pixel_dist == 0);
  target.x = ((raw_x & 0x8000) ? 1 : -1) * (raw_x & 0x7FFF);
  target.y = ((raw_y & 0x8000) ? 1 : -1) * (raw_y & 0x7FFF);
  target.speed = ((raw_speed & 0x8000) ? 1 : -1) * (raw_speed & 0x7FFF);
  return true;
}
bool RadarSensor_update() {
  static uint8_t buffer[30];
  static size_t index = 0;
  static enum {
    WAIT_AA,
    WAIT_FF,
    WAIT_03,
    WAIT_00,
    RECEIVE_FRAME
  } state = WAIT_AA;
  bool data_updated = false;
  while (Serial1.available()) {
    byte byteIn = Serial1.read();
    switch (state) {
    case WAIT_AA:
      if (byteIn == 0xAA)
        state = WAIT_FF;
      break;

    case WAIT_FF:
      if (byteIn == 0xFF)
        state = WAIT_03;
      else
        state = WAIT_AA;
      break;

    case WAIT_03:
      if (byteIn == 0x03)
        state = WAIT_00;
      else
        state = WAIT_AA;
      break;

    case WAIT_00:
      if (byteIn == 0x00) {
        index = 0;
        state = RECEIVE_FRAME;
      } else
        state = WAIT_AA;
      break;

    case RECEIVE_FRAME:
      buffer[index++] = byteIn;
      if (index >= 26) { // 24 bytes data + 2 tail bytes
        if (buffer[24] == 0x55 && buffer[25] == 0xCC) {
          data_updated = RadarSensor_parseData(buffer, 24);
        }
        state = WAIT_AA;
        index = 0;
      }
      break;
    }
  }
  return data_updated;
}

ESP32Encoder encoderP1;
ESP32Encoder encoderP2;
ESP32Encoder encoderP3;
ESP32Encoder encoderP4;

#define USER_WORDS                                                             \
  X("_APPEND", _APPEND, PUSH O_APPEND)                                         \
  XV(Wire, "Wire1.begin", WIRE1_BEGIN, Wire1.begin(n1, n0); DROPn(2))          \
  XV(Wire, "Wire1.begin0", WIRE1_BEGIN0, Wire1.begin(); DROP)                  \
  XV(Wire, "Wire1.setPins", WIRE1_SETPINS, Wire1.setPins(n1, n0); DROPn(2))    \
  XV(Wire, "Wire1.end", WIRE1_END, Wire1.end();)                               \
  XV(Wire, "Wire1.setClock", WIRE1_SETCLOCK, Wire1.setClock(100000);)          \
  Y(setRxBufferSize, Serial.setRxBufferSize(n0); DROP)                         \
  Y(SDinit, SD.begin(n0); DROP)                                                \
  Y(drawSPIFFjpg, drawSPIFFjpg(c2, n1, n0); DROPn(3);)                         \
  Y(drawSDjpg, drawSDjpg(c2, n1, n0); DROPn(3);)                               \
  Y(FPICK, fp[1] = fp[-1 * n0]; ++fp; DROP)                                    \
  Y(setTextSize, tft.setTextSize(n0); DROP)                                    \
  Y(drawAnalogMeter, drawAnalogMeter(n7, n6, fp[-3], fp[-2], fp[-1], *fp, c5,  \
                                     c4, c3, c2, c1, c0);                      \
    DROPn(8); --fp; --fp; --fp; --fp;)                                         \
  Y(updateAnalogNeedle,                                                        \
    updateAnalogNeedle(n1, n0, fp[-4], fp[-3], fp[-2], fp[-1], *fp);           \
    DROPn(2); --fp; --fp; --fp; --fp; --fp;)                                   \
  Y(drawRadialMeter, drawRadialMeter(n2, n1, fp[-1], *fp, c0); DROPn(3); --fp; \
    --fp;)                                                                     \
  Y(updateRadialNeedle,                                                        \
    updateRadialNeedle(n1, n0, fp[-3], fp[-2], fp[-1], *fp);                   \
    DROPn(2); --fp; --fp; --fp; --fp;)                                         \
  Y(drawDigiDisplay, drawDigiDisplay(n1, n0); DROPn(2))                        \
  Y(updateDigiDisplay, updateDigiDisplay(n1, n0, *fp); DROPn(2); --fp;)        \
  Y(deleteSliderButton, btnSprite.deleteSprite();)                             \
  Y(CreateSliderButton, btnSprite.createSprite(n1, n0); DROPn(2))              \
  Y(sliderFillButton, btnSprite.fillRect(0, 0, 20, 30, 0);                     \
    btnSprite.fillRoundRect(0, 0, 20, 30, 5, 0xf0f0);)                         \
  Y(sliderFill, bgSprite.fillRect(0, 0, 120, 30, 0x001f);)                     \
  Y(PushSliderWcolor, btnSprite.pushSprite(n2, n1, n0); DROPn(3))              \
  Y(PushSlideWcolor, bgSprite.pushSprite(n2, n1, n0); DROPn(3))                \
  Y(setPivot, btnSprite.setPivot(n1, n0); DROPn(2))                            \
  Y(drawVertSlide, drawVertSlide(n2, n1, n0); DROPn(3))                        \
  Y(drawHorizSlide, drawHorizSlide(n2, n1, n0); DROPn(3))                      \
  Y(TFTwidth, PUSH tft.width();)                                               \
  Y(TFTheight, PUSH tft.height();)                                             \
  Y(getTouch, PUSH getTouch();)                                                \
  Y(getTouchX, getTouchXY(); PUSH points[0];)                                  \
  Y(getTouchY, getTouchXY(); PUSH points[1];)                                  \
  Y(getTouchXY, getTouchXY(); PUSH points[0]; PUSH points[1];)                 \
  Y(init, tft.init(); DROP)                                                    \
  Y(cls, tft.fillScreen(TFT_NAVY);)                                            \
  Y(clearscreen, tft.fillScreen(TFT_NAVY);)                                    \
  Y(cursor, tft.setCursor(n1, n0); DROPn(2))                                   \
  Y(cursorink, tft.setCursor(n2, n1, n0); DROPn(2))                            \
  Y(setTextFont, tft.setTextFont(n0); DROP)                                    \
  Y(TT1_font, tft.setFreeFont(&TomThumb);)                                     \
  Y(FSS9_font, tft.setFreeFont(&FreeSans9pt7b);)                               \
  Y(FSS12_font, tft.setFreeFont(&FreeSans12pt7b);)                             \
  Y(FSS18_font, tft.setFreeFont(&FreeSans18pt7b);)                             \
  Y(FSS24_font, tft.setFreeFont(&FreeSans24pt7b);)                             \
  Y(FSSB9_font, tft.setFreeFont(&FreeSansBold9pt7b);)                          \
  Y(FSSB12_font, tft.setFreeFont(&FreeSansBold12pt7b);)                        \
  Y(FSSB18_font, tft.setFreeFont(&FreeSansBold18pt7b);)                        \
  Y(FSSB24_font, tft.setFreeFont(&FreeSansBold24pt7b);)                        \
  Y(roboto6, tft.loadFont("roboto6");)                                         \
  Y(roboto9, tft.loadFont("roboto9");)                                         \
  Y(roboto12, tft.loadFont("roboto12");)                                       \
  Y(roboto14, tft.loadFont("roboto14");)                                       \
  Y(roboto16, tft.loadFont("roboto16");)                                       \
  Y(roboto20, tft.loadFont("roboto20");)                                       \
  Y(roboto24, tft.loadFont("roboto24");)                                       \
  Y(roboto30, tft.loadFont("roboto30");)                                       \
  Y(roboto60, tft.loadFont("roboto60");)                                       \
  Y(roboto100, tft.loadFont("roboto100");)                                     \
  Y(unloadfont, tft.unloadFont();)                                             \
  Y(setTextWrapX, tft.setTextWrap(true, false);)                               \
  Y(setTextColor, tft.setTextColor(n1, n0); DROPn(2))                          \
  Y(setTextDatum, tft.setTextDatum(n0); DROP)                                  \
  Y(setTextPadding, tft.setTextPadding(n0); DROP)                              \
  Y(drawCenterString, tft.drawCentreString(c3, n2, n1, n0); DROPn(4))          \
  Y(drawString, tft.drawString(c2, n1, n0); DROPn(3))                          \
  Y(drawFullString, tft.drawString(c2, n1, n0); DROPn(3))                      \
  Y(println, tft.println(c0); DROP)                                            \
  Y(print, tft.print(c0); DROP)                                                \
  Y(PrintNum, tft.print(n0); DROP)                                             \
  Y(PrintNumln, tft.println(n0); DROP)                                         \
  Y(drawCircle, tft.drawCircle(n3, n2, n1, n0); DROPn(4))                      \
  Y(setPixel, tft.drawPixel(n2, n1, n0); DROPn(3))                             \
  Y(Line, tft.drawLine(n4, n3, n2, n1, n0); DROPn(5))                          \
  Y(HLine, tft.drawFastHLine(n3, n2, n1, n0); DROPn(4))                        \
  Y(VLine, tft.drawFastVLine(n3, n2, n1, n0); DROPn(4))                        \
  Y(readPixel, n0 = tft.readPixel(n1, n0); NIP)                                \
  Y(fillCircle, tft.fillCircle(n3, n2, n1, n0); DROPn(4))                      \
  Y(setRotation, tft.setRotation(n0); DROP)                                    \
  Y(fillScreen, tft.fillScreen(n0); DROP)                                      \
  Y(drawEllipse, tft.drawEllipse(n4, n3, n2, n1, n0); DROPn(5))                \
  Y(fillEllipse, tft.fillEllipse(n4, n3, n2, n1, n0); DROPn(5))                \
  Y(drawTriangle, tft.drawTriangle(n6, n5, n4, n3, n2, n1, n0); DROPn(7))      \
  Y(fillTriangle, tft.fillTriangle(n6, n5, n4, n3, n2, n1, n0); DROPn(7))      \
  Y(drawRect, tft.drawRect(n4, n3, n2, n1, n0); DROPn(5))                      \
  Y(fillRect, tft.fillRect(n4, n3, n2, n1, n0); DROPn(5))                      \
  Y(drawRoundRect, tft.drawRoundRect(n5, n4, n3, n2, n1, n0); DROPn(6))        \
  Y(fillRoundRect, tft.fillRoundRect(n5, n4, n3, n2, n1, n0); DROPn(6))        \
  Y(Temperature, n0 = readTemperatureC(n0);)                                   \
  Y(RGB565, n0 = RGB565(n0);)                                                  \
  Y(map, n0 = map(n4, n3, n2, n1, n0); NIPn(4))                                \
  Y(mapFloat, fp[-4] = mapFloat(fp[-4], fp[-3], fp[-2], fp[-1], *fp); --fp;    \
    --fp; --fp; --fp;)                                                         \
  Y(encoderAttachP1, encoderP1.attachHalfQuad(n1, n0); DROPn(2))               \
  Y(encoderSetCountP1, encoderP1.setCount(n0); DROP)                           \
  Y(encoderCountP1, PUSH encoderP1.getCount();)                                \
  Y(encoderAttachP2, encoderP2.attachHalfQuad(n1, n0); DROPn(2))               \
  Y(encoderSetCountP2, encoderP2.setCount(n0); DROP)                           \
  Y(encoderCountP2, PUSH encoderP2.getCount();)                                \
  Y(encoderAttachP3, encoderP3.attachHalfQuad(n1, n0); DROPn(2))               \
  Y(encoderSetCountP3, encoderP3.setCount(n0); DROP)                           \
  Y(encoderCountP3, PUSH encoderP3.getCount();)                                \
  Y(encoderAttachP4, encoderP4.attachHalfQuad(n1, n0); DROPn(2))               \
  Y(encoderSetCountP4, encoderP4.setCount(n0); DROP)                           \
  Y(encoderCountP4, PUSH encoderP4.getCount();)                                \
  Y(mcpwm_Config, mcpwm_config_t pwm_config; pwm_config.frequency = n0;        \
    pwm_config.cmpr_a = 0.0; pwm_config.cmpr_b = 0.0;                          \
    pwm_config.counter_mode = MCPWM_UP_COUNTER;                                \
    pwm_config.duty_mode = MCPWM_DUTY_MODE_0;                                  \
    mcpwm_init(mcpwm_unit_t(n2), mcpwm_timer_t(n1), &pwm_config); DROPn(3))    \
  Y(mcpwm_GPIO, mcpwm_gpio_init(mcpwm_unit_t(n2), mcpwm_io_signals_t(n1), n0); \
    DROPn(3))                                                                  \
  Y(setBacklight,                                                              \
    mcpwm_set_duty(MCPWM_UNIT_0, MCPWM_TIMER_2, MCPWM_OPR_B, n0 * 1.0);        \
    DROP)                                                                      \
  Y(mcpwm_setDuty, mcpwm_set_duty(mcpwm_unit_t(n3), mcpwm_timer_t(n2),         \
                                  mcpwm_generator_t(n1), n0 * 1.0);            \
    DROPn(4))                                                                  \
  Y(accel_I2C_Setup, imu.init(n1, n0, true, 100000L);                          \
    imu.start(50, MODE_ACCEL); DROPn(2))                                       \
  Y(getGyroscopeXY, IMU_SAMPLE samp; delay(100); imu.getSample(&samp);         \
    PUSH - (atan2(samp.accel[0], sqrt(samp.accel[1] * samp.accel[1] +          \
                                      samp.accel[2] * samp.accel[2])) *        \
            180) /                                                             \
               PI;                                                             \
    PUSH(atan2(samp.accel[1], samp.accel[2]) * 180) / PI;)                     \
  Y(setupRadar, radar_setup(n1, n0); DROPn(2))                                 \
  Y(                                                                           \
      getRadar,                                                                \
      if (RadarSensor_update()) {                                              \
        PUSH target.x;                                                         \
        PUSH target.y;                                                         \
      } else {                                                                 \
        PUSH - 1;                                                              \
        PUSH - 1;                                                              \
      })                                                                       \
  Y(tftReadRect, tft.readRect(n3, n2, n1, n0, plotBuffer); DROPn(4))           \
  Y(tftWriteRect, tft.pushRect(n3, n2, n1, n0, plotBuffer); DROPn(4))          \
  Y(plotbuffer, PUSH plotBuffer;)                                              \
  X("US-TICKS", US_TICKS, PUSH micros();)                                      \
  Y(rfidInit, rfidInit();)                                                     \
  Y(rfidReadID, PUSH rfidReadID() * -1;)                                       \
  Y(rfidReadBlock, PUSH nfc.mifareclassic_ReadDataBlock(n1, data) * -1;)       \
  Y(rfidAuthBlock, PUSH rfidAuthBlock(n0) * -1;)                               \
  Y(rfidGetData, PUSH data;)                                                   \
  Y(RfidWriteBlock, memcpy((char *)data, a1, 16);                              \
    PUSH nfc.mifareclassic_WriteDataBlock(n0, data) * -1; NIPn(2))             \
  YV(ledc, ledcSetup, ledc_configs[n2].freq = n1;                              \
     ledc_configs[n2].resolution = n0; n0 = n1; NIPn(2))                       \
  YV(ledc, ledcAttachPin, ledc_configs[n0].pin = n1;                           \
     ledcAttach(n1, ledc_configs[n0].freq, ledc_configs[n0].resolution);       \
     DROPn(2))                                                                 \
  YV(ledc, ledcWriteToneChannel, ledcWriteTone(ledc_configs[n1].pin, n0);      \
     DROPn(2))                                                                 \
  // v3.2
