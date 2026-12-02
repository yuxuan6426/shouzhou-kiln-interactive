# Development guide

[简体中文](DEVELOPMENT.md) · [Project home](../README.en.md) · [Agent guide](AGENT_GUIDE.en.md)

Run commands from the project root. Install Node.js 22, run `npm ci`, and start the development server with `npm run dev -- --host 127.0.0.1`.

## 1. Understand the data flow

```text
src/data/shouzhou_ceramics.json
  → App.jsx resolves asset URLs and owns selected artifact, view mode and active dialog state
  → ArtifactRail renders the horizontal thumbnail strip
  → CeramicDisplay renders the vessel view and catalog page stage
  → DataPanel renders the curatorial record dialog
  → ArchiveReader renders the fullscreen catalog page reader
```

`public/assets/ceramics/archive/index.json` and the individual `szk-*.json` files store archival index entries and extracted source records, kept aligned with runtime data by validation scripts. Vite copies all files in `public/` into `dist/`; confirm permissions before replacing exhibition materials, as outlined in [material terms](../ASSET_LICENSE.en.md).

## 2. Customize the gallery appearance

Tailwind CSS 4.3 runs through `@tailwindcss/vite` in `vite.config.js`. `src/index.css` loads the palette in `tailwind.config.js` via `@config` and declares template scan paths via `@source`. Write complete Tailwind class literals so static scanning picks them up reliably.

| Goal | File | Location |
| --- | --- | --- |
| Browser tab title | `index.html` | `<title>` |
| Chinese and English gallery titles | `src/App.jsx` | Header banner |
| Celadon and bronze color palettes | `tailwind.config.js` | `theme.extend.colors` |
| Fonts, animations and scrollbar rules | `src/index.css` | Global styles and utility classes |
| Thumbnail rail scroll step | `src/constants/index.js` | `RAIL_SCROLL_STEP` |
| Main stage and view toggle | `src/components/CeramicDisplay.jsx` | `ModeToggle`, `AssetStage`, `ArchiveStage` |
| Curatorial dialog and dimension rows | `src/components/DataPanel.jsx` | `getDimensionEntries` and detail sections |

The default font stack references locally installed serif fonts (`Noto Serif SC` / `Source Han Serif SC`). Update third-party notices whenever bundling custom font files or additional icon sets.

## 3. Edit an artifact

1. Locate the entry by `archiveId` in `src/data/shouzhou_ceramics.json` and update its curatorial description, period, dimensions or collection fields.
2. When modifying Chinese/English names or `assetSlug`, synchronize `titleZh`, `titleEn`, `assetSlug` and `targetBaseName` in `public/assets/ceramics/archive/index.json` and the matching `szk-*.json` sidecar.
3. Keep original scans, processed cutouts and WebP thumbnails aligned by base filename. Runtime paths start with `/assets/ceramics/` and resolve against Vite's `BASE_URL` in `App.jsx`.
4. Recompute SHA-256 values for changed files in `docs/asset-rights.json`, then run `npm run docs:generate` to update the catalog and bilingual inventories.
5. Run `npm run check` and verify the updated stage and dialog in the browser.

`dimensions` supports positive numeric keys matched to vessel geometry: `mouthDiameter`, `bellyCircumference`, `diameter`, `baseDiameter`, `length`, `width`, `thickness`, `baseLength`, `baseWidth` and `height`, paired with `unit`. Omit unknown fields or leave strings empty rather than storing `0`, negative numbers or placeholder words.

`hiddenFields` hides specified UI sections (`dynasty`, `period`, `dimensions`, `excavation`, `collection`, `description`, `highlightTags`, `technicalFeatures`, `historicalSignificance`) while the static JSON remains part of the published bundle.

## 4. Add an artifact: complete field examples

The fictional entry `szk-079` illustrates the expected structure. Place a properly licensed PNG at `public/assets/ceramics/szk-079-demo-vase.png`; add an optional background-removed cutout at `public/assets/ceramics/processed/szk-079-demo-vase.png`, or omit `processedImageUrl` to open directly in the catalog page view.

Append to `src/data/shouzhou_ceramics.json`:

```json
{
  "id": "szk-079",
  "archiveId": "szk-079",
  "name": "示例瓶（结构演示）",
  "nameEn": "Demo Vase",
  "assetSlug": "demo-vase",
  "dynasty": "唐",
  "period": "618-907年",
  "dimensions": { "mouthDiameter": 8.5, "baseDiameter": 7.2, "height": 21.0, "unit": "厘米" },
  "excavation": {},
  "collection": {},
  "description": "用于演示字段结构的示例条目。",
  "highlightTags": ["结构演示"],
  "technicalFeatures": [],
  "historicalSignificance": "",
  "imageUrl": "/assets/ceramics/szk-079-demo-vase.png",
  "thumbnailUrl": "/assets/ceramics/thumbs/szk-079-demo-vase.webp"
}
```

Append to `public/assets/ceramics/archive/index.json`:

