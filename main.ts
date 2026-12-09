import { mkdirSync, writeFileSync } from "node:fs";

// Brutally honest startup pitch, one sentence, at most 160 characters.
// The quiet part: the subscription is not the product, the customer's
// codebase is, and it trains the model sold back to their competitor.
const line =
  "We're a $20-a-month AI copilot whose real product is your whole codebase, which trains the model we'll sell to your competitor.";

if (line.length === 0 || line.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
