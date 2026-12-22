# Publishing the artifact

The design system is published as a Claude Design System artifact from `project/`. This repository has no publish script: publishing uses the artifact type's own flow. This is the single runbook; the root README and `.index/` point here instead of repeating instructions.

## Before you publish

1. **Re-read the live copy.** Open the artifact and read the current version before changing anything. Never publish over edits you have not seen.
2. **Edit `project/`.** `project/<path>` mirrors the artifact's own files one-to-one.
3. **Rebuild what is generated.**
   - `node tools/brand/build.mjs` when wordmark geometry, colour tokens or share-image components changed.
   - `node tools/export.mjs` to refresh `dist/web/`.
4. **Check.**
   - `node tools/check.mjs`
   - `node tools/export.mjs --check`
5. **Review what changed.** Only intentional `project/` changes should be published.

## What to publish

- **Only the changed `project/` paths.** Do not re-publish the whole tree for a small change.
- **`project/design-system.json` last**, and only when its own keys change: title, namespace, libraries or asset records. Re-read the live copy immediately before sending it.
- **Binary assets** under `project/assets/` are uploads referenced by blob id in `design-system.json`. A changed image is uploaded again and its record updated; replacing the file alone does not update the artifact.
- **`index.d.ts`** is published as `text/plain`.

Do not publish `dist/web/`, `.index/`, `tools/`, `docs/`, `assets/`, or the root README to the artifact: it mirrors `project/` only.

## `lastChange`

Update `design-system.json`'s `lastChange` (`by`, `at`, `via`, `note`) only when you publish a changed `design-system.json`. It describes the last change to the index, not every brand-book edit. This is the convention this runbook adopts to end the disagreement between the older instructions.

## After you publish

- Verify the new artifact version and that the changed pages look right in the viewer.
- Record the publish in `.index/context-refresh-log.md`: date, scope, summary.
- If a brand rule changed, make sure it is in the brand book and in `CHANGELOG.md`.
- Keep `project/` and `dist/web/` consistent; consumers verify against the manifest.

## Safety

The artifact is private. Do not publish credentials, private customer data, personal information or internal URLs. When in doubt, follow the brand book and ask the brand owner before publishing anything that changes the brand's meaning.
