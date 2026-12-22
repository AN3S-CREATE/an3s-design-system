#!/usr/bin/env node
// Renders the README's visuals from the design system itself:
//
//   assets/readme/hero.png        the README hero: Starfield, the wordmark and the system's numbers
//   assets/readme/palette.png     every colour token as a swatch with its name and value
//   assets/readme/type.png        every type style at its real size, weight and tracking
//   assets/screenshots/*.png     the component previews, rendered with the same dependencies
//                                 the artifact viewer injects
//
// No dependencies. Needs headless Chrome or Edge (set CHROME to its path if it is not in a
// default location) and, for Montserrat and React, a network connection.
//
// Usage: node tools/readme/render.mjs

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const README_ASSETS = join(ROOT, 'assets', 'readme');
const SCREENSHOTS = join(ROOT, 'assets', 'screenshots');
const FONTS = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=block';
const REACT = [
  'https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js',
  'https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js',
];

const file = (p) => pathToFileURL(join(ROOT, p)).href;
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const doc = (head, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8">${head}</head><body>${body}</body></html>`;

// ---------- headless Chrome ----------
function findChrome() {
  const candidates = [
    process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('No Chrome or Edge found: set CHROME to its path.');
  return found;
}

function screenshot(html, width, height, out, { wait = 0 } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'an3s-readme-'));
  try {
    const page = join(dir, 'page.html');
    writeFileSync(page, html);
    const args = [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--disable-extensions',
      `--user-data-dir=${join(dir, 'profile')}`, '--force-device-scale-factor=1',
      `--window-size=${width},${height}`, `--screenshot=${out}`,
    ];
    if (wait) args.push(`--virtual-time-budget=${wait}`);
    args.push(pathToFileURL(page).href);
    execFileSync(findChrome(), args, { stdio: 'pipe' });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// ---------- tokens ----------
const tokens = JSON.parse(read('project/tokens.json'));
const colours = tokens.color.tokens;
const byName = Object.fromEntries(colours.map((t) => [t.name, t.value]));
function resolveToken(value) {
  let v = value;
  for (let i = 0; i < 10 && typeof v === 'string' && v.startsWith('{'); i += 1) v = byName[v.slice(1, -1)];
  return v;
}

// ---------- shared page pieces ----------
const tokensCss = read('dist/web/tokens.css');
const typeAliases = tokensCss.split('\n').filter((l) => l.startsWith('.type-')).map((l) => l.replace('.type-', '.')).join('\n');
const wordmark = read('project/assets/Logos/an3s-wordmark.svg');
const wordmarkUri = `data:image/svg+xml;base64,${Buffer.from(wordmark).toString('base64')}`;

// ---------- hero ----------
function heroPage() {
  const head = `
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${file('dist/web/tokens.css')}">
<style>${typeAliases}</style>
<link rel="stylesheet" href="${file('project/components/bundle.css')}">
<style>
  html, body { width: 1600px; height: 600px; overflow: hidden; }
  .an3s-starfield { height: 600px; }
  .hero { box-sizing: border-box; height: 600px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; padding: 48px 72px; text-align: center; }
  .hero .an3s-gradient-text { margin: 0; }
  .hero .wordmark { display: block; width: 520px; height: auto; }
  .hero .an3s-eyebrow { width: 100%; max-width: 560px; }
  .hero .an3s-statement { max-width: 1000px; margin: 0; }
  .hero .stats { margin: 0; color: var(--ink-muted); font-size: 12px; line-height: 18px; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; }
  .hero .stats b { color: var(--ink); font-weight: 600; }
</style>
<script src="${REACT[0]}"></script>
<script src="${REACT[1]}"></script>
<script src="${file('project/components/bundle.js')}"></script>`;
  const body = `<div id="root"></div>
<script>
  var A = window.AN3S, h = React.createElement;
  ReactDOM.createRoot(document.getElementById('root')).render(
    h(A.Starfield, { seed: 2003, minHeight: 600 },
      h('div', { className: 'hero' },
        h(A.GradientText, null, 'Fueling growth at the intersection of'),
        h('img', { className: 'wordmark', alt: 'AN3S', src: '${wordmarkUri}' }),
        h(A.Eyebrow, null, 'Design System · Neon Night'),
        h(A.Statement, null, 'The ', h(A.Highlight, { tone: 'pink' }, 'visual language'), ' of ', h(A.Highlight, { tone: 'cyan' }, 'AN3S'), ', in code & light'),
        h('p', { className: 'stats' }, h('b', null, '23'), ' colours · ', h('b', null, '12'), ' type styles · ', h('b', null, '12'), ' components · ', h('b', null, '8'), ' disciplines'),
        h(A.GradientText, null, 'Strategy, Chaos, and Experimental Tech')
      )
    )
  );
</script>`;
  return doc(head, body);
}

// ---------- colour ----------
function palettePage() {
  const cells = colours.map((t) => {
    const value = resolveToken(t.value);
    return `<figure class="cell"><div class="chip"><span style="background:${value}"></span></div><figcaption><b>${esc(t.name)}</b><code>${esc(value)}</code></figcaption></figure>`;
  }).join('\n');
  const head = `<link rel="stylesheet" href="${FONTS}">
<style>
  html, body { margin: 0; width: 1600px; height: 640px; background: #03041d; color: #fff; font-family: "Montserrat", "Segoe UI", system-ui, sans-serif; }
  .wrap { box-sizing: border-box; padding: 56px 64px; }
  header { display: flex; align-items: baseline; justify-content: space-between; gap: 24px; border-bottom: 1px solid #d0ccd852; padding-bottom: 18px; margin-bottom: 28px; }
  h1 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: .18em; text-transform: uppercase; }
  .sub { color: #b2b1b6; font-size: 12px; font-weight: 500; letter-spacing: .16em; text-transform: uppercase; }
  .grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 18px 20px; }
  .cell { margin: 0; }
  .chip { height: 58px; border: 1px solid #d0ccd852; border-radius: 18px; background: #03041d; overflow: hidden; }
  .chip span { display: block; height: 100%; }
  figcaption { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin-top: 8px; }
  b { font-size: 12.5px; font-weight: 600; letter-spacing: .02em; }
  code { font-family: ui-monospace, "Cascadia Code", Consolas, monospace; font-size: 10.5px; color: #b2b1b6; }
</style>`;
  const body = `<div class="wrap"><header><h1>Colour</h1><span class="sub">23 tokens · one theme · Neon Night</span></header><div class="grid">${cells}</div></div>`;
  return doc(head, body);
}

// ---------- type ----------
function typePage() {
  const row = (s) => `<div class="row">
    <div class="sample" style="font-family:var(--font-${s.family || 'sans'});font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight};letter-spacing:${s.letterSpacing || '0'}">${esc(s.sample)}</div>
    <div class="meta"><b>${esc(s.name)}</b><span>${esc(s.fontSize)} / ${esc(s.lineHeight)} · ${s.fontWeight}${s.letterSpacing ? ` · ${esc(s.letterSpacing)}` : ''}</span></div>
  </div>`;
  const group = (g) => `<section><h2>${esc(g.name)}</h2>${g.styles.map(row).join('\n')}</section>`;
  const [display, text, code] = tokens.type.groups;
  const head = `<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${file('dist/web/tokens.css')}">
<style>
  html, body { margin: 0; width: 1600px; height: 920px; background: #03041d; color: #fff; font-family: var(--font-sans); }
  .wrap { box-sizing: border-box; padding: 56px 64px; }
  header { display: flex; align-items: baseline; justify-content: space-between; gap: 24px; border-bottom: 1px solid #d0ccd852; padding-bottom: 18px; margin-bottom: 32px; }
  h1 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: .18em; text-transform: uppercase; }
  .sub { color: #b2b1b6; font-size: 12px; font-weight: 500; letter-spacing: .16em; text-transform: uppercase; }
  .cols { display: grid; grid-template-columns: 1.45fr 1fr; gap: 56px; align-items: start; }
  .cols > * { min-width: 0; }
  h2 { margin: 0 0 6px; color: #b2b1b6; font-size: 12px; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; }
  .row { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; min-width: 0; padding: 14px 0; border-bottom: 1px solid #d0ccd852; }
  .sample { min-width: 0; overflow-wrap: break-word; }
  .meta { flex: none; text-align: right; }
  .meta b { display: block; font-size: 11.5px; font-weight: 600; letter-spacing: .04em; }
  .meta span { display: block; margin-top: 2px; color: #b2b1b6; font-family: ui-monospace, "Cascadia Code", Consolas, monospace; font-size: 10px; }
</style>`;
  const body = `<div class="wrap"><header><h1>Typography</h1><span class="sub">12 styles · Montserrat · one family</span></header><div class="cols">${group(display)}<div>${group(text)}${group(code)}</div></div></div>`;
  return doc(head, body);
}

// ---------- component previews ----------
function previewPage(name) {
  let html = read(`project/components/${name}/preview.html`);
  if (name === 'Starfield') html = html.replaceAll('/_blob/42e851e6966927b7c82328d850e5bcd1', wordmarkUri);
  html = html.replace('<head>', `<head>
<link rel="stylesheet" href="${file('dist/web/tokens.css')}">
<link rel="stylesheet" href="${file('project/components/bundle.css')}">`);
  html = html.replace('</head>', `<script src="${REACT[0]}"></script>
<script src="${REACT[1]}"></script>
<script src="${file('project/components/bundle.js')}"></script>
</head>`);
  return html;
}

const previews = [
  ['Cover', 960, 288, 'cover.png'],
  ['Starfield', 960, 560, 'starfield.png'],
  ['Panel', 960, 400, 'panel.png'],
  ['ServiceGrid', 960, 320, 'service-grid.png'],
  ['Icon', 960, 140, 'icon.png'],
  ['Button', 960, 110, 'button.png'],
];

// ---------- render ----------
mkdirSync(README_ASSETS, { recursive: true });
mkdirSync(SCREENSHOTS, { recursive: true });

console.log('rendering hero');
screenshot(heroPage(), 1600, 600, join(README_ASSETS, 'hero.png'), { wait: 15000 });
console.log('rendering palette');
screenshot(palettePage(), 1600, 640, join(README_ASSETS, 'palette.png'), { wait: 8000 });
console.log('rendering type');
screenshot(typePage(), 1600, 920, join(README_ASSETS, 'type.png'), { wait: 8000 });
for (const [name, width, height, out] of previews) {
  console.log(`rendering ${name}`);
  screenshot(previewPage(name), width, height, join(SCREENSHOTS, out), { wait: 12000 });
}
console.log('done');
