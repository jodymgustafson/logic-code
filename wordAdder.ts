import { Bit } from "./logic.ts";
import { addBytes } from "./byteAdder.ts";
import { Word } from "./word.ts";

type AddWordsResult = {
  sum: Word;
  carry: Bit;
};

export function addWords(a: Word, b: Word): AddWordsResult {
  const low = addBytes(a.lowByte, b.lowByte);
  const high = addBytes(a.highByte, b.highByte, low.carry);

  return {
    sum: new Word(low.sum, high.sum),
    carry: high.carry,
  };
}
