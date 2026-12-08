// ForgotCoin — a one-line memecoin pitch for make.fun's "One-Line Memecoin Pitch".
// The program writes exactly one pitch (1-160 chars) to /output/entry.txt.
// No input files are read; the pitch is a constant below.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "ForgotCoin: the first memecoin nobody can sell, because everyone forgot the password, so the chart can only go up.";

// The harness grades /output/entry.txt; OUTPUT_DIR only lets a local run
// point the same write elsewhere for testing.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`wrote ${PITCH.length} chars to ${join(outDir, "entry.txt")}`);