```json
{
  "id": "szk-079",
  "archiveId": "szk-079",
  "sourceFileName": "demo-vase-original.png",
  "targetBaseName": "szk-079-demo-vase",
  "titleZh": "示例瓶（结构演示）",
  "titleEn": "Demo Vase",
  "assetSlug": "demo-vase",
  "imageUrl": "/assets/ceramics/szk-079-demo-vase.png",
  "processedImageUrl": ""
}
```

Create `public/assets/ceramics/archive/szk-079.json`:

```json
{
  "archiveId": "szk-079",
  "sourceFileName": "demo-vase-original.png",
  "targetBaseName": "szk-079-demo-vase",
  "titleZh": "示例瓶（结构演示）",
  "titleEn": "Demo Vase",
  "assetSlug": "demo-vase",
  "ocrText": "",
  "dimensionsRaw": "口径8.5厘米，底径7.2厘米，高21.0厘米",
  "dimensionsParsed": { "mouthDiameter": 8.5, "baseDiameter": 7.2, "height": 21.0, "unit": "厘米" },
  "catalogSummary": "用于演示数据结构的示例条目。",
  "confidenceNotes": ""
}
```

To regenerate WebP thumbnails (longest edge 320 px, preferring processed cutouts when available) in a Python 3.10+ environment with Pillow installed:

```sh
python scripts/generate_thumbnails.py
```

Record the new item's source reference, authorization ID and SHA-256 hashes in `docs/asset-rights.json`, then run `npm run docs:generate` and `npm run check`.

## 5. Maintain sources and file versions

`docs/asset-rights.json` (`schemaVersion: 2`) structure:

| Field | Meaning |
| --- | --- |
| `sources` | Source identifiers, filename patterns and bibliographic verification status |
| `authorizations` | Authorization source, recording date, permitted uses and license references |
| `records` | `archiveId`, `runtimeId`, original filename and associated file checksums per artifact |
| `records[].processingMetadata` | Recorded extraction and image-processing pipeline metadata |
| `records[].files` | `role` (`archive-image` / `processed-image` / `thumbnail` / `archive-text`), path, `hashMode` and SHA-256 |
| `sharedFiles` | Cross-collection checksums for runtime JSON and archive index |

Binary images use `hashMode: "raw-bytes"`; JSON files use `hashMode: "utf8-lf"` (normalizing CRLF to LF before hashing). Compute a file's SHA-256 from the project root:

```sh
node --input-type=module -e "import fs from 'node:fs'; import {createHash} from 'node:crypto'; const p=process.argv[1]; const b=fs.readFileSync(p); console.log(createHash('sha256').update(p.endsWith('.json')?b.toString('utf8').replace(/\r\n/g,'\n'):b).digest('hex'))" src/data/shouzhou_ceramics.json
```

Homepage cover art and screenshots are tracked in `docs/assets/manifest.json` and validated alongside artifact files by `npm run rights:check`. After updating hashes, run:

```sh
npm run docs:generate
npm run check
```

When removing an artifact, delete its runtime entry, archive index entry, sidecar JSON, dedicated images in `public/` and `docs/asset-rights.json` record, then refresh shared file hashes.

## 6. Interaction changes and regression checks

- Stage image sources derive directly from the active artifact and view mode, remounting cleanly on selection changes.
- Wide viewports (`min-width: 1024px` and `aspect-ratio > 1/1`) render a fixed-height three-band exhibition frame with subtle `.detail-scroll` scrollbars on long text; compact viewports render a single vertical scroll container with an independent horizontal thumbnail rail.
- `GalleryDialog` portals to `document.body`, marks the background gallery `inert`, pauses arrow-key navigation while open, traps `Tab` / `Shift+Tab`, closes on `Escape` and restores focus to the trigger control.
- Verify UI changes across desktop (`1440×900`, `1280×800`) and mobile (`390×844`, `320×568`) viewports, checking initial load, arrow-key navigation, dual-view toggles, semantic dimension labels across vessel types and fullscreen reading.

## 7. Build, check and deploy

```sh
npm run check
npm audit
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

`npm run check` runs data validation, rights and SHA-256 verification, documentation synchronization and link checks, followed by `vite build`. The default `base: './'` supports both root-domain and subpath static hosting: the China-accessible primary site runs at `https://shouzhou-kiln-interactive.yuxuan.wiki/`, and `.github/workflows/pages.yml` automatically validates, checksums and deploys `dist/` to GitHub Pages (`https://yuxuan6426.github.io/shouzhou-kiln-interactive/`) on pushes to `main`. Update `THIRD_PARTY_NOTICES.md`, `THIRD_PARTY_NOTICES.en.md` and `public/THIRD_PARTY_NOTICES.txt` after dependency upgrades.

## 8. Discovery and citation

See the [discovery guide](DISCOVERY.en.md) for `llms.txt`, `docs/catalog.json` and catalog search commands, and the [Agent guide](AGENT_GUIDE.en.md) for code and content workflows. Cite the software via [CITATION.cff](../CITATION.cff) or [codemeta.json](../codemeta.json), and cite individual artifacts with their `archiveId` and source record.
