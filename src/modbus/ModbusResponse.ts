// Response Frame (13 Bytes):
// [ 00 01 ] [ 00 00 ] [ 00 07 ] [ 01 ] [ 03 ] [ 04 ] [ 02 AE ] [ 00 14 ]
//   │         │         │         │      │      │       │         │
//   │         │         │         │      │      │       │         └─ Reg 40109: 0x0014
//   │         │         │         │      │      │       └─ Reg 40108: 0x02AE
//   │         │         │         │      │      └─ Byte Count: 4 bytes
//   │         │         │         │      └─ Function Code: 0x03
//   │         │         │         └─ Unit Identifier: 0x01
//   │         │         └─ Length: 7 bytes following (0x0007)
//   │         └─ Protocol Identifier: 0x0000
//   └─ Transaction Identifier: 0x0001

import { int16 } from './int16';

export class ModbusResponse {
  data: Uint8Array;

  constructor(data: Uint8Array) {
    this.data = data;
  }

  get txId() {
    return int16(this.data.slice(0, 2));
  }

  get byteCount() {
    return this.data[8];
  }

  get body() {
    return this.data.slice(this.data.byteLength - this.byteCount);
  }
}
