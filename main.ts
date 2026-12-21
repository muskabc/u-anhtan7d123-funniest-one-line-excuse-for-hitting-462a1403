import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Please, five more minutes — I was just delivering the perfect comeback to an argument from 2019, and I can't let that guy win.";

const outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // Directory may already exist under another owner; writing is what matters.
}

const outFile = `${outDir}/entry.txt`;
writeFileSync(outFile, line + "\n", { encoding: "utf8", mode: 0o644 });
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only; the file was already created world-readable.
}
