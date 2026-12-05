import { BufferedGraphicsContext } from 'graphics';
import { SPI } from 'spi';
import font from '../fonts/mini';

const MAX7219_TEST = 0x0f;
const MAX7219_BRIGHTNESS = 0x0a;
const MAX7219_SCANLIMIT = 0x0b;
const MAX7219_DECODEMODE = 0x09;
const MAX7219_SHUTDOWN = 0x0c;

type Intensity = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15;
type ScanLimit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export class MAX7219 {
  private cs: Pin;
  private devices: Pin;
  private context?: BufferedGraphicsContext;
  private spi: SPI;

  constructor(bus: SPIBus, cs: Pin, devices?: number) {
    this.cs = cs;
    this.devices = devices ?? 1;
    this.spi = new SPI(bus, {
      sck: 10,
    });
  }

  getContext() {
    if (!this.context) {
      const width = this.devices * 8;
      const height = 8;

      this.context = new BufferedGraphicsContext(width, height, {
        rotation: 0,
        bpp: 1,
        display: (buffer) => {
          for (let y = 0; y < 8; y += 1) {
            const m = 1 << y;
            const mf = (x: number) => x & m ? 1 : 0;
            const payload = new Uint8Array(8);
            for (let d = 0; d < this.devices; d += 1) {
              const start = d * 8;
              const v1 = buffer.slice(start, start + 8);
              const v2 = v1.map(mf);
              const value = parseInt(v2.join(''), 2);
              payload[d * 2] = y + 1;
              payload[d * 2 + 1] = value;
            }

            digitalWrite(this.cs, LOW);
            this.spi.send(payload);
            digitalWrite(this.cs, HIGH);
          }
        },
      });
    }
    return this.context;
  }

  setup() {
    pinMode(this.cs, OUTPUT);
    digitalWrite(this.cs, HIGH);
    this.cmd(MAX7219_SHUTDOWN, 0x00);
    this.cmd(MAX7219_TEST, 0x00);
    this.cmd(MAX7219_SCANLIMIT, 0x07);
    this.cmd(MAX7219_DECODEMODE, 0x00);
    this.cmd(MAX7219_BRIGHTNESS, 0x01);
    this.cmd(MAX7219_SHUTDOWN, 0x01);
  }

  private cmd(op: number, data: number) {
    digitalWrite(this.cs, LOW);
    for (var d = 0; d < this.devices; d++) {
      this.spi.transfer(new Uint8Array([op, data]));
    }
    digitalWrite(this.cs, HIGH);
  }

  write(data: Uint8Array) {
    for (var r = 0; r < 8; r++) {
      digitalWrite(this.cs, LOW);
      for (var d = 0; d < this.devices; d++) {
        this.spi.transfer(new Uint8Array([r + 1, data[r * this.devices + d]]));
      }
      digitalWrite(this.cs, HIGH);
    }
  }

  on() {
    this.cmd(MAX7219_SHUTDOWN, HIGH);
  }

  off() {
    this.cmd(MAX7219_SHUTDOWN, LOW);
  }

  setScanLimit(limit: ScanLimit) {
    this.cmd(MAX7219_SCANLIMIT, limit);
  }

  setIntensity(intensity: Intensity) {
    this.cmd(MAX7219_BRIGHTNESS, intensity);
  }

  setTestMode(mode: boolean) {
    this.cmd(MAX7219_TEST, mode ? HIGH : LOW);
  }

  text(str: string) {
    this.getContext().clearScreen();
    this.getContext().setFont(font);
    this.getContext().drawText(1, 1, str);
    this.getContext().display();
  }
}
