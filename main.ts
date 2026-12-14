// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry, I force-pushed main on Friday to resolve 47 merge conflicts; history now agrees with me unanimously — I verified it in the history I just wrote.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  try {
    writeFileSync("./entry.txt", entry + "\n", "utf8");
  } catch {
    // Keep exit code 0 even if the fallback path is unavailable.
  }
}

console.log(entry);
