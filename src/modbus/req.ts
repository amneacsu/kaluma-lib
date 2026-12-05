import { split } from './split';

// Request Frame (12 Bytes):
// [ 00 01 ] [ 00 00 ] [ 00 06 ] [ 01 ] [ 03 ] [ 00 6B ] [ 00 02 ]
//   │         │         │         │      │       │         │
//   │         │         │         │      │       │         └─ Quantity: 2 (0x0002)
//   │         │         │         │      │       └─ Starting Address: 107 (0x006B)
//   │         │         │         │      └─ Function Code: 0x03
//   │         │         │         └─ Unit Identifier: 0x01
//   │         │         └─ Message Length: 6 bytes following (0x0006)
//   │         └─ Protocol Identifier: 0x0000 (Modbus Protocol)
//   └─ Transaction Identifier: 0x0001 (Echoed in response)
export const req = (opts: {
  startAddr: number
  qty: number
  txId: number;
  unitId: number;
}) => {
  const messageLength = 6;

  return new Uint8Array([
    // Transaction Identifier
    ...split(opts.txId, 2),
    // Protocol Identifier: 0x0000 (Modbus Protocol)
    0x00, 0x00,
    // Message Length: 6 bytes following (0x0006)
    ...split(messageLength, 2),
    // Unit Identifier
    opts.unitId,
    // Function Code
    0x04,
    // Starting Address
    ...split(opts.startAddr, 2),
    // Quantity
    ...split(opts.qty, 2),
  ]);
};
