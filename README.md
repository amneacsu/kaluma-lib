##

TypeScript declarations for [Kaluma](https://kalumajs.org/), a tiny and efficient JavaScript runtime for RP2040 and RP2350.

### Issues with installing and building

1. If node-gyp fails to build dependencies, it may be because of a bad Xcode upgrade:
https://github.com/nodejs/node/issues/55023

### Storage (config)

storage.setItem('MODBUS_IP', '192.168....');
storage.setItem('WIFI_SSID', 'MyHome');
storage.setItem('WIFI_PASSWORD', '12345678');
storage.setItem('WIFI_SECURITY', 'WPA2_WPA_PSK');

### Firmware

* https://github.com/kaluma-project/kaluma/releases/download/1.2.1/kaluma-rp2-pico-1.2.1.uf2
* https://datasheets.raspberrypi.com/soft/flash_nuke.uf2 (use this when the board is stuck and won't flash)

### Docs?

https://modbussimulator.com/blog/modbus-function-code-03-read-holding-registers
? https://gist.github.com/leodutra/63ca94fe86dcffee1bab
https://www.sigenergy.com/uploads/us_download/1755488219226583.pdf

Fonts:
? https://ha1tch.github.io/bdf-fonts/font_catalogue.html
? https://github.com/kaluma-project/kameleon-fontconv
? https://github.com/niklauslee/simple-fonts

### Pinout

Screen:

- CLK: 14 (GP10)
- CS:  17 (GP13)
- DIN: 15 (GP11)
- VCC: 40 (VBUS 5V)

Rotary encoder:

- CLK: 24 (GP18)
- DT:  25 (GP19)
- SW:  26 (GP20)
- +:   36 (3V3 Out)
