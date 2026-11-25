// Monday Morning Punchlines — program/v1, Node 22, no network.
// Writes one joke about Monday mornings (81 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My bed filed for custody of me on Monday mornings. The judge ruled in its favour.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must be byte-identical to the joke text.
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
