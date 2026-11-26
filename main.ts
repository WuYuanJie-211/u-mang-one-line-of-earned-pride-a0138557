import * as fs from "node:fs";

const line =
  "For thirty years my aunt sewed wedding dresses and never wore one \u2014 until her daughter sewed her one, by hand, in secret.";

// Gate check: the competition requires a single line of 1 to 240 characters.
if (line.length < 1 || line.length > 240 || line.includes("\n")) {
  throw new Error(`Line fails gate: length ${line.length}, must be 1-240 chars, single line.`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n", { encoding: "utf8" });
fs.chmodSync("/output/entry.txt", 0o644);
