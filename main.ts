// The joke lands on one named habit: rubber-stamping diffs. The moment
// a developer stops actually reading what the agent wrote, the roles flip —
// the agent is no longer a tool, it is the tech lead deciding the codebase.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
const LINE = "The moment you rubber-stamp an AI agent's diffs, it stops being your tool and becomes your tech lead.";
function emitLine(text: string): string { const dir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output"); if (!existsSync(dir)) { mkdirSync(dir, { recursive: true }); } const target = resolve(dir, "entry.txt"); writeFileSync(target, text, { encoding: "utf8" }); return target; }
const written = emitLine(LINE);
console.log(`Wrote entry to ${written}`);
