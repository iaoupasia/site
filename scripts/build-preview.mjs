import { cp, mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
const root = new URL('../', import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(output);

const publicExtensions = /\.(?:html|css|js|jpg|jpeg|png|webp|gif|svg|ico|mp4|webm|mp3|m4a|ogg|woff2?|ttf|json|txt|xml|pdf)$/i;
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (entry.isFile() && publicExtensions.test(entry.name)) {
    await cp(new URL(entry.name, root), new URL(entry.name, output));
  }
}
// Copy only intentionally published media folders, never arbitrary project directories.
for (const folder of ['assets', 'public-media']) {
  const input = new URL(folder + '/', root);
  try {
    if ((await stat(input)).isDirectory()) {
      await cp(input, new URL(folder + '/', output), { recursive: true });
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
// Billable Worker invocations are limited to /api routes; static pages and media remain static.\nawait writeFile(new URL("_routes.json", output), JSON.stringify({ version: 1, include: ["/api/*"], exclude: [] }, null, 2));\n// Preview deployments must not be indexed; production pages remain indexable.
const isProduction = process.env.CONTEXT === 'production' || (process.env.CF_PAGES === '1' && process.env.CF_PAGES_BRANCH === 'main');
if (!isProduction) {
  await writeFile(new URL('_headers', output), '/*\n  X-Robots-Tag: noindex, nofollow\n');
}
