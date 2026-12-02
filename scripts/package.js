// Zips the contents of `dist/` into migaku-disable-kanji-animation.zip, with
// manifest.json at the root of the archive as Chrome expects. Uses fflate
// rather than the `zip` CLI, which Windows doesn't ship.

import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { zipSync } from 'fflate';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const distDir = path.join(repoRoot, 'dist');
const out = path.join(repoRoot, 'migaku-disable-kanji-animation.zip');

const paths = readdirSync(distDir, { recursive: true, withFileTypes: true })
	.filter((entry) => entry.isFile())
	.map((entry) => path.join(entry.parentPath, entry.name))
	.sort();

const files = {};
for (const file of paths) {
	// Zip entry names always use forward slashes.
	files[path.relative(distDir, file).split(path.sep).join('/')] = readFileSync(file);
}

writeFileSync(out, zipSync(files, { level: 9 }));
console.log(`wrote ${out} (${paths.length} files)`);
