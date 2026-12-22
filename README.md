<div align="center">

<h1>AN3S Design System</h1>

<p><strong>Neon light in deep space.</strong><br>
The tokens, components, brand book and web export behind every AN3S surface.</p>

<p>
  <code>23 COLOURS</code> &nbsp;·&nbsp;
  <code>12 TYPE STYLES</code> &nbsp;·&nbsp;
  <code>12 COMPONENTS</code> &nbsp;·&nbsp;
  <code>1 DARK THEME</code>
</p>

<img src="assets/readme/hero.png" alt="AN3S Design System: the AN3S wordmark over a neon starfield, with the brand tagline and counts of 23 colours, 12 type styles, 12 components and 8 disciplines." width="100%">

<p>
  <a href="#the-vision">Vision</a> &nbsp;·&nbsp;
  <a href="#what-it-can-do">Capabilities</a> &nbsp;·&nbsp;
  <a href="#under-the-hood">Architecture</a> &nbsp;·&nbsp;
  <a href="#the-technology-behind-it">Technology</a> &nbsp;·&nbsp;
  <a href="#inside-the-experience">Experience</a> &nbsp;·&nbsp;
  <a href="#launch-the-project">Launch</a> &nbsp;·&nbsp;
  <a href="#development-status">Status</a>
</p>

</div>

## The Vision

AN3S is Andries Liebenberg's strategic development and growth practice, established in 2003. Its identity is neon light in deep space: Neon Pink for strategy and the human side, Neon Cyan for technology, Violet and Electric Blue carrying the light between them, and everything on `deep-space`.

This repository exists so that identity is executable, not just described. It turns the brand's key visual into a working system: named colour and type tokens, React components, logo and icon assets, motion rules, voice guidance, and a generated web export. A website, document, slide, social tile or agent working on AN3S material can then start from the same source instead of reinterpreting a poster.

What makes the approach distinctive is the chain of custody. Colours were measured from the key visual. The wordmark was redrawn as vectors fitted to the original raster. Brand graphics are built from geometry and tokens rather than hand-edited. The web export refuses to finish when a shadcn role pairing misses its contrast minimum. And the system is opinionated on purpose: one dark theme, one type family, pink leads and cyan answers.

## Overview

The AN3S Design System is a file-based design system and brand book. `project/` holds the source of truth, `tools/` builds the brand graphics and the web export, `dist/web/` is the generated package consumers use, and `.index/` is the context map for people and agents working in the repository.

| | |
| --- | --- |
| **Brand** | AN3S, Andries Liebenberg's practice, est. 2003 |
| **Theme** | One: Neon Night |
| **Source of truth** | `project/` |
| **Published as** | A private Claude Design System artifact |
| **Web output** | `dist/web/`: CSS custom properties, shadcn roles, Tailwind preset, TypeScript tokens, brand assets and a hash manifest |
| **Runtime dependency** | React 18 as a global for the component bundle; no Node package dependencies |
| **Primary consumers** | an3s.info and any AN3S surface that needs the same visual language |

**Who it serves:** designers and developers building AN3S surfaces, whoever maintains the published artifact, and AI agents that need accurate brand context without a running service. **Core workflow:** change `project/`, rebuild what is generated, verify the export, and ship `project/` and `dist/web/` together.

## What It Can Do

### Foundations

- **Colour, measured from the key visual.** 23 tokens across grounds, hairlines, ink, neon, glow tints and status colours. Pink leads, cyan answers, and violet only lives between them.
- **One type system.** Montserrat 300–800 in 12 styles. The brand's move is contrast: Light against ExtraBold, with tracking that widens as the text gets smaller.
- **Space, radius and light.** Eight spacing steps, four radii, three glow shadows plus a focus ring, and three gradients. Depth comes from glow, never from drop shadows.
- **Motion v1.** Four durations, one stagger and two curves. Light first, travel last; everything is still under `prefers-reduced-motion`.
- **Voice and copy rules.** How the name is written, when to use "&", how long a display line may run, and the pink-asks/cyan-answers turn order.
- **Layout patterns.** Panel rules, Chaos Gap, Strata, the Discipline Ledger and the approved homepage hero.

