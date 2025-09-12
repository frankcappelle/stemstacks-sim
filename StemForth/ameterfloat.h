// 0 0 0e  0.5e 0.0e 100e  z" RPM" z" 0" z" 25" z" 50" z" 75" z" 100" buildAmeter M1 
void drawAnalogMeter( uint16_t x, uint16_t y, float val, float M_SIZE, float startScale, float endScale,  const char *units, const char *s0, const char *s1, const char *s2, const char *s3, const char *s4)
{
  tft.setTextSize(M_SIZE*.75);
  tft.fillRect(x+0, y+0, M_SIZE*159, M_SIZE*79, 0xBDF7);
  tft.fillRect(x+M_SIZE*5, y+M_SIZE*4, M_SIZE*149, M_SIZE*71, TFT_WHITE);
  tft.setTextColor(TFT_BLACK);  // Text colour

  // Draw ticks every 5 degrees from -50 to +50 degrees (100 deg. FSD swing)
  for (int i = -50; i < 51; i += 5) {
    // Long scale tick length
    int tl = M_SIZE*8;

    // Coodinates of tick to draw
    float sx = cos((i - 90) * 0.0174532925);
    float sy = sin((i - 90) * 0.0174532925);
    uint16_t x0 = x + (sx * (M_SIZE*75 + tl) + M_SIZE*80);
    uint16_t y0 = y + (sy * (M_SIZE*75 + tl) + M_SIZE*100);
    uint16_t x1 = x + (sx * M_SIZE*75 + M_SIZE*80);
    uint16_t y1 = y + (sy * M_SIZE*75 + M_SIZE*100);

    // Short scale tick length
    if (i % 25 != 0) tl = M_SIZE*4;

    // Recalculate coords incase tick lenght changed
    x0 = x + (sx * (M_SIZE*75 + tl) + M_SIZE*80);
    y0 = y + (sy * (M_SIZE*75 + tl) + M_SIZE*100);
    x1 = x + (sx * M_SIZE*75 + M_SIZE*80);
    y1 = y + (sy * M_SIZE*75 + M_SIZE*100);

    // Draw tick
    tft.drawLine(x0, y0, x1, y1, TFT_BLACK);

    // Check if labels should be drawn, with position tweaks
    if (i % 25 == 0) {
      // Calculate label positions
      x0 = x + ( sx * (M_SIZE*75 + tl + 10) + M_SIZE*80);
      y0 = y + (sy * (M_SIZE*75 + tl + 10) + M_SIZE*100);
      tft.setTextDatum(1);
      
      switch (i / 25) {
        case -2: tft.setTextDatum(3); tft.drawString(s0, x0, y0, 1); break;
        case -1: tft.setTextDatum(1); tft.drawString(s1, x0, y0, 1); break;
        case  0: tft.setTextDatum(1); tft.drawString(s2, x0, y0, 1); break;
        case  1: tft.setTextDatum(1); tft.drawString(s3, x0, y0, 1); break;
        case  2: tft.setTextDatum(8); tft.drawString(s4, x0, y0, 1); break;
      }
    }

    // Now draw the arc of the scale
    sx = cos((i + 5 - 90) * 0.0174532925);
    sy = sin((i + 5 - 90) * 0.0174532925);
    x0 = x + (sx * M_SIZE*75 + M_SIZE*80);
    y0 = y + (sy * M_SIZE*75 + M_SIZE*100);
    // Draw scale arc, don't draw the last part
    if (i < 50) tft.drawLine(x0, y0, x1, y1, TFT_BLACK);
  }
  
  tft.setTextDatum(8);
  tft.drawString(units, x + (M_SIZE*160)-(M_SIZE*8), y + M_SIZE*74, 1); // Units at bottom right
  //tft.drawCentreString(units, M_SIZE*120, M_SIZE*70, 4); // Comment out to avoid font 4
  tft.drawRect(x+M_SIZE*5, y+M_SIZE*4, M_SIZE*150, M_SIZE*72, TFT_BLACK); // Draw bezel line
}

void updateAnalogNeedle( uint16_t mx, uint16_t my, float val, float M_SIZE, float startScale, float endScale,  float oldval)
{
  tft.setTextSize(M_SIZE*.75);
  if (oldval < startScale) oldval = startScale;
  if (oldval > endScale) oldval = endScale;
  uint16_t osx, osy;
  uint16_t value = (val - startScale) * ( 100.0 / ( endScale - startScale ));
  uint16_t old_analog = (oldval - startScale) * ( 100.0 / ( endScale - startScale ));
  float ltx;
  tft.setTextDatum(6);
  tft.setTextColor(TFT_BLACK, TFT_WHITE);
  char buf[8]; 
  dtostrf(val, 6, 2, buf);
  tft.drawString(buf, mx + M_SIZE*8  , my + M_SIZE*75, 1);
  
  if (value < -10) value = -10; // Limit value to emulate needle end stops
  if (value > 110) value = 110;

  float sdeg = map(old_analog, -10, 110, -150, -30); // Map value to angle
  float sx = cos(sdeg * 0.0174532925);
  float sy = sin(sdeg * 0.0174532925);
  float tx = tan((sdeg + 90) * 0.0174532925);
    ltx = tx;
    osx = (M_SIZE*(sx * 73 + 80));
    osy = (M_SIZE*(sy * 73 + 100));
  // Erase old needle image
    tft.drawLine(mx + M_SIZE*(80 + 20 * ltx - 1), my + M_SIZE*(80-6), mx + osx - 1, my + osy, TFT_WHITE);
    tft.drawLine(mx + M_SIZE*(80 + 20 * ltx), my + M_SIZE*(80-6), mx + osx, my + osy, TFT_WHITE);
    tft.drawLine(mx + M_SIZE*(80 + 20 * ltx + 1), my + M_SIZE*(80-6), mx + osx + 1, my + osy, TFT_WHITE);

//    tft.setTextColor(TFT_BLACK);
//    tft.drawString(buf, mx + 5, my + 70, 1); // // Comment out to avoid font 4 

  sdeg = map(value, -10, 110, -150, -30); // Map value to angle
  sx = cos(sdeg * 0.0174532925);
  sy = sin(sdeg * 0.0174532925);
  tx = tan((sdeg + 90) * 0.0174532925);
  
  // Store new needle end coords for next erase
    ltx = tx;
    osx = M_SIZE*(sx * 73 + 80); // bottom of needle ???
    osy = M_SIZE*(sy * 73 + 100);
    
    // Draw the needle in the new position, magenta makes needle a bit bolder
    // draws 3 lines to thicken needle
    tft.drawLine (mx + M_SIZE*(80 + 20 * ltx - 1), my + M_SIZE*(80-6), mx + osx - 1, my + osy, TFT_RED);
    tft.drawLine (mx + M_SIZE*(80 + 20 * ltx), my + M_SIZE*(80-6), mx + osx, my + osy, TFT_MAGENTA);
    tft.drawLine (mx + M_SIZE*(80 + 20 * ltx + 1), my + M_SIZE*(80-6), mx + osx + 1,my +  osy, TFT_RED);
}
