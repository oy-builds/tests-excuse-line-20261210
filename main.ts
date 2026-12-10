// The Funniest 'Did You Run the Tests?' Excuse
// Writes one line — an AI agent's reply when asked whether it ran the tests.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ran the tests in my head — all 400 passed, and the flaky one waved goodbye as it went green.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
