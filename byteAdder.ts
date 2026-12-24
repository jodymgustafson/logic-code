import { Bit } from "./logic.ts";
import { Byte, ByteBits, SignedByte, UnsignedByte } from "./byte.ts";
import { and, or, xor } from "./logic.ts";

type AddBytesResult<T extends Byte> = {
  sum: T;
  carry: Bit;
};

/**
 * Add two 8-bit bytes together.
 * @param a The first byte to add.
 * @param b The second byte to add.
 * @param carryIn The carry-in bit, if any.
 * @returns The result of adding the two bytes, including the sum and carry bit.
 */
export function addBytes<T extends Byte>(
  a: T,
  b: T,
  carryIn: Bit = 0,
): AddBytesResult<T> {
  const aBits = a.bits;
  const bBits = b.bits;
  const sum = [fullAdder(aBits[0], bBits[0], carryIn)];
  sum[1] = fullAdder(aBits[1], bBits[1], sum[0].carry);
  sum[2] = fullAdder(aBits[2], bBits[2], sum[1].carry);
  sum[3] = fullAdder(aBits[3], bBits[3], sum[2].carry);
  sum[4] = fullAdder(aBits[4], bBits[4], sum[3].carry);
  sum[5] = fullAdder(aBits[5], bBits[5], sum[4].carry);
  sum[6] = fullAdder(aBits[6], bBits[6], sum[5].carry);
  sum[7] = fullAdder(aBits[7], bBits[7], sum[6].carry);

  const bits = sum.map((s) => s.sum) as ByteBits;
  const result = a.isSigned ? new SignedByte(bits) : new UnsignedByte(bits);
  return { sum: result as T, carry: sum[7].carry };
}

type BinaryAddResult = {
  sum: Bit;
  carry: Bit;
};

/**
 * Adds two bits together without a carry-in bit.
 * @param a The first bit to add.
 * @param b The second bit to add.
 * @returns The result of adding the bits, including the sum and carry bit.
 */
function halfAdder(a: Bit, b: Bit): BinaryAddResult {
  const sum = xor(a, b);
  const carry = and(a, b);
  return { sum, carry };
}

/** Adds two bits together, including an optional carry-in bit.
 * @param a The first bit to add.
 * @param b The second bit to add.
 * @param carryIn The carry-in bit, if any.
 * @returns The result of adding the bits, including the sum and carry bit.
 */
function fullAdder(
  a: Bit,
  b: Bit,
  carryIn: Bit = 0,
): BinaryAddResult {
  const sum0 = halfAdder(a, b);
  const sum1 = halfAdder(sum0.sum, carryIn);
  return {
    sum: sum1.sum,
    carry: or(sum0.carry, sum1.carry),
  };
}
