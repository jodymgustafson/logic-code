import { Byte, ByteBits, UnsignedByte } from "./byte.ts";
import { addBytes } from "./byteAdder.ts";
import { not } from "./logic.ts";

const one = new UnsignedByte(1);

export function onesComplement(value: Byte): Byte {
  return new UnsignedByte(value.bits.map((bit) => not(bit)) as ByteBits);
}

export function twosComplement(value: Byte): Byte {
  return addBytes(onesComplement(value), one).sum;
}
