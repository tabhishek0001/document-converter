const fs = require('node:fs');
const assert = require('node:assert/strict');
const slugs = ["pdf-to-word","word-to-pdf","pdf-to-text","markdown-to-html","csv-to-html","text-to-pdf"];
const root = fs.readFileSync('index.html','utf8');
assert.match(root, /rel="canonical"/);
assert.match(root, /id="tools"/);
assert.match(root, /id="workspace"/);
for (const slug of slugs) {
  const html = fs.readFileSync(`tools/${slug}/index.html`, 'utf8');
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /name="description"/);
  assert.match(html, /rel="canonical"/);
  assert.match(html, /FAQPage/);
  assert.match(html, /BreadcrumbList/);
  assert.match(html, /\?tool=/);
  assert.match(html, /application\/ld\+json/);
}
const sitemap = fs.readFileSync('sitemap.xml','utf8');
assert.equal((sitemap.match(/<loc>/g)||[]).length, 7);
const app = fs.readFileSync('assets/js/app.js','utf8');
for (const slug of slugs) assert.ok(app.includes(`'${slug}'`), `Missing app mode: ${slug}`);
assert.match(app, /function parseCsvRows/);
console.log('SEO contract checks passed for homepage and 6 dedicated tool pages.');
