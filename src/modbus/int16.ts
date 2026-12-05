export const int16 = (buf: Uint8Array) => {
  return buf.reverse().reduce((acc, n, i) => {
    return acc + n * Math.pow(256, i);
  }, 0);
};
