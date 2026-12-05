export const split = (n: number, length: number) => {
  let bin = (n >>> 0).toString(2).padStart(length * 8, '0');
  const bytes: string[] = [];

  while (bin.length) {
    bytes.push(bin.slice(0, 8));
    bin = bin.slice(8);
  }

  return bytes.map((b) => parseInt(b, 2));
};
