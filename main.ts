// Entry for make.fun "Phone at 1%: The Funniest Excuse". One funny
// line in English, at most 140 characters, in the voice of a dying
// phone. Written to /output/entry.txt.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'I have 1% and three group chats typing. Tell the charger I ' +
  'loved it, blame the flashlight, and let my final words be: ' +
  'airplane mode.';

const chars = [...line].length;
if (chars > 140) throw new Error(`line too long: ${chars}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${chars}/140 chars`);
