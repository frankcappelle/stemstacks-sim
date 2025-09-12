

void drawRadialMeter(uint16_t x, uint16_t y, float startScale, float endScale, const char *units)
{
  tft.setTextSize(1);

  // strncpy(label, units, 8);
  tft.fillRect(x, y, 239, 239, 0xBDF7);
  tft.fillRect(x + 5, y + 3, 230, 230, TFT_WHITE);
  tft.setTextColor(TFT_BLACK);  // Text colour

  // Draw ticks every 5 degrees from -50 to +50 degrees (250 deg. FSD swing)
  for (int i = -125; i < 126; i += 5) {
    // Long scale tick length
    int tl = -15;

    // Coordinates of tick to draw
    float sx = cos((i - 90) * 0.0174532925);
    float sy = sin((i - 90) * 0.0174532925);
    uint16_t x0 = x + sx * (100 + tl) + 120;
    uint16_t y0 = y + sy * (100 + tl) + 120;
    uint16_t x1 = x + sx * 100 + 120;
    uint16_t y1 = y + sy * 100 + 120;


    // Short scale tick length
    if (i % 25 != 0) tl = -8;

    // Recalculate coords in case tick length changed
    x0 = x + sx * (100 + tl) + 120;
    y0 = y + sy * (100 + tl) + 120;
    x1 = x + sx * 100 + 120;
    y1 = y + sy * 100 + 120;

    // Draw tick
    tft.drawLine(x0, y0, x1, y1, TFT_BLACK);

    // Check if labels should be drawn, with position tweaks
    if (i % 25 == 0) {
      // Calculate label positions
      x0 = x + sx * (100 + tl - 10) + 120;
      y0 = y + sy * (100 + tl - 10) + 120;
      tft.setTextDatum(5);
      switch (i / 25) {
        case -5: tft.drawString("0", x0, y0, 1); break;
        case -4: tft.drawString("10", x0, y0, 1); break;
        case -3: tft.drawString("20", x0, y0, 1); break;
        case -2: tft.drawString("30", x0, y0, 1); break;
        case -1: tft.drawString("40", x0, y0, 1); break;
        case  0: tft.drawString("50", x0, y0, 1); break;
        case  1: tft.drawString("60", x0, y0, 1); break;
        case  2: tft.drawString("70", x0, y0, 1); break;
        case  3: tft.drawString("80", x0, y0, 1); break;
        case  4: tft.drawString("90", x0, y0, 1); break;
        case  5: tft.drawString("100", x0, y0, 1); break;
      }
    }
    // Now draw the arc of the scale
    sx = cos((i + 5 - 90) * 0.0174532925);
    sy = sin((i + 5 - 90) * 0.0174532925);
    x0 = x + sx * 100 + 120;
    y0 = y + sy * 100 + 120;
    // Draw scale arc, don't draw the last part
    tft.drawLine(x0, y0, x1, y1, TFT_BLACK);
  }
  tft.setTextSize(1.5);
//  tft.setTextDatum(bottom_center);
  tft.drawString(units, x + 120, y + 220, 1); // Units at bottom right
  //tft.drawCentreString(mlabel, x + 120, y + 80, 1);          // Comment out to avoid font 4
  tft.drawRect(x + 5, y + 3, 230, 230, TFT_BLACK);           // Draw bezel line
}

// #########################################################################
// Update needle position
// This function is blocking while needle moves, time depends on ms_delay
// 10ms minimises needle flicker if text is drawn within needle sweep area
// Smaller values OK if text not in sweep area, zero for instant movement but
// does not look realistic... (note: 100 increments for full scale deflection)
// #########################################################################
void updateRadialNeedle(uint16_t x, uint16_t y, float val, float startScale, float endScale, float oldval)
{
  uint16_t osx, osy;
  uint16_t value = (val - startScale) * ( 100.0 / ( endScale - startScale ));
  uint16_t old_analog = (oldval - startScale) * ( 100.0 / ( endScale - startScale ));
  tft.setTextSize(1.5);
  tft.setTextColor(TFT_BLACK, TFT_WHITE);
  char buf[10];
  dtostrf(val, 8, 2, buf);
//  tft.setTextDatum(bottom_center);
  tft.drawString(buf, x + 107, y + 195, 1);

  if (value < -10) value = -10; // Limit value to emulate needle end stops
  if (value > 110) value = 110;

  float sdeg = map(old_analog, -10, 110, -240, 60); // Map value to angle
  float sx = cos(sdeg * 0.0174532925);
  float sy = sin(sdeg * 0.0174532925);
  //float tx = tan((sdeg + 90) * 0.0174532925);

//  float ltx = tx;
  osx = sx * 67 + 120;
  osy = sy * 67 + 120;
  // Erase old needle image
  tft.drawLine(x + 119 , y + 120, x + osx - 1, y + osy, TFT_WHITE);
  tft.drawLine(x + 120 , y + 120, x + osx, y + osy, TFT_WHITE);
  tft.drawLine(x + 121 , y + 120, x + osx + 1, y + osy, TFT_WHITE);
  
  // Re-plot text under needle
  tft.setTextColor(TFT_BLACK);
  // tft.drawCentreString(mlabel, mx[meternum] + 120, my[meternum] + 80, 1); // // Comment out to avoid font 4
  sdeg = map(value, -10, 110, -240, 60); // Map value to angle
  sx = cos(sdeg * 0.0174532925);
  sy = sin(sdeg * 0.0174532925);
  //tx = tan((sdeg + 90) * 0.0174532925);

  //ltx = tx;
  osx = sx * 67 + 120;
  osy = sy * 67 + 120;

  // Draw the needle in the new position, magenta makes needle a bit bolder
  // draws 3 lines to thicken needle
  tft.drawLine(x + 119 , y + 120, x + osx - 1, y + osy, TFT_RED);
  tft.drawLine(x + 120 , y + 120, x + osx, y + osy, TFT_MAGENTA);
  tft.drawLine(x + 121 , y + 120, x + osx + 1, y + osy, TFT_RED);
  tft.fillCircle(x+120, y+120, 3,TFT_RED); 
}