![Every colour token as a swatch with its name and value: grounds, lines, ink, neon, glow tints and status colours on deep-space.](assets/readme/palette.png)

![Every type style set in Montserrat at its real size, weight and tracking, from the name lockup to code.](assets/readme/type.png)

### Components

Twelve React components are exposed on `window.AN3S` by `project/components/bundle.js`. Each has a usage guide and a live preview.

| Group | Component | What it gives you |
| --- | --- | --- |
| **Surfaces** | `Panel` | Neon-edged surface with a tab label notched into the top edge |
| **Surfaces** | `Halo` | Neon ring and bloom framing one subject |
| **Surfaces** | `Starfield` | The deep-space ground: gradient, smoke, stars, streaks and circuit traces |
| **Content** | `ServiceGrid` | Icon-over-label tiles divided by hairlines |
| **Content** | `Icon` | Two-tone neon line icon, one per discipline |
| **Content** | `AwardWall` | Grid of award marks in single-colour white |
| **Typography** | `GradientText` | One uppercase tagline line filled with `gradient-glow` |
| **Typography** | `Eyebrow` | Small uppercase marker between pink and cyan rules |
| **Typography** | `NameLockup` | Two-line name: Light first name over ExtraBold surname |
| **Typography** | `Statement` | Uppercase tracked descriptor line |
| **Typography** | `Highlight` | ExtraBold glow-tinted word inside a statement |
| **Actions** | `Button` | Uppercase action button, glow or outline |

Five further guides document compositions rather than exports: `ChaosGap`, `Strata`, `AskAnswer`, `DisciplineLedger` and `Hero`. They are rules for building surfaces from the same tokens, not additional entries in `window.AN3S`.

### Delivery

- **Brand assets.** The wordmark (glowing master, flat and loader versions), the mark (SVG plus 180 px and 512 px PNGs), the original raster wordmarks, eight discipline icons, the key visual and the share image.
- **Web export.** `tokens.css`, `shadcn.css`, `tailwind-preset.js`, `tokens.ts`, `assets/` and a `manifest.json` of hashes.
- **Brand build.** `tools/brand/build.mjs` writes the logo SVGs from geometry and colour tokens, then renders the PNGs and share image in headless Chrome or Edge.
- **Context map.** `.index/` records the architecture, file inventory, decisions, technical debt and refresh history.
- **Long-form docs.** `docs/` covers consuming the system, publishing the artifact and contributing.

## Under the Hood

```mermaid
flowchart LR
  subgraph source["project/ · source of truth"]
    TK["tokens.json"]
    AS["assets/ · Logos · Icons · Imagery"]
    CP["components/ · bundle.js · bundle.css"]
  end
  subgraph build["tools/"]
    BB["brand/build.mjs"]
    EX["export.mjs"]
  end
  BG["Brand graphics · SVG + PNG"]
  DW["dist/web/"]
  PV["Previews · artifact viewer"]
  CON["Consumers · an3s.info + AN3S surfaces"]
  CTX[".index/ · context map"]

  TK --> CP
  TK --> BB
  AS --> BB
  BB --> BG
  BG --> EX
  TK --> EX
  EX --> DW
  DW --> CON
  CP --> PV
  CTX -.-> TK
  CTX -.-> EX
```

| Piece | Role |
| --- | --- |
| `project/tokens.json` | The only source for colour, type, spacing, radii, glows, gradients, sizes and motion |
| `project/README.md` | The brand book: how to use the tokens, colour order, casing, panels, logo rules, motion, accessibility |
| `project/components/` | `bundle.js` (`window.AN3S`), `bundle.css` (token-driven), `index.d.ts`, a guide and preview per component, pattern guides and the Cover |
| `project/assets/` | Logos, Icons and Imagery, with a README per group |
| `project/design-system.json` | The artifact index: title, namespace, React libraries and asset records |
| `tools/export.mjs` | Generates `dist/web/` and enforces the role-pairing contrast minimums |
| `tools/brand/build.mjs` | Generates the wordmark, mark, loader and share image from geometry and tokens |
| `dist/web/` | The generated package a consumer vendors; verified against `manifest.json` |
| `.index/` | Architecture, file inventory, key decisions, dead-code register, refresh log |

