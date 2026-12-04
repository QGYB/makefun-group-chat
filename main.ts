import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The group chat name, written exactly as it should appear: one line, no trailing newline.
const chatName = 'he keeps changing this back from "1st place"';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), chatName, 'utf8');
