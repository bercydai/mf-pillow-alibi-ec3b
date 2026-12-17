import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");
const MAX_CHAR_LIMIT = 160;

const alibiLine =
  "You cannot blame me for making you late when you pinned me flat under twelve pounds of skull until 10:15—I was the hostage, not the accomplice.";

function assertValidAlibi(text: string): void {
  const trimmed = text.trim();
  const codePoints = Array.from(text).length;
  if (trimmed.length === 0) {
    throw new Error("Alibi text must not be empty.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Alibi text must stay on a single line.");
  }
  if (codePoints > MAX_CHAR_LIMIT) {
    throw new Error(`Alibi length ${codePoints} exceeds limit ${MAX_CHAR_LIMIT}.`);
  }
}

function writeAlibi(text: string): void {
  assertValidAlibi(text);
  fs.mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
  fs.writeFileSync(OUTPUT_FILE, text, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(OUTPUT_FILE, 0o644);
}

writeAlibi(alibiLine);

