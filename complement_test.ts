import { assertEquals } from "@std/assert";
import { UnsignedByte } from "./byte.ts";
import { onesComplement, twosComplement } from "./complement.ts";

Deno.test("onesComplement flips every bit", () => {
  const result = onesComplement(new UnsignedByte(0b10100101));

  assertEquals(result.value, 0b01011010);
  assertEquals(result.bits, [0, 1, 0, 1, 1, 0, 1, 0]);
});

Deno.test("twosComplement adds one to the ones complement", () => {
  assertEquals(twosComplement(new UnsignedByte(0)).value, 0);
  assertEquals(twosComplement(new UnsignedByte(1)).value, 255);
  assertEquals(twosComplement(new UnsignedByte(255)).value, 1);
});
