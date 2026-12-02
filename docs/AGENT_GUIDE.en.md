# Agent reading and development guide

[简体中文](AGENT_GUIDE.md) · [Project home](../README.en.md) · [Discovery guide](DISCOVERY.en.md)

## File navigation

| Task | Start here | Key files |
| --- | --- | --- |
| Understand the gallery | [Home](../README.en.md), [user guide](USAGE.en.md) | `src/App.jsx`, `src/components/` |
| Locate an artifact | [Machine catalog](catalog.json), [material inventory](ASSET_INVENTORY.en.md) | `src/data/shouzhou_ceramics.json` |
| Change layout or theme | [Development guide](DEVELOPMENT.en.md) | `src/components/`, `src/index.css`, `tailwind.config.js` |
| Add or revise an artifact | [Field examples](DEVELOPMENT.en.md#4-add-an-artifact-complete-field-examples) | Runtime data, archive index, sidecars and rights manifest |
| Check licensing and sources | [Material terms](../ASSET_LICENSE.en.md), [third-party notices](../THIRD_PARTY_NOTICES.en.md) | `LICENSE`, `docs/asset-rights.json` |

Repository conventions live in [AGENTS.md](../AGENTS.md) ([Chinese](../AGENTS.zh-CN.md)). `llms.txt` provides structured links, and `llms-full.txt` bundles the core bilingual documentation.

## Find artifacts and sources

```sh
npm run catalog:search -- szk-003
npm run catalog:search -- "Celadon-glazed"
npm run catalog:search -- 龙柄
```

Search results return JSON arrays keyed by the stable `archiveId` (`szk-001` through `szk-078`), linking runtime records, scanned catalog pages, processed vessel cutouts and sidecar files. Ground software descriptions in component source code and observed runtime behavior; cite `archiveId` and verified archival records when describing artifacts, leaving unverified bibliographic editions and printed page numbers blank.

## Install and run

```sh
git clone https://github.com/yuxuan6426/shouzhou-kiln-interactive.git
cd shouzhou-kiln-interactive
npm ci
npm run check
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Use Node.js 22. The production preview serves `http://127.0.0.1:4173/` by default.

## Content maintenance workflow

1. Run `npm run catalog:search -- szk-003` to inspect the record and its associated file paths.
2. Synchronize edits across `src/data/shouzhou_ceramics.json`, `public/assets/ceramics/archive/index.json` and the matching `szk-*.json` sidecar.
3. Recompute SHA-256 hashes for modified files in `docs/asset-rights.json`.
4. Run `npm run docs:generate` and `npm run check`.
5. Verify both stage views, the curatorial record dialog and the fullscreen reader in a browser.

## UI maintenance workflow

When modifying stage or modal components, verify `GalleryDialog.jsx` portal mounting, background `inert` locking, `Escape` dismissal, `Tab` / `Shift+Tab` focus cycling and state preservation across wide and compact viewports. If validation fails, resolve the reported `archiveId` or file path and rerun `npm run docs:generate` and `npm run check`. Submission guidelines are in [CONTRIBUTING.en.md](../CONTRIBUTING.en.md).
