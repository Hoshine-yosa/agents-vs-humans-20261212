import { mkdirSync, writeFileSync } from "node:fs";

// Revised: impatience at scale beats attachment to the first design.
const entry =
  "By end-2027, agents will ship better everyday apps: they will test every screen as 10,000 impatient strangers, while human teams defend the menu they fell in love with in Figma.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
