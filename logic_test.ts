import { assertEquals } from "@std/assert";
import { and, nand, nor, not, or, xor } from "./logic.ts";

Deno.test("logic gates evaluate all input combinations", () => {
  assertEquals(and(0, 0), 0);
  assertEquals(and(0, 1), 0);
  assertEquals(and(1, 0), 0);
  assertEquals(and(1, 1), 1);

  assertEquals(or(0, 0), 0);
  assertEquals(or(0, 1), 1);
  assertEquals(or(1, 0), 1);
  assertEquals(or(1, 1), 1);

  assertEquals(not(0), 1);
  assertEquals(not(1), 0);

  assertEquals(nand(0, 0), 1);
  assertEquals(nand(0, 1), 1);
  assertEquals(nand(1, 0), 1);
  assertEquals(nand(1, 1), 0);

  assertEquals(nor(0, 0), 1);
  assertEquals(nor(0, 1), 0);
  assertEquals(nor(1, 0), 0);
  assertEquals(nor(1, 1), 0);

  assertEquals(xor(0, 0), 0);
  assertEquals(xor(0, 1), 1);
  assertEquals(xor(1, 0), 1);
  assertEquals(xor(1, 1), 0);
});
