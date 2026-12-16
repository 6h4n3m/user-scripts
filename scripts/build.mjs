import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tscBin = join(rootDir, 'node_modules', '.bin', process.platform === 'win32' ? 'tsc.cmd' : 'tsc');
const distDir = join(rootDir, 'scripts', 'dist');

execFileSync(tscBin, { cwd: rootDir, stdio: 'inherit' });

for (const entry of readdirSync(distDir)) {
  if (!entry.endsWith('.user.js')) continue;

  const filePath = join(distDir, entry);
  const content = readFileSync(filePath, 'utf8');
  const formatted = content.replace(/^(\/\/ ==\/UserScript==)(\r?\n)+(?=[ \t]*\S)/m, '$1$2$2');

  if (formatted !== content) {
    writeFileSync(filePath, formatted, 'utf8');
  }
}
