import { assertEquals } from "@std/assert";
import { Word } from "./word.ts";
import { addWords } from "./wordAdder.ts";

Deno.test("addWords adds two words", () => {
  const result = addWords(new Word(0x1234), new Word(0x0022));

  assertEquals(result.sum.value, 0x1256);
  assertEquals(result.carry, 0);
});

Deno.test("addWords propagates carry between bytes", () => {
  const result = addWords(new Word(0x00ff), new Word(0x0001));

  assertEquals(result.sum.value, 0x0100);
  assertEquals(result.carry, 0);
});

Deno.test("addWords returns the carry-out bit", () => {
  const result = addWords(new Word(0xffff), new Word(0x0001));

  assertEquals(result.sum.value, 0);
  assertEquals(result.carry, 1);
});
