

void drawDigiDisplay(uint16_t x,uint16_t y ){
  char buf[11]; 
    tft.fillRect(x, y, 239, 59, 0xdfa1);
  tft.fillRect(x + 5, y + 3, 229, 53, 0x0008);
  tft.setTextColor(0x0000);  // Text colour
  tft.setTextSize(1);
  tft.setTextDatum(6);
  dtostrf(8888.88, 9, 2, buf);
  tft.drawString(buf, x + 218, y + 30, 7);
}

void updateDigiDisplay(int16_t x,uint16_t y, float value){
  char buf[11]; 
  tft.setTextColor(0x0000);
  tft.setTextSize(1);
  tft.setTextDatum(CR_DATUM);
  dtostrf(8888.88, 9, 2, buf);
  tft.drawString(buf, x + 229, y + 30 , 7);
  tft.setTextColor(0xf9c7);
  dtostrf(value, 9, 2, buf);
  tft.drawString(buf, x + 229, y + 30 , 7);
}
