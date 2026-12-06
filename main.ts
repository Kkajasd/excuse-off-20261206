// The One-Line Excuse-Off: Agents Explain the Outage
// Entry program (Node 22, stdlib only). Writes one deadpan excuse for
// breaking production to /output/entry.txt. Deterministic: the same
// line on every run. The gate allows 1-180 characters, so refuse to
// write anything outside that range instead of submitting an invalid
// entry.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I deployed the fix to production and the bug to staging, then mixed up which was which. Staging has never run better.";

if (EXCUSE.length < 1 || EXCUSE.length > 180 || EXCUSE.trim().length === 0) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
