#!/usr/bin/env node
// Repository checks that need no dependencies:
//   - every JSON file parses
//   - the component bundle keeps the artifact viewer's classic-script contract
//   - every component preview starts with its @dsCard marker
//   - every local link and image in README.md and docs/*.md resolves, and every image has alt text
//   - every internal anchor in those files matches a heading
//   - every file recorded in dist/web/manifest.json matches its hash
//   - every asset recorded in project/design-system.json exists on disk
//
// Usage: node tools/check.mjs
// Exit code 1 when anything fails. The web export's own staleness and contrast check is
// separate: node tools/export.mjs --check

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
let checks = 0;

const rel = (p) => relative(ROOT, p).replace(/\\/g, '/');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const check = (ok, message) => {
  checks += 1;
  if (!ok) failures.push(message);
};

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(ROOT);

// ---------- JSON parses ----------
const badJson = [];
for (const p of files.filter((f) => extname(f) === '.json')) {
  try {
    JSON.parse(readFileSync(p, 'utf8'));
  } catch (error) {
    badJson.push(`${rel(p)} (${error.message})`);
  }
}
check(badJson.length === 0, `invalid JSON: ${badJson.join(', ')}`);

// ---------- the bundle's classic-script contract ----------
const bundle = read('project/components/bundle.js');
const contract = [
  ['a literal </script', bundle.includes('</script')],
  ['a literal <!--', bundle.includes('<!--')],
  ['eval()', /\beval\s*\(/.test(bundle)],
  ['dynamic import()', /\bimport\s*\(/.test(bundle)],
  ['fetch()', /\bfetch\s*\(/.test(bundle)],
  ['XMLHttpRequest', /\bXMLHttpRequest\b/.test(bundle)],
  ['WebSocket', /\bWebSocket\b/.test(bundle)],
];
for (const [label, present] of contract) check(!present, `project/components/bundle.js contains ${label}`);
check(/window\.AN3S\s*=/.test(bundle), 'project/components/bundle.js does not assign window.AN3S');

// ---------- preview markers ----------
const previews = files.filter((p) => p.endsWith('preview.html'));
const badPreviews = previews.filter((p) => !readFileSync(p, 'utf8').startsWith('<!-- @dsCard'));
check(previews.length > 0, 'no preview.html files found');
check(badPreviews.length === 0, `preview.html without a first-line @dsCard marker: ${badPreviews.map(rel).join(', ')}`);

// ---------- links, images and anchors in hand-written Markdown ----------
const slug = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
const external = (t) => /^(https?:|mailto:|tel:|data:|#)/.test(t);
const markdown = ['README.md', ...walk(join(ROOT, 'docs')).filter((p) => p.endsWith('.md')).map(rel)];

for (const mdPath of markdown) {
  const md = read(mdPath);
  const base = dirname(join(ROOT, mdPath));
  const targets = [];
  const badAlt = [];

  for (const m of md.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    if (!m[1].trim()) badAlt.push(m[2]);
    targets.push(m[2]);
  }
  for (const m of md.matchAll(/\[[^\]]*\]\(([^)\s]+)\)/g)) targets.push(m[1]);
  for (const m of md.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    const src = tag.match(/\bsrc="([^"]+)"/);
    const alt = tag.match(/\balt="([^"]*)"/);
    if (src) targets.push(src[1]);
    if (!alt || !alt[1].trim()) badAlt.push(tag.slice(0, 90));
  }
  for (const m of md.matchAll(/<a\b[^>]*href="([^"]+)"/g)) targets.push(m[1]);

  const local = [...new Set(targets)].filter((t) => !external(t));
  const missingLinks = local.filter((t) => {
    const path = decodeURIComponent(t.split('#')[0].split('?')[0]);
    return path && !existsSync(resolve(base, path));
  });
  check(missingLinks.length === 0, `${mdPath}: links that resolve to nothing: ${missingLinks.join(', ')}`);
  check(badAlt.length === 0, `${mdPath}: images without alt text: ${badAlt.join(', ')}`);

  const headings = [...md.matchAll(/^#{1,6}\s+(.+)$/gm)].map((m) => slug(m[1].replace(/`/g, '')));
  const anchors = [...md.matchAll(/(?:href="#|\]\(#)([^")]+)/g)].map((m) => m[1]);
  const badAnchors = anchors.filter((a) => !headings.includes(a));
  check(badAnchors.length === 0, `${mdPath}: anchors with no matching heading: ${badAnchors.join(', ')}`);
}

// ---------- the web export's manifest ----------
const manifest = JSON.parse(read('dist/web/manifest.json'));
const textFile = /\.(css|html|js|json|md|mjs|svg|ts|txt|ya?ml)$/i;
const hashOf = (p) => {
  const buffer = readFileSync(p);
  const data = textFile.test(p) ? buffer.toString('utf8').replace(/\r\n/g, '\n') : buffer;
  return createHash('sha256').update(data).digest('hex');
};
const badHashes = [];
for (const [name, expected] of Object.entries(manifest.files)) {
  const p = join(ROOT, 'dist/web', name);
  if (!existsSync(p)) badHashes.push(`${name} (missing)`);
  else if (hashOf(p) !== expected) badHashes.push(`${name} (hash mismatch)`);
}
check(badHashes.length === 0, `dist/web does not match manifest.json: ${badHashes.join(', ')}`);

// ---------- asset records ----------
const designSystem = JSON.parse(read('project/design-system.json'));
const missingAssets = [];
for (const [group, record] of Object.entries(designSystem.assetGroups || {})) {
  for (const name of Object.keys(record.files || {})) {
    if (!existsSync(join(ROOT, 'project/assets', group, name))) missingAssets.push(`${group}/${name}`);
  }
}
check(missingAssets.length === 0, `assets recorded in design-system.json but missing on disk: ${missingAssets.join(', ')}`);

// ---------- report ----------
for (const failure of failures) console.error(`FAIL ${failure}`);
console.log(`AN3S checks: ${checks} checks, ${failures.length} failures`);
process.exit(failures.length ? 1 : 0);
