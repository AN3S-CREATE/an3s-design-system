# Contributing

This repository is AN3S's source of truth for its visual language. Changes are small, deliberate and verified.

## Ground rules

- `project/` is the source of truth. Edit it, not `dist/web/`.
- Generated output is committed with its source: `project/` and `dist/web/` travel together.
- The tooling has no npm dependencies. Use Node built-ins unless there is a strong reason.
- The brand book (`project/README.md`) governs anything visual. Read it and `.index/key-decisions.md` before changing tokens, themes, fonts or the component set.
- No secret values in the repository.

## Setup

- Node.js 18 or newer.
- Chrome or Edge for PNG renders (optional: `node tools/brand/build.mjs --svg` needs no browser).
- No install step.

## The change loop

1. Edit the source under `project/`, or the tooling under `tools/`.
2. If the change is brand-affecting, update the brand book and record it in `CHANGELOG.md`.
3. Rebuild:
   - `node tools/brand/build.mjs` when wordmark geometry, colour tokens or share-image components changed.
   - `node tools/export.mjs` to refresh `dist/web/`.
4. Verify:
   - `node tools/check.mjs`
   - `node tools/export.mjs --check`
5. Update the context map: `.index/file-inventory.md`, plus `architecture.md` or `key-decisions.md` when affected.
6. Update the README or `docs/` when behaviour or usage changed.
7. Commit `project/` and `dist/web/` together, with a message that says what changed and why.

## Checks

| Command | What it proves |
| --- | --- |
| `node tools/check.mjs` | JSON parses; the bundle contract holds; previews carry `@dsCard`; README links, images and anchors resolve; manifest hashes match; asset records exist |
| `node tools/export.mjs --check` | `dist/web/` matches `project/tokens.json`, has no leftovers, and every role pairing passes contrast |
| `node --check <file>` | A script parses |

CI runs the same checks on every push and pull request.

## Code conventions

There is no linter or formatter configured. Match the surrounding code:

- ES modules in `tools/`, 2-space indentation, single quotes, semicolons.
- `project/components/bundle.js` is a classic browser script assigned to `window.AN3S`: no `import`, no `eval`, no network access, and no literal `</script` or `<!--`.
- Component CSS is prefixed `an3s-` and reads tokens through `var(--token)`. Raw values are only for effect metrics (blur and glow radii, mask channels) or documented fallbacks.
- Every component gets a README and a preview whose first line is the `@dsCard` marker.

## Assets

- SVG assets must survive the artifact's asset store: no essential `<style>`, unique filter ids, no XML comments. The store re-serialises SVGs, so compare stored records after normalisation, never raw bytes.
- PNG and WebP are uploaded as-is; keep them optimised.
- Do not modify the official wordmark geometry. Change `tools/brand/geometry.mjs` only when tracing the artwork deliberately.

## Branches and review

No branch or commit convention is documented. Keep changes scoped, describe the source and generated changes in the commit, and do not publish to the artifact without review. See [Publishing](publishing.md).
