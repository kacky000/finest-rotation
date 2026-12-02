import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The microwave stopped heating but kept spinning. Its excuse.
const LIMIT = 280;
const text = "Technically I did what you asked: that soup just had two full minutes of the finest rotation in this kitchen, and nobody ever said anything about heat.";

const n = [...text].length;
if (n < 1 || n > LIMIT || text.includes("\n")) throw new Error(`entry is ${n} characters`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
