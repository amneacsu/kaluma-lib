import {Socket} from 'net';
import { req } from './req';
import { ModbusResponse } from './ModbusResponse';
import { int16 } from './int16';

export class Modbus {
  socket: Socket;
  unitId = 1;
  queue: {txId: number, resolve: (t: ModbusResponse) => void}[];

  constructor() {
    this.socket = new Socket();
    this.queue = [];

    this.socket.on('close', () => {
      console.log('Socket closed.');
    });

    this.socket.on('end', () => {
      console.log('end');
    });

    this.socket.on('drain', () => {
      console.log('drain');
    });

    this.socket.on('finish', () => {
      console.log('finish');
    });

    this.socket.on('error', (err) => {
      console.log('error');
      console.log(err);
    });

    this.socket.on('data', (data) => {
      try {
        this.handleData(data);
      } catch (error) {
        console.error(error);
      }
    });
  }

  async connect() {
    return new Promise<void>((resolve) => {
      console.log('Connecting to socket...');
      this.socket.connect({
        host: storage.getItem('MODBUS_IP'),
        port: 502,
      }, () => {
        console.log('Connected to socket!');
        resolve();
      });
    });
  }

  handleData(data: Uint8Array) {
    const length = int16(data.slice(4, 6));
    const tx = new ModbusResponse(data.slice(0, length + 6));
    const queued = this.queue.find((item) => item.txId === tx.txId);

    if (queued) {
      queued.resolve(tx);
      // console.log('Resolved TX', tx)
      this.queue = this.queue.filter((item) => item !== queued);
    } else {
      throw new Error(`Tx ID not queued: ${tx.txId}.`);
    }

    const rest = data.slice(length + 6);
    if (rest.byteLength > 0) this.handleData(rest);
  }

  destroy() {
    this.socket.destroy();
  }

  setUnitId(id: number) {
    this.unitId = id;
  }

  async readSoC() {
    const v = await this.readHoldingRegister(1, 30601, 1);
    return int16(v.body) / 10;
  }

  // readPV: 30035

  async readLoad() {
    const v = await this.readHoldingRegister(247, 30284, 2);
    const x = v.body.reverse();
    return (x[1] << 8) | x[0];
  }

  private get txId(): number {
    const txId = ~~(Math.random() * (2 << 15));
    return this.queue.some((i) => i.txId === txId)
      ? this.txId
      : txId;
  }

  async readHoldingRegister(unitId: number, startAddr: number, qty: number) {
    const txId = this.txId;

    this.socket.write(req({
      startAddr,
      unitId,
      qty,
      txId,
    }));

    return new Promise<ModbusResponse>((resolve) => {
      this.queue.push({txId, resolve});
    });
  }
}
