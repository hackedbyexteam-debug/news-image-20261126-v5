import { cpSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// News-image entry: the whole submission is entry.png (1024x1024, <=1 MiB).
// Copy it into the grader's output directory.
const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(out, { recursive: true });
const dest = join(out, "entry.png");
cpSync(join(here, "entry.png"), dest);
console.log(`entry.png -> ${dest} (${statSync(dest).size} bytes)`);
