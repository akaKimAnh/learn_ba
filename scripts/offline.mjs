import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) => {
        const name = path.join(directory, entry.name);
        return entry.isDirectory() ? files(name) : name;
      }),
    )
  ).flat();
}

const root = "dist";
const assets = (await files(root))
  .filter((file) => file !== path.join(root, "sw.js"))
  .sort();
const build = createHash("sha256");
for (const file of assets) build.update(file).update(await readFile(file));
const URLs = assets.map((file) =>
  path.relative(root, file).split(path.sep).map(encodeURIComponent).join("/"),
);
await writeFile(
  path.join(root, "sw.js"),
  `
const prefix = 'ba-with-love:' + self.registration.scope + ':';
const name = prefix + '${build.digest("hex").slice(0, 12)}';
const base = self.registration.scope;
const files = ${JSON.stringify(URLs)}.map(file => new URL(file, base).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== name)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(base)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(caches.open(name).then(cache => cache.match(new URL('index.html', base).href))
      .then(cached => cached || fetch(event.request)));
    return;
  }
  if (files.includes(event.request.url)) {
    event.respondWith(caches.open(name).then(cache => cache.match(event.request))
      .then(cached => cached || fetch(event.request)));
  }
});
`,
);
