import { copyFile, mkdir } from 'node:fs/promises';

// GitHub Pages serves directories, not SPA rewrites. Give each public route
// an entry point so direct visits and refreshes work without a 404 fallback.
const designDirectory = new URL('../dist/design/', import.meta.url);
const homepage = new URL('../dist/index.html', import.meta.url);

await mkdir(designDirectory, { recursive: true });
await copyFile(homepage, new URL('index.html', designDirectory));
