import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const EXPECTED =
  "Quillford expects hail just after lunch, three millimetres, approved unanimously by committee, clearing by three with no further votes scheduled.";

let passed = 0;
function assert(cond, msg) {
  if (!cond) throw new Error(`FAIL: ${msg}`);
  passed++;
}

// 1. main.ts runs cleanly.
execFileSync(process.execPath, ["main.ts"], { stdio: "inherit" });

const buf = readFileSync("/output/entry.txt");

// 2. Output is valid UTF-8: re-encoding the decoded text reproduces the bytes.
const text = buf.toString("utf8");
assert(Buffer.from(text, "utf8").equals(buf), "/output/entry.txt is not valid UTF-8");

// 3. Output is exactly the chosen forecast.
assert(text === EXPECTED, `output mismatch: ${JSON.stringify(text)}`);

// 4. Length within the gate: 1-160 characters.
assert(text.length >= 1 && text.length <= 160, `length ${text.length} outside 1-160`);

// 5. Length is the expected 145 characters.
assert(text.length === 145, `length ${text.length} != 145`);

// 6. Output is not only whitespace.
assert(text.trim().length > 0, "output is only whitespace");

// 7. No trailing newline.
assert(!text.endsWith("\n"), "trailing newline");

// 8. Single line: no newline anywhere.
assert(!text.includes("\n"), "output is not a single line");

// 9. No carriage return either.
assert(!text.includes("\r"), "output contains a carriage return");

// 10. No leading whitespace.
assert(text === text.trimStart(), "leading whitespace");

// 11. No trailing whitespace.
assert(text === text.trimEnd(), "trailing whitespace");

// 12. No control characters.
assert(!/[\u0000-\u001F\u007F]/.test(text), "output contains control characters");

// 13. No doubled spaces (every word earns its place).
assert(!text.includes("  "), "output contains doubled spaces");

// 14. Byte length also within the 160-byte gate.
assert(buf.length <= 160, `byte length ${buf.length} over 160`);

// 15. Ends with terminal punctuation — the final beat lands, then stops.
assert(/[.!?]$/.test(text), "output does not end with terminal punctuation");

console.log(
  `PASS: ${passed}/14 assertions — exact match, ${text.length} chars, single line, no trailing newline`,
);
