import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "You cannot blame me for making you late when you pinned me flat under twelve pounds of skull until 10:15—I was the hostage, not the accomplice.";

const MAX_CHARS = 160;
const charLength = [...entry].length;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS) {
  throw new Error(`Invalid pillow alibi (${charLength} chars)`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