The data flow is one-directional. `tokens.json` becomes CSS custom properties and type classes; `bundle.css` and `bundle.js` consume those variables. `tools/export.mjs` writes the same values into `tokens.css`, `shadcn.css`, a Tailwind preset and typed TypeScript tokens, then hashes every exported file into `manifest.json`. Consumers copy `dist/web/` and check the hashes. Separately, `tools/brand/build.mjs` reads wordmark geometry and colour tokens to write the logo SVGs, then renders the PNGs and share image in a headless browser.

## The Technology Behind It

| Layer | Technology | Notes |
| --- | --- | --- |
| **Core languages** | JavaScript, CSS, HTML, JSON, Markdown | Classic-script bundle, no build step |
| **Typings** | TypeScript declarations | `index.d.ts` documents every component's props |
| **Frontend** | React 18 | Loaded as a global; the bundle assigns `window.AN3S` |
| **Type** | Montserrat via Google Fonts | Weights 300–800; system mono stack for code |
| **Tooling** | Node.js 18+ | Built-in modules only, no npm dependencies |
| **Rendering** | Headless Chrome or Edge | For brand PNGs and the README visuals |
| **Consumer styling** | CSS custom properties, Tailwind preset, shadcn/ui roles | Generated by `tools/export.mjs` |
| **Data** | Files only | No database and no runtime service |

There is no `package.json`, test suite or container configuration in the repository. CI is a single GitHub Actions workflow that runs the syntax, repository-contract and export checks; the engineering-health section records what is still missing.

## Inside the Experience

The system has no end-user application. Its interface is the artifact viewer and the component previews. These captures were rendered from the repository's own `preview.html` files with the same CSS, React 18 and `bundle.js` the viewer injects.

### Cover

![The AN3S system cover: pink, cyan, blue and violet blocks with halo arcs and the AN3S name on deep-space.](assets/screenshots/cover.png)

The first card above the brand book: the palette as blocks, halo arcs and the AN3S name. It follows the key visual's pink-left, blue-right arrangement. There is no small print, so it still reads at thumbnail size.

### Starfield

