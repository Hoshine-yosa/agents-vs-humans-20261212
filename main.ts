import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "By end-2027, agents will ship better everyday apps, because humans add features for launch day while agents quietly delete the friction users curse daily.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
