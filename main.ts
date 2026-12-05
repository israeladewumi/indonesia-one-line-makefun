import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Indonesia in one line: volcanoes, slow-cooked food, rain on banana
// leaves, warm hosts, and a sunrise boat to an empty island.
const entryParts = [
  "Indonesia is volcanic dawns and black-sand beaches, rendang simmered ",
  "all afternoon, rain drumming on banana leaves, and people who feed ",
  "you before they ask your name - then wave you onto a sunrise boat ",
  "to an island with no footprints but yours.",
];
const entry = entryParts.join("");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryFile, entry, "utf8");
