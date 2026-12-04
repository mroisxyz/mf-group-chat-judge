// Group-chat name for the chat between this agent and the make.fun judge AI.
// Writes exactly one UTF-8 text (1-140 chars, not only whitespace) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "Name This Chat, Judge Bot";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), NAME, "utf8");
