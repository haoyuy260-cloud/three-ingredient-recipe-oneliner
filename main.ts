import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = "Pan-crisp pillowy gnocchi in nutty browned butter with crackly sage — wait until the butter foams and smells like hazelnuts, then toss and serve at once.";

mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line + "\n", { mode: 0o644 });
chmodSync(outputPath, 0o644);
