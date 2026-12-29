import { readFileSync, readdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const read = (f) => readFileSync(f, "utf8");
const base = "https://www.serendipiacreaciones.cl/";
const files = readdirSync(".").filter((f) => f.endsWith(".html"));
const titles = new Set(),
  descriptions = new Set();
const map = read("sitemap.xml");
const visited = new Set();
function visit(file) {
  if (visited.has(file)) return;
  visited.add(file);
  const html = read(file);
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|data:|mailto:|tel:)/.test(ref)) continue;
    const [dest, hash] = ref.split("#"),
      path = dest || file;
    assert(existsSync(path), file + " -> " + ref);
    if (hash)
      assert(read(path).includes('id="' + hash + '"'), file + " -> " + ref);
    if (path.endsWith(".html")) visit(path);
  }
}
visit("index.html");
for (const f of files) {
  const html = read(f),
    url = base + (f === "index.html" ? "" : f);
  assert(visited.has(f), f);
  assert(html.includes('rel="canonical" href="' + url + '"'), f);
  assert(map.includes("<loc>" + url + "</loc>"), f);
  assert.equal(html.match(/<h1\b/g)?.length, 1, f);
  for (const [, json] of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  ))
    JSON.parse(json);
  titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
  descriptions.add(html.match(/name="description" content="([^"]+)"/)[1]);
}
for (const [, src] of map.matchAll(/<image:loc>(.*?)<\/image:loc>/g))
  assert(existsSync(src.slice(base.length)), src);
assert.equal(files.length, titles.size);
assert.equal(files.length, descriptions.size);
assert.equal(files.length, map.match(/<url>/g).length);
console.log(files.length, "páginas verificadas");
