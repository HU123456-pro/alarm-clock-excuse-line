// The Funniest One-Line Excuse Your Alarm Clock Gave — make.fun entry
// The alarm clock speaks for itself, in its own voice.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I did ring at 7 — you slapped snooze so hard I filed for workers' comp, moved into the drawer, and now I only wake people who apologize first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
