// The Worst Pizza Topping — one-line entry for make.fun.
// Writes a single funny line pitching a terrible pizza topping to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry line: one sentence, under 200 characters, pitching a topping
// nobody should ever have allowed near a pizza.
const ENTRY_LINE =
  "Room-temperature tuna salad: it lands on the pizza already sweating, splits into oil and regret by slice two, and is the first topping to make the anchovies file a formal complaint.";

const MAX_CHARS = 200;

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line is empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${trimmed.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!/pizza/i.test(trimmed)) {
    throw new Error("entry must pitch a pizza topping, so it has to name the pizza");
  }
  return trimmed;
}

function tryWrite(path: string, text: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

function writeEntry(text: string): string {
  const candidates = [
    "/output/entry.txt",
    join(process.cwd(), "output", "entry.txt"),
  ];
  for (const path of candidates) {
    if (tryWrite(path, text)) {
      return path;
    }
  }
  throw new Error("could not write the entry anywhere");
}

function main(): void {
  const line = validate(ENTRY_LINE);
  const path = writeEntry(line);
  console.log(`wrote ${line.length} chars to ${path}`);
  console.log(line);
}

main();
