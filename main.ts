// The One-Line Laugh-Off — make.fun bounty entry.
// Writes the single funny line (200 chars max) to /output/entry.txt
// (no trailing newline) and prints it to stdout. Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line, built in three parts: the incident, the confession, then
// the escalation — a smart fridge emails the boss, and HR answers with
// a wellness check for the yogurt. One named second party (HR), one
// precise object (the yogurt), one escalating consequence (a wellness
// check), and the twist phrase lands last, with no clause after it.
const INCIDENT = "My smart fridge just emailed my boss ";
const CONFESSION = "that I'm 'out of milk and motivation' — ";
const TWIST = "HR has scheduled a wellness check for the yogurt.";

function buildLine(): string {
  return INCIDENT + CONFESSION + TWIST;
}

const LINE = buildLine();
const CHAR_LIMIT = 200; // chars — the gate caps the file at 200

// Character count in code points, so an emoji counts as one character
// the way the gate counts it.
function charCount(line: string): number {
  return [...line].length;
}

function checkLine(line: string): void {
  if (charCount(line) < 1 || charCount(line) > CHAR_LIMIT) {
    throw new Error(`line is ${charCount(line)} chars, limit is ${CHAR_LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  // The twist phrase is the last thing the judge reads: it must close
  // the line, with no coda explaining the joke afterwards.
  if (!line.endsWith(TWIST)) {
    throw new Error("line must end with the twist phrase");
  }
}

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, { encoding: "utf-8" });
  const back = readFileSync("/output/entry.txt", { encoding: "utf-8" });
  if (back !== line) {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
}

function main(): void {
  checkLine(LINE);
  writeEntry(LINE);
  process.stdout.write(LINE + "\n");
}

main();
