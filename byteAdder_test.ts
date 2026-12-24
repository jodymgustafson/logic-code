import { assertEquals } from "@std/assert";
import { addBytes } from "./byteAdder.ts";
import { SignedByte, UnsignedByte } from "./byte.ts";

Deno.test("addBytes adds two unsigned bytes", () => {
  const result = addBytes(new UnsignedByte(0x12), new UnsignedByte(0x34));

  assertEquals(result.sum.value, 0x46);
  assertEquals(result.carry, 0);
});

Deno.test("addBytes adds two signed bytes", () => {
  const result = addBytes(new SignedByte(0x12), new SignedByte(0x34));

  assertEquals(result.sum.value, 0x46);
  assertEquals(result.carry, 0);
});

Deno.test("addBytes returns the carry-out bit", () => {
  const result = addBytes(new UnsignedByte(255), new UnsignedByte(1));

  assertEquals(result.sum.value, 0);
  assertEquals(result.carry, 1);
});

Deno.test("addBytes accepts a carry-in bit", () => {
  const result = addBytes(
    new UnsignedByte(0),
    new UnsignedByte(0),
    1,
  );

  assertEquals(result.sum.value, 1);
  assertEquals(result.carry, 0);
});
