import { Bit } from "./logic.ts";

export type ByteBits = [Bit, Bit, Bit, Bit, Bit, Bit, Bit, Bit];

/**
 * Represents an 8-bit byte.
 */
export abstract class Byte {
  static readonly MAX_SIGNED_VALUE = 0b01111111;
  static readonly MIN_SIGNED_VALUE = -0b10000000;
  static readonly MAX_UNSIGNED_VALUE = 0b11111111;
  static readonly MIN_UNSIGNED_VALUE = 0;

  readonly bits: ByteBits;
  readonly value: number;
  readonly isSigned: boolean;

  constructor(bits: ByteBits, isSigned?: boolean);
  constructor(n: number, isSigned?: boolean);
  constructor(n: number | ByteBits, isSigned?: boolean);
  constructor(n: number | ByteBits, isSigned = false) {
    if (typeof n === "number") {
      this.value = n | 0;
      this.bits = byteToBits(this.value);
    } else {
      this.bits = n;
      this.value = bitsToByte(n);
    }
    this.isSigned = isSigned;
  }

  toString(radix: number = 10): string {
    if (radix === 2) return this.value.toString(2).padStart(8, "0");
    return this.value.toString(radix);
  }

  equals(byte: Byte) {
    return this.value === byte.value;
  }

  static parseUnsignedByte(s: string, radix: number = 10): UnsignedByte {
    const value = parseInt(s, radix);
    return new UnsignedByte(value);
  }

  static parseSignedByte(s: string, radix: number = 10): SignedByte {
    const value = parseInt(s, radix);
    return new SignedByte(value);
  }
}

/**
 * Represents an 8-bit signed byte.
 */
export class SignedByte extends Byte {
  constructor(bits: ByteBits);
  constructor(n: number);
  constructor(n: number | ByteBits) {
    super(n, true);

    if (
      this.value < Byte.MIN_SIGNED_VALUE ||
      this.value > Byte.MAX_SIGNED_VALUE
    ) {
      throw new Error(`Value ${n} is out of range for a signed byte.`);
    }
  }
}

/**
 * Represents an 8-bit unsigned byte.
 */
export class UnsignedByte extends Byte {
  constructor(bits: ByteBits);
  constructor(n: number);
  constructor(n: number | ByteBits) {
    super(n, false);

    if (
      this.value < Byte.MIN_UNSIGNED_VALUE ||
      this.value > Byte.MAX_UNSIGNED_VALUE
    ) {
      throw new Error(`Value ${n} is out of range for a unsigned byte.`);
    }
  }
}

function bitsToByte(n: ByteBits): number {
  return n.reduce<number>((acc, bit, i) => acc | (bit << i), 0);
}

function byteToBits(int: number): ByteBits {
  return [
    int & 1,
    (int & 2) >> 1,
    (int & 4) >> 2,
    (int & 8) >> 3,
    (int & 16) >> 4,
    (int & 32) >> 5,
    (int & 64) >> 6,
    (int & 128) >> 7,
  ] as ByteBits;
}

// /**
//  * Represents an 8-bit unsigned byte. The bits can be accessed individually using indices 0-7.
//  */
// export type IndexableUnsignedByte =
//   & UnsignedByte
//   & Readonly<Record<number, Bit>>;

// /**
//  * Represents an 8-bit signed byte. The bits can be accessed individually using indices 0-7.
//  */
// export type IndexableSignedByte = SignedByte & Readonly<Record<number, Bit>>;

// export function IndexableByte(byte: UnsignedByte): IndexableUnsignedByte;
// export function IndexableByte(byte: SignedByte): IndexableSignedByte;
// export function IndexableByte(
//   byte: UnsignedByte | SignedByte,
// ): IndexableUnsignedByte | IndexableSignedByte {
//   return new Proxy(byte, {
//     get(target, property, receiver) {
//       if (typeof property === "string" && /^[0-7]$/.test(property)) {
//         return target.bits[Number(property)];
//       }
//       return Reflect.get(target, property, receiver);
//     },
//   }) as IndexableUnsignedByte | IndexableSignedByte;
// }