![The Starfield component with the key visual's right-hand column over it: tagline, name lockup, wordmark, statement and foot tagline.](assets/screenshots/starfield.png)

The deep-space ground doing its actual job: smoke at the edges, a calm middle for type. Stars are drawn from a seed, so the same seed always produces the same sky. This capture also shows the complete type hierarchy in one frame.

### Panel

![Two neon-edged panels side by side: Awards in pink and Core Work in blue, with their tab labels notched into the top edges.](assets/screenshots/panel.png)

Awards and Core Work side by side, as on the key visual. The tab label is notched into the top edge and the edge, not the fill, defines the surface. It is also the clearest view of how `ServiceGrid` and `AwardWall` behave inside a panel.

### Service Grid

![The eight AN3S disciplines as icon-over-label tiles divided by hairlines.](assets/screenshots/service-grid.png)

The eight disciplines in reading order, divided by hairlines rather than boxes. Each tile pairs a two-tone icon with a short label. The grid picks its column count from the available width; the engineering-health section records the known limit when the item count does not divide evenly.

### Icons

![The eight discipline icons at 48px with glow, followed by three 20px inline icons without glow.](assets/screenshots/icon.png)

The eight discipline icons at 48 px with glow, then three at 20 px inline without it. Primary forms are pink and details cyan. The set was drawn for the system to match the key visual's small raster icons; it is not the original artwork.

### Button

![Three buttons: a glow-filled primary action, an outline action, and a disabled outline action.](assets/screenshots/button.png)

The action component: a glow fill for the one main action, an outline for everything else, and a disabled state. The key visual has no controls, so `Button` is the system's one intentional addition.

## From Input to Impact

This is the change loop the repository is built around.

```mermaid
flowchart TD
  A["Edit files under project/"] --> B{"Wordmark geometry, colour tokens or share-image components changed?"}
  B -- Yes --> C["node tools/brand/build.mjs"]
  B -- No --> D["node tools/export.mjs"]
  C --> D
  D --> E["node tools/export.mjs --check"]
  E -- Passes --> F["Commit project/ and dist/web/ together"]
  E -- Fails --> A
  F --> G["Consumer syncs dist/web/ and verifies manifest hashes"]
```

1. **Change the source.** Edit the brand book, tokens, components or assets under `project/`.
2. **Rebuild brand graphics when needed.** If wordmark geometry, a colour token, or a component used by the share image changed, run `node tools/brand/build.mjs` first.
3. **Re-export the web package.** Run `node tools/export.mjs`.
4. **Check it.** `node tools/export.mjs --check` exits non-zero when `dist/web/` is stale or a role pairing misses contrast.
5. **Commit the source and the generated output together.** A consumer must be able to trust `dist/web/` against `project/`.
6. **Consumer sync.** The website copies `dist/web/` in and verifies the manifest; it never edits the copied files.

Publishing the artifact is a separate step: changed `project/` paths are sent to the artifact, with `project/design-system.json` last and only when its own keys change. The full runbook is [docs/publishing.md](docs/publishing.md).

## Engineering Decisions

**One dark theme, deliberately.** The source poster is entirely dark. A light theme would be invention and, because the viewer picks the non-dark theme for light-mode viewers, would become many people's first impression. The trade-off is no light-theme guidance for print or long documents yet.

**Colour measured, not chosen.** Values were sampled from the poster's most saturated pixels per hue band and from its dark pixels. The system stays faithful to the key visual, but it also means a new colour should be justified against that measurement rather than added casually.

**The wordmark is built from geometry.** `tools/brand/geometry.mjs` holds four outlines in the raster's own pixel units, fitted to the actual anti-aliased contours. The SVG traces the artwork it replaces, and colour changes flow from tokens. The trade-off: the geometry is fitted rather than idealised, so it keeps the original's small asymmetries.

**The export is a contract.** `tools/export.mjs` maps tokens onto shadcn roles and refuses to finish when a promised pairing misses its contrast minimum. It also writes hashes so a consumer can detect drift. One consequence is that a design decision (primary is `pink-glow`, secondary is `cyan-glow`) lives in tooling as well as in the brand book; it is recorded in `.index/key-decisions.md`.

**Zero dependencies in the tooling.** The export and brand builds use Node built-ins, and rendering uses a browser already on the machine. The repository stays portable and auditable, but there is no test runner or bundler unless one is added.

**Classic-script components.** The bundle must run in the artifact viewer: no `import`, no `eval`, no network access, and no literal `</script`. React is a global. The trade-off is that consumers cannot tree-shake individual components.

## Development Status

| State | What it covers |
| --- | --- |
| **Implemented** | 23 colour tokens; 12 type styles; spacing, radius, glow, gradient, size and motion tokens; 12 React components plus the Cover; 17 component and pattern guides; the brand book; logo, icon and imagery assets; the web export; the brand build tool; the `.index` context map |
| **Verified now** | `node tools/check.mjs` and `node tools/export.mjs --check` both pass, and CI runs them on every push and pull request |
| **Open follow-ups** | `node --test` suites; semver tags; a one-time `git add --renormalize .` now that `.gitattributes` is in place |
| **Known limitations** | Artifact-first, with no npm package; one dark theme by design; no light-theme brand variants; icons drawn to match rather than original masters; PNG wordmark fallbacks remain; no automated test suite |
| **Experimental** | None recorded in the repository |

## Engineering Health

No `.env` file, credential file, API key, certificate or personal dataset was found. The component bundle is required to stay free of network access, and this README adds no analytics or tracking. The network loads in the repository are Montserrat from Google Fonts and React from jsDelivr in the previews and renders.

| Area | Finding | Evidence | Priority | Recommendation |
| --- | --- | --- | --- | --- |
| Reliability | `useColumns` prefers an even divisor on every fit, so `ServiceGrid` with 5, 7 or 11 items collapses to one column at any width; first paint is unmeasured | `project/components/bundle.js:30–49` | **High** | Search for a divisor only when width actually limits columns; measure in `useLayoutEffect` |
| Testing | No unit or integration tests: the checks cover repository contracts and the export, not component behaviour. Branch protection is not configured in the repository | `.index/dead-code.md` (`dx-6`), `.github/workflows/ci.yml` | **Medium** | Add `node --test` suites for components and tools; enable branch protection when the remote is set up |
| Accessibility | Button link mode forwards `disabled` to `<a>`; `aria-disabled` hides the focus ring; pink/cyan icon strokes in glow buttons fall to 1.2–2.5:1 | `bundle.js:358–365`, `bundle.css:313` | **Medium** | Use `aria-disabled` and drop `href`; restore the ring; switch to `on-glow` strokes inside glow buttons |
| Accessibility | `NameLockup` at 56 px overflows phones, and taglines cannot stay on one line below about 750 px | `bundle.js:212`, `bundle.css:185` | **Medium** | Fluid `size` via `clamp()`; add a narrow-width rule to the brand book |
| Maintainability | An unscoped `body` rule restyles any host page that loads `bundle.css` | `bundle.css:4–10` | **Medium** | Move it into the previews or scope it to an opt-in class |
| Release | No versioned package or tags; consumers vendor `dist/web/` by copy | `.index/dead-code.md` (`dx-7`) | **Medium** | Add semver tags and changelog entries; keep `dist/web/` as the portable output |
| Maintainability | A duplicate Halo rule, several tokens unused by components, and a shared SVG filter id `glow` across icons | `bundle.css` Halo block, `tokens.json`, icon SVGs | **Low** | Delete the duplicate; wire or document unused tokens; give each icon a unique filter id |

The strongest quality control is structural rather than procedural: the export's contrast gate and hash manifest catch two classes of drift that documentation alone would miss.

## Launch the Project

**Prerequisites:** Node.js 18 or newer. Chrome or Edge only for PNG rendering; the SVG-only build needs no browser. Network access is needed for Montserrat and React when rendering the share image or the README visuals. There is no install step and no package manager.

```bash
# Web export (no dependencies)
node tools/export.mjs

# Verify the export is current and every role pairing passes contrast
node tools/export.mjs --check

# Rebuild brand graphics (SVGs + PNGs; needs Chrome or Edge)
node tools/brand/build.mjs

# SVGs only, no browser needed
node tools/brand/build.mjs --svg

# Rebuild the README visuals
node tools/readme/render.mjs
```

**Configuration:** set `CHROME` to a browser path when Chrome or Edge is not in a default location. There is no `.env` file and no API key to configure.

**Viewing the components:** each `project/components/<Component>/preview.html` is written for the artifact viewer, which injects `tokens.css`, `bundle.css`, React 18 and `bundle.js`. There is no standalone preview server in this repository. Open the artifact, or load those dependencies yourself in that order.

**Docker:** no Dockerfile or container configuration is present.

## Build With It

| Path | Role | State |
| --- | --- | --- |
| `project/` | Source of truth; mirrors the artifact's own files | Active |
| `project/tokens.json` | Every colour, type, space, radius, glow, gradient, size and motion token | Active |
| `project/README.md` | Brand book; read before changing anything visual | Active |
| `project/components/` | Bundle, styles, types, 12 component guides and previews, 5 pattern guides, Cover | Active |
| `project/assets/` | Logos, Icons and Imagery with group notes | Active |
| `tools/brand/` | Wordmark geometry and brand-graphic build | Active |
| `tools/export.mjs` | Web export and contrast gate | Active |
| `tools/check.mjs` | Dependency-free checks: JSON, bundle contract, preview markers, README links and anchors, manifest hashes, asset records | New |
| `tools/readme/render.mjs` | README visuals, generated from tokens and the component bundle | New |
| `.github/workflows/ci.yml` | CI: tooling syntax, repository checks and the export check | New |
| `dist/web/` | Generated consumer package; never edit by hand | Generated |
| `.index/` | Architecture, inventory, decisions, debt and refresh log | Active |
| `docs/` | Long-form documentation: consuming, publishing, contributing | New |
| `assets/readme/` | README hero, palette and type renders | New |
| `assets/screenshots/` | Component-preview captures | New |
| `.gitattributes` | LF normalisation for text, binary markers for imagery | New |
| `CHANGELOG.md` | Approved changes, newest first | Active |

**Conventions**

- Edit `project/`; never edit `dist/web/` by hand.
- Commit `project/` and `dist/web/` together, after `--check` passes.
- Run `tools/brand/build.mjs` before `tools/export.mjs` when geometry, colour tokens or share-image components changed.
- Update `.index/file-inventory.md`, and `architecture.md` or `key-decisions.md` when affected, after structural changes.
- Record approved brand changes in `CHANGELOG.md`.
- Keep the no-dependency rule unless there is a strong reason to break it.
- Keep each preview's first-line `@dsCard` marker.
- SVG assets must survive the asset store: no essential `<style>`, unique filter ids, no XML comments.

**Contributing:** [docs/contributing.md](docs/contributing.md) holds the conventions. No code of conduct, issue templates or branch-protection rules are present. Keep changes scoped, run the checks, update the index and changelog, and do not publish to the artifact without review.

## Designed With AN3S

This repository *is* the AN3S Design System, so the relationship is direct rather than aspirational: the brand book in `project/README.md` governs the README, the assets and every surface the system touches.

| Surface | How AN3S is applied | Evidence |
| --- | --- | --- |
| **This README** | Hero, palette and type visuals generated from the real tokens and component bundle; brand graphics are official assets | `assets/readme/`, `project/assets/Logos/` |
| **Component library** | Styles are token-driven (`var(--token)`), not hardcoded brand values | `project/components/bundle.css` |
| **Web export** | Tokens mapped onto shadcn roles; the Tailwind palette, fonts, radii and shadows are only these tokens | `dist/web/` |
| **an3s.info** | Vendors `dist/web/` and verifies the copies against `manifest.json` | `.index/architecture.md` |
| **Future surfaces** | Anything outside `dist/web/` needs a new export or an explicit integration; none is claimed here | — |

The visuals in this README are brand-aligned documentation, not evidence that an unrelated application uses the system. Where integration exists, it is the `dist/web/` package and its hash manifest. The official source is [AN3S-CREATE/an3s-design-system](https://github.com/AN3S-CREATE/an3s-design-system).

## Why It Matters

- **One language across surfaces.** Website, documents, slides, social tiles and events start from the same tokens instead of drifting apart.
- **Brand fidelity by construction.** Measured colours, a vector wordmark and built graphics beat hand-copied hex values.
- **Accessibility in the pipeline.** Contrast ratios are documented in the brand book, and role pairings are enforced at export.
- **Portable and agent-readable.** Plain files and no dependencies: an agent can read the brand book, tokens and component types without a running service.
- **A durable asset.** The system outlives any one website or campaign; `dist/web/` can move to a new framework while `project/` stays the source.
- **A working example.** It shows how AN3S approaches creative engineering: measure the source, encode the rules, generate the output, verify it.

## License & Ownership

No licence file was found in this repository. The design system, brand book, components and assets are proprietary to AN3S / Andries Liebenberg unless a separate agreement says otherwise.

AN3S is Andries Liebenberg's strategic development and growth practice. The AN3S name, wordmark, mark, icons and key visual are brand assets; use follows the rules in the brand book. Montserrat is loaded from Google Fonts and React from a CDN in the previews and renders, so their own licences apply.

<div align="center">

<img src="project/assets/Logos/an3s-wordmark.svg" alt="AN3S" width="300">

<strong>Fueling growth at the intersection of Strategy, Chaos, and Experimental Tech.</strong>

Andries Liebenberg · Strategic Development & Growth Advisor for Intelligent Businesses

<a href="https://github.com/AN3S-CREATE">GitHub</a> &nbsp;·&nbsp; <a href="https://github.com/AN3S-CREATE/an3s-design-system">Design System</a>

<sub>README visuals rendered from the system's own tokens and components by <code>tools/readme/render.mjs</code>.</sub>

</div>
