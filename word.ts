import { UnsignedByte } from "./byte.ts";

/** Represents a 16-bit word. */
export class Word {
  static readonly MAX_VALUE = 0xffff;
  static readonly MIN_VALUE = 0;

  readonly value: number;
  readonly lowByte: UnsignedByte;
  readonly highByte: UnsignedByte;

  constructor(value: number);
  constructor(lowByte: UnsignedByte, highByte: UnsignedByte);
  constructor(value: number | UnsignedByte, highByte?: UnsignedByte) {
    if (typeof value === "number") {
      this.value = value;
      this.lowByte = new UnsignedByte(this.value & 0xff);
      this.highByte = new UnsignedByte((this.value >> 8) & 0xff);
    } else {
      this.lowByte = value;
      this.highByte = highByte ?? new UnsignedByte(0);
      this.value = this.lowByte.value | (this.highByte?.value << 8);
    }

    if (this.value < Word.MIN_VALUE || this.value > Word.MAX_VALUE) {
      throw new Error(`Value ${this.value} is out of range for a word.`);
    }
  }

  toString(radix: number = 10): string {
    if (radix === 2) return this.value.toString(2).padStart(16, "0");
    return this.value.toString(radix);
  }

  static parse(s: string, radix?: number): Word {
    const value = parseInt(s, radix);
    return new Word(value);
  }
}
