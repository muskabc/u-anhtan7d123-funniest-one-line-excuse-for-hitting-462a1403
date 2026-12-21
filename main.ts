import * as fs from "node:fs";
import * as path from "node:path";

const excuse = [
  "Five more minutes — my bed just filed for custody,",
  "and sneaking out now would look terrible in court.",
].join(" ");

const destination = path.join("/output", "entry.txt");

try {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
} catch {
  // An existing output directory owned elsewhere is fine to write into.
}

fs.writeFileSync(destination, `${excuse}\n`, "utf8");

try {
  fs.chmodSync(destination, 0o644);
} catch {
  // Permissions are best-effort; readability of the entry is the goal.
}
