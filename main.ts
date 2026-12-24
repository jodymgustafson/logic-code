import { addBytes } from "./byteAdder.ts";
import { Byte } from "./byte.ts";
import { addWords } from "./wordAdder.ts";
import { Word } from "./word.ts";

const a = Byte.parseUnsignedByte(process.argv[2]);
const b = Byte.parseUnsignedByte(process.argv[3]);
const result = addBytes(a, b);

console.log("********* Bytes ************");
console.log(a.toString(2));
console.log(b.toString(2));
console.log("========");
console.log(result.sum.toString(2));
console.log(`sum: ${result.sum}, carry: ${result.carry}`);

console.log("********* Words ************");
const wa = Word.parse(process.argv[2]);
const wb = Word.parse(process.argv[3]);
const wResult = addWords(wa, wb);

console.log(wa.toString(2));
console.log(wb.toString(2));
console.log("========");
console.log(wResult.sum.toString(2));
console.log(`sum: ${wResult.sum}, carry: ${wResult.carry}`);
