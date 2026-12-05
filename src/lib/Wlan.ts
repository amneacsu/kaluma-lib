import { WiFi } from 'wifi';

export class Wlan {
  wifi: WiFi;

  constructor() {
    this.wifi = new WiFi();

    this.wifi.on('disconnected', () => {
      console.log('Wifi disconnected.');
    });
  }

  async connect() {
    return new Promise<void>((resolve, reject) => {
      console.log('Connecting to wifi...');

      this.wifi.connect(async (err) => {
        if (err) {
          reject(err);
          return;
        }

        const connection = await this.getConnection();
        if (!connection) {
          console.log('Retrying wifi connection...');
          await this.connect();
        } else {
          console.log('Connected to wifi.');
        }
        resolve();
      });
    });
  }

  async getConnection() {
    return new Promise<{} | undefined>((resolve, reject) => {
      this.wifi.getConnection((err, connectInfo) => {
        if (err) reject(err);
        else resolve(connectInfo);
      });
    });
  }

  async reset() {
    return new Promise<void>((resolve) => {
      this.wifi.reset(resolve);
    });
  }

  async disconnect() {
    return new Promise<void>((resolve) => {
      this.wifi.disconnect(resolve);
    });
  }
}
