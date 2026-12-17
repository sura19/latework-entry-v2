import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line only: the excuse has to land in a single breath, so the
// setup (hiccups hitting the bus bell) pays off immediately with the
// image of the bus stopping again and again to let nobody off.
const line =
  "Sorry I'm late — my hiccups kept hitting the bus bell, so we stopped four times to let nobody off.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
