import { mkdirSync, writeFileSync } from "node:fs";

// Verdict first, then two facts about real water, then the joke about the tap.
const ENTRY =
  "No — seawater is 3.5% salt, distilled water has almost no minerals, and my tap water tastes like a swimming pool with a monthly bill.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
