import { cp, mkdir, readdir, rm } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
const root = new URL('../', import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(output);

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (entry.isFile() && /\.(html|css|js|jpg)$/.test(entry.name)) {
    await cp(new URL(entry.name, root), new URL(entry.name, output));
  }
}

