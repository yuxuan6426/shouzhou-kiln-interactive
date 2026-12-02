# Contributing

[简体中文](CONTRIBUTING.md) · [Development guide](docs/DEVELOPMENT.en.md)

Contributions that improve gallery interactions, refine artifact records or expand bilingual documentation are welcome. Open [project issues](https://github.com/yuxuan6426/shouzhou-kiln-interactive/issues) for reproducible bugs and feature proposals.

1. Create a branch from `main` and summarize the intended behavior and verification results.
2. Use Node.js 22, install dependencies with `npm ci`, and run `npm run check`.
3. Keep Chinese and English documentation synchronized. Run `npm run docs:generate` after editing guides, manifests or artifact data.
4. For UI or style changes, verify rail navigation, view switching, fullscreen reading, record dialogs, keyboard focus trapping and compact viewports.
5. For dependency updates, run `npm audit` and synchronize third-party license notices.

Original code and engineering documentation contributions are licensed under MIT. Material additions or replacements require verifiable source and permission records alongside updated manifests, sidecars and SHA-256 checksums; existing artifact materials follow the noncommercial terms in [ASSET_LICENSE.en.md](ASSET_LICENSE.en.md). Include the `archiveId` and supporting reference when submitting content corrections.
