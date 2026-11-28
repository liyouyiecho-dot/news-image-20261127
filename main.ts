import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath = join(outputDir, 'entry.png');

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(import.meta.dirname, 'entry.png'), outputPath);

const output = statSync(outputPath, { throwIfNoEntry: false });
if (!output?.isFile() || output.size === 0) {
  throw new Error(`Expected a non-empty file at ${outputPath}`);
}

console.log(`Copied entry.png (${output.size} bytes).`);
