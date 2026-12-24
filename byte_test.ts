import {
  assertEquals,
  assertThrows,
} from "@std/assert";
import {
  Byte,
  SignedByte,
  UnsignedByte,
} from "./byte.ts";

Deno.test("UnsignedByte converts a number to LSB-first bits", () => {
  const byte = new UnsignedByte(0b10100101);

  assertEquals(byte.value, 0b10100101);
  assertEquals(byte.bits, [1, 0, 1, 0, 0, 1, 0, 1]);
  assertEquals(byte.isSigned, false);
});

Deno.test("UnsignedByte converts bits to a number", () => {
  const byte = new UnsignedByte([1, 0, 1, 0, 0, 1, 0, 1]);

  assertEquals(byte.value, 0b10100101);
  assertEquals(byte.bits, [1, 0, 1, 0, 0, 1, 0, 1]);
});

Deno.test("SignedByte accepts the signed byte range", () => {
  const minimum = new SignedByte(Byte.MIN_SIGNED_VALUE);
  const maximum = new SignedByte(Byte.MAX_SIGNED_VALUE);

  assertEquals(minimum.value, -128);
  assertEquals(maximum.value, 127);
  assertEquals(minimum.isSigned, true);
  assertEquals(maximum.isSigned, true);
});

Deno.test("Byte constructors reject out-of-range values", () => {
  assertThrows(
    () => new SignedByte(Byte.MIN_SIGNED_VALUE - 1),
    Error,
    "out of range",
  );
  assertThrows(
    () => new SignedByte(Byte.MAX_SIGNED_VALUE + 1),
    Error,
    "out of range",
  );
  assertThrows(
    () => new UnsignedByte(Byte.MIN_UNSIGNED_VALUE - 1),
    Error,
    "out of range",
  );
  assertThrows(
    () => new UnsignedByte(Byte.MAX_UNSIGNED_VALUE + 1),
    Error,
    "out of range",
  );
});

Deno.test("Byte parses signed and unsigned values", () => {
  assertEquals(Byte.parseUnsignedByte("ff", 16).value, 255);
  assertEquals(Byte.parseSignedByte("-128").value, -128);
  assertEquals(Byte.parseSignedByte("127").value, 127);
});

Deno.test("Byte formats values with the requested radix", () => {
  const byte = new UnsignedByte(5);

  assertEquals(byte.toString(), "5");
  assertEquals(byte.toString(10), "5");
  assertEquals(byte.toString(2), "00000101");
  assertEquals(byte.toString(16), "5");
});

Deno.test("Byte.equals returns true for bytes with the same value", () => {
  const unsigned = new UnsignedByte(127);
  const signed = new SignedByte(127);

  assertEquals(unsigned.equals(signed), true);
  assertEquals(signed.equals(unsigned), true);
});

Deno.test("Byte.equals returns false for bytes with different values", () => {
  const byte = new UnsignedByte(127);

  assertEquals(byte.equals(new UnsignedByte(126)), false);
  assertEquals(byte.equals(new UnsignedByte(128)), false);
});
