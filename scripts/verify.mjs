// Post-build checks over dist/: links, hreflang pairs, image attributes, forbidden strings.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = walk(root);
// Search Console ownership files are not pages.
const html = files.filter((f) => f.endsWith('.html') && !/google[0-9a-f]+\.html$/.test(f));
const errors = [];
const fileFor = (path) => join(root, path.endsWith('/') ? path + 'index.html' : path);
const forbidden = [/orbacle/i, /\bFaz 0\d/i, /\bPhase 0\d/i, /(\+90|\b0)\s?5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b/, /\.pdf"/i, /\bjunior\b/i, /Canlı Ürün · Web \+ Mobil/];

for (const file of files.filter((f) => /\.(html|txt|xml)$/.test(f))) {
  const s = readFileSync(file, 'utf8');
  for (const re of forbidden) if (re.test(s)) errors.push(`${file}: forbidden ${re}`);
}
for (const file of html) {
  const s = readFileSync(file, 'utf8');
  for (const [, url] of s.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[#?][^"]*)?"/g))
    if (!existsSync(fileFor(decodeURI(url)))) errors.push(`${file}: broken link ${url}`);
  for (const [, id] of s.matchAll(/href="#([^"]+)"/g))
    if (!s.includes(`id="${id}"`)) errors.push(`${file}: missing anchor #${id}`);
  for (const [tag] of s.matchAll(/<img\b[^>]*>/g))
    for (const attr of ['width=', 'height=', 'alt', 'loading='])
      if (!tag.includes(attr)) errors.push(`${file}: <img> without ${attr} ${tag.slice(0, 80)}`);
  for (const [tag] of s.matchAll(/<a\s[^>]*href="https?:[^>]*>/g))
    if (!tag.includes('target="_blank"')) errors.push(`${file}: external link in same tab ${tag.slice(0, 80)}`);
  if ((s.match(/<h1[\s>]/g) || []).length !== 1) errors.push(`${file}: needs exactly one h1`);
  if (file.endsWith('404.html')) continue;
  const alts = [...s.matchAll(/hreflang="(tr|en|x-default)" href="https:\/\/muhammedesatdemir\.com([^"]*)"/g)];
  if (alts.length !== 3) errors.push(`${file}: expected 3 hreflang links, found ${alts.length}`);
  const self = 'https://muhammedesatdemir.com/' + file.slice(root.length + 1).replaceAll('\\', '/').replace(/index\.html$/, '');
  if (!s.includes(`rel="canonical" href="${self}"`)) errors.push(`${file}: canonical mismatch`);
  for (const [, , path] of alts) {
    const target = fileFor(path);
    if (!existsSync(target) || !readFileSync(target, 'utf8').includes(`href="${self}"`)) errors.push(`${file}: hreflang not reciprocal with ${path}`);
  }
}
for (const f of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'CNAME', 'og-tr.jpg', 'og-en.jpg'])
  if (!existsSync(join(root, f))) errors.push(`missing ${f}`);

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`verify: ${html.length} pages OK`);
