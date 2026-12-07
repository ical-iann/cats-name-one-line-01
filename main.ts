// Your Cat's Name and Why It's Called That: One Line
// Writes a single line — the cat's name and the real reason behind it —
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Miso, because on her first night home she climbed into the warm rice pot and fell asleep — and she still tries to curl up in the rice cooker every time it clicks to warm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
