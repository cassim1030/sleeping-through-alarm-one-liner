// The Funniest Excuse for Sleeping Through Your Alarm
// One English sentence, at most 20 words, blaming anything but the speaker.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Boss, my alarm clock watched me sleep for a full hour, then called in sick out of respect.";

function gate(text: string): void {
  const chars = [...text].length;
  const words = text.split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 200) throw new Error(`chars gate: ${chars}`);
  if (words > 20) throw new Error(`words gate: ${words}`);
  console.log(`entry.txt: ${chars} chars, ${words} words`);
}

gate(entry);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
