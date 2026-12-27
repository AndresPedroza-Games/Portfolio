import { cp, copyFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');

const rootFiles = ['index.html', 'projects.html', 'about.html', 'Andres Pedroza CV EN.pdf'];

for (const file of rootFiles) {
  const srcFile = path.join(dist, file);
  if (existsSync(srcFile)) {
    await copyFile(srcFile, path.join(root, file));
  }
}

await rm(path.join(root, 'assets'), { recursive: true, force: true });
await cp(path.join(dist, 'assets'), path.join(root, 'assets'), { recursive: true });

console.log('Static site (index.html, projects.html, about.html, CV PDF, assets/) copied to the project root.');
