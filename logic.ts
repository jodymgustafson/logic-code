export type Bit = 0 | 1;

export function and(a: Bit, b: Bit): Bit {
  return (a && b) ? 1 : 0;
}

export function or(a: Bit, b: Bit): Bit {
  return (a || b) ? 1 : 0;
}

export function not(a: Bit): Bit {
  return a ? 0 : 1;
}

export function nand(a: Bit, b: Bit): Bit {
  return not(and(a, b));
}

export function nor(a: Bit, b: Bit): Bit {
  return not(or(a, b));
}

export function xor(a: Bit, b: Bit): Bit {
  return and(or(a, b), nand(a, b));
}
