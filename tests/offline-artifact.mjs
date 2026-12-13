import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const scope = "https://example.test/ba-with-love/";
const cache = new Map();
const listeners = new Map();
const manifest = JSON.parse(readFileSync("dist/manifest.webmanifest", "utf8"));
const document = readFileSync("dist/index.html", "utf8");
assert.equal(new URL(manifest.scope, scope).href, scope);
assert.equal(new URL(manifest.start_url, scope).href, scope);
for (const icon of manifest.icons) assert.ok(existsSync("dist/" + icon.src));
for (const [, source] of document.matchAll(/(?:href|src)="([^"]+)"/g)) {
  assert.ok(new URL(source, scope).href.startsWith(scope));
}
runInNewContext(readFileSync("dist/sw.js", "utf8"), {
  URL,
  self: {
    registration: { scope },
    skipWaiting() {},
    clients: { claim() {} },
    addEventListener: (name, fn) => listeners.set(name, fn),
  },
  caches: {
    open: async () => ({
      addAll: async (paths) => {
        for (const url of paths) {
          assert.ok(url.startsWith(scope));
          cache.set(
            url,
            readFileSync(
              "dist/" + decodeURIComponent(url.slice(scope.length)),
              "utf8",
            ),
          );
        }
      },
      match: async (request) =>
        cache.get(typeof request === "string" ? request : request.url),
    }),
    keys: async () => [],
  },
  fetch: () => {
    throw new Error("Network disabled for artifact check");
  },
});
let pending;
listeners.get("install")({
  waitUntil: (promise) => {
    pending = promise;
  },
});
await pending;
assert.ok(cache.has(scope + "index.html"));
assert.ok([...cache.keys()].some((url) => /assets\/.*\.js$/.test(url)));
let response;
listeners.get("fetch")({
  request: {
    url: scope + "#/classroom/it-01",
    method: "GET",
    mode: "navigate",
  },
  respondWith: (promise) => {
    response = promise;
  },
});
assert.equal(await response, document);
console.log(
  "PASS · mounted artifacts and service-worker navigation with a simulated cache and network",
);
