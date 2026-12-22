# Consuming the system

`dist/web/` is the generated, portable package for websites and apps. Copy the folder in as-is and record it with its `manifest.json`; never edit the copied files. Regenerate from `project/` instead.

## What is in the package

| File | Use |
| --- | --- |
| `tokens.css` | Every token as a CSS custom property, an `-hsl` channel copy of each colour, and a `.type-<style>` class per type style |
| `shadcn.css` | shadcn/ui role variables pointing at token channels |
| `tailwind-preset.js` | A Tailwind preset whose palette, fonts, radii, shadows and type sizes are only design-system tokens |
| `tokens.ts` | Typed values for code that cannot read CSS (charts, canvas) |
| `assets/` | Wordmark, mark, loader, share image and the eight service icons |
| `manifest.json` | Source hash, Google Fonts URL, the role map and a hash of every file |

## Load order

1. `tokens.css`
2. `shadcn.css` (if you use shadcn/ui roles)
3. your own styles

```html
<link rel="stylesheet" href="/design-system/tokens.css">
<link rel="stylesheet" href="/design-system/shadcn.css">
<link rel="stylesheet" href="/styles/app.css">
```

The system is dark-only. There is no light theme and no light-ground logo variant: put the brand on `deep-space`, `void`, `panel` or a `Starfield`, never on white.

## Tailwind

```js
// tailwind.config.js
import preset from './src/design-system/tailwind-preset.js';

export default {
  presets: [preset],
  content: ['./src/**/*.{html,js,jsx,ts,tsx}'],
};
```

The preset replaces the stock palette and drop shadows. `black` and `white` map to `void` and `ink`; `border` and `input` keep the alpha of `line` and `line-strong`.

## Fonts

Montserrat is served by Google Fonts. Use the URL recorded in `manifest.json` (`googleFontsHref`) rather than retyping the weights:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap">
```

The mono stack is a system stack: `ui-monospace`, Cascadia Code, SF Mono, Menlo, Consolas.

## Roles: pink leads, cyan answers

| Role | Token | Use |
| --- | --- | --- |
| `background` | `deep-space` | Page ground |
| `foreground` | `ink` | Headlines, names, labels |
| `card`, `popover` | `panel` | Raised surfaces |
| `primary` | `pink-glow` | The lead action and words |
| `secondary` | `cyan-glow` | The answer, the follow-up |
| `muted-foreground` | `ink-muted` | Captions, metadata |
| `accent` | `nebula` | Menus and hovers |
| `destructive` | `danger` | Errors and destructive actions |
| `border` | `line` | Decorative hairlines |
| `input` | `line-strong` | Edges that alone mark a control |
| `ring` | `focus` | Keyboard focus (cyan) |
| `chart-1…5` | `pink`, `cyan`, `blue`, `violet`, `ink` | Chart series |

`primary-foreground` and `secondary-foreground` are `on-glow` (`deep-space`): labels sit on the glow tints. `violet` is never text.

## Brand graphics

Take graphics from `assets/` and follow the brand book's Logo rules:

- **Wordmark:** `an3s-wordmark.svg` at 120 px wide or more; `an3s-wordmark-flat.svg` from 72–120 px; below 72 px use the mark instead.
- **Raster fallbacks:** `an3s-wordmark.png` or `an3s-wordmark-on-space.png` only where SVG cannot go, at 366 px wide or less (183 px on 2× screens), never below 96 px.
- **Mark:** `an3s-mark.svg` as the favicon; `an3s-mark-180.png` as the apple-touch-icon; `an3s-mark-512.png` for app manifests and structured-data logos.
- **Loading:** `an3s-loader.svg`.
- **Link previews:** `an3s-share.png` at 1200×630.
- **Icons:** `assets/icons/*.svg`, 48 px in tiles with glow or 20 px inline without.

Keep clear space around the wordmark equal to the height of the "3". Never recolour, stretch, outline or re-set it in a font.

## Verify the copy

`manifest.json` records a SHA-256 for every exported file. Text files are hashed with CRLF normalised to LF. A consumer that vendors the folder should check the hashes so a partial copy or an accidental edit is caught:

```js
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const hash = (path) => {
  const buffer = readFileSync(path);
  const isText = /\.(css|html|js|json|md|mjs|svg|ts)$/.test(path);
  const data = isText ? buffer.toString('utf8').replace(/\r\n/g, '\n') : buffer;
  return createHash('sha256').update(data).digest('hex');
};
```

Compare against `manifest.files[path]`. The repository's `tools/check.mjs` does this for `dist/web/` itself.

## Do not

- Edit files after copying them in; re-sync from `dist/web/`.
- Add a second palette or override the brand colours.
- Put the wordmark on a light ground.
- Use colour as the only status signal: `danger` and `success` always come with a word or an icon.
- Remove `focus-ring` from interactive elements.
