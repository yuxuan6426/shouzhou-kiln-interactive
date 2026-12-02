# Discovery, navigation and citation

[简体中文](DISCOVERY.md) · [Home](../README.en.md) · [Agent guide](AGENT_GUIDE.en.md)

| File | Purpose |
| --- | --- |
| [llms.txt](../llms.txt) | Bilingual documentation index |
| [llm.txt](../llm.txt) | Compatibility alias identical to `llms.txt` |
| [llms-full.txt](../llms-full.txt) | Combined core bilingual guides with repository links |
| [catalog.json](catalog.json) | Stable artifact IDs, Chinese/English titles, periods, tags and file paths |
| [asset-rights.json](asset-rights.json) | Material sources, permitted uses, processing metadata and SHA-256 checksums |
| [CITATION.cff](../CITATION.cff), [CodeMeta](../codemeta.json) | Software author, repository URL and citation metadata |

Retrieval tools and coding agents read these files from the repository, while the web application loads `src/data/shouzhou_ceramics.json` at runtime.

## Generate and check

```sh
npm run docs:generate
npm run docs:check
npm run catalog:search -- szk-003
```

`docs:generate` deterministically builds `docs/catalog.json`, the bilingual inventories and `llms.txt`, `llm.txt` and `llms-full.txt` from runtime JSON, the rights manifest and core Markdown guides. `docs:check` verifies that derived files match source content and validates repository-relative links, images, heading anchors and JSON code blocks.

`catalog:search` matches `archiveId` or Chinese/English keywords using AND semantics and prints a JSON array. Run `node scripts/search_catalog.mjs szk-003` directly for pure JSON output without npm log headers.

## Cite and reuse

Cite the software with **缪雨轩 (Miao Yuxuan)**, the project title and repository URL (`https://github.com/yuxuan6426/shouzhou-kiln-interactive`). When referencing individual artifacts, include `archiveId` and the source record from the manifest under the [material terms](../ASSET_LICENSE.en.md). MIT code licensing and noncommercial material terms apply to their respective assets.
