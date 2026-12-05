##

TypeScript declarations for [Kaluma](https://kalumajs.org/), a tiny and efficient JavaScript runtime for RP2040 and RP2350.

### Issues with installing and building

1. If node-gyp fails to build dependencies, it may be because of a bad Xcode upgrade:
https://github.com/nodejs/node/issues/55023

### Firmware

* https://github.com/kaluma-project/kaluma/releases/download/1.2.1/kaluma-rp2-pico-1.2.1.uf2
* https://datasheets.raspberrypi.com/soft/flash_nuke.uf2 (use this when the board is stuck and won't flash)
