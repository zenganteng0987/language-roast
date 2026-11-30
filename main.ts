import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "TypeScript's type system is a bouncer that lets everyone in as long as they whisper `any`.";

// Gate from RULES.txt: entry.txt must be 1-160 characters, not only whitespace.
if (roast.trim().length === 0) {
  throw new Error("roast must not be empty or only whitespace");
}
if (roast.length > 160) {
  throw new Error(`roast must be at most 160 characters, got ${roast.length}`);
}
if (roast.includes("\n") || roast.includes("\r")) {
  throw new Error("roast must be a single line, no newline allowed");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");
