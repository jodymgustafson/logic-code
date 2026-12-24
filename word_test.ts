import { assertEquals, assertThrows } from "@std/assert";
import { UnsignedByte } from "./byte.ts";
import { Word } from "./word.ts";

Deno.test("Word splits a number into low and high bytes", () => {
  const word = new Word(0x1234);

  assertEquals(word.value, 0x1234);
  assertEquals(word.lowByte.value, 0x34);
  assertEquals(word.highByte.value, 0x12);
});

Deno.test("Word combines low and high bytes", () => {
  const word = new Word(
    new UnsignedByte(0x34),
    new UnsignedByte(0x12),
  );

  assertEquals(word.value, 0x1234);
  assertEquals(word.lowByte.value, 0x34);
  assertEquals(word.highByte.value, 0x12);
});

Deno.test("Word parses and formats values", () => {
  const word = Word.parse("1234", 16);

  assertEquals(word.value, 0x1234);
  assertEquals(word.toString(), "4660");
  assertEquals(word.toString(2), "0001001000110100");
  assertEquals(word.toString(16), "1234");
});

Deno.test("Word rejects values outside its range", () => {
  assertThrows(() => new Word(-1), Error, "out of range");
  assertThrows(() => new Word(0x10000), Error, "out of range");
});
