# User guide

[简体中文](USAGE.md) · [Project home](../README.en.md) · [Development guide](DEVELOPMENT.en.md)

## Explore the gallery

Open the [China-accessible primary site](https://shouzhou-kiln-interactive.yuxuan.wiki/) (or the [GitHub Pages deployment](https://yuxuan6426.github.io/shouzhou-kiln-interactive/)). Wide viewports place the main stage and curatorial label side by side above the navigation rail; compact viewports stack the stage, title, view controls, swipeable thumbnail strip and curatorial notes in a single vertical flow. In both layouts, use the Left and Right Arrow keys to switch artifacts or the rail buttons to scroll through thumbnails.

“器物视图” presents the isolated vessel view; “图录原页” presents the scanned catalog page. Among the 78 artifacts, 76 offer both views and 2 open directly in the catalog page view. Select the catalog page stage to inspect the scan in fullscreen and scroll vertically.

Select “查看文物资料” to inspect structured dimensions, excavation and provenance, collection records, technical features and historical significance. Press `Esc` or select the close button to exit either dialog. While a dialog is open, `Tab` and `Shift+Tab` cycle focus inside the modal, and closing restores focus to the trigger button.

## Run locally

Install Node.js 22 and npm:

```sh
git clone https://github.com/yuxuan6426/shouzhou-kiln-interactive.git
cd shouzhou-kiln-interactive
npm ci
npm run dev -- --host 127.0.0.1
```

The default development address is `http://127.0.0.1:3000/` (check terminal output if the port changes). Initial installation requires access to the npm registry; running and building require Node.js only, while Python is optional for regenerating WebP thumbnails.

## Build and host statically

```sh
npm run check
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173/` to inspect the production bundle. Serve `dist/` with any HTTP static server on a root domain, subpath or local intranet; images and styles are bundled locally without external CDNs.

Browser requirements: Chrome 111+, Safari 16.4+, Firefox 128+. Viewports at least 1024 CSS pixels wide with a landscape aspect ratio use the wide layout, and all other sizes use the compact layout. When embedded in an `iframe`, layout queries follow the `iframe` viewport while preserving the active artifact, view mode and open dialog across resizes.

## Troubleshooting

| Symptom | Action |
| --- | --- |
| Port already in use | Stop the conflicting process or pass a different `--port` to `dev` / `preview` |
| Preview shows stale output | Run `npm run build` again and refresh the browser |
| Image fails to load | Check asset paths, deployment subpath and network connectivity, then select the retry button |
| Opening `index.html` over `file://` fails | Serve `dist/` through an HTTP static server |
| Data or manifest validation fails | Align the manifest, files and SHA-256 checksums as documented in the [development guide](DEVELOPMENT.en.md) |

Artifact materials are provided for learning, exchange and noncommercial distribution; see [material terms](../ASSET_LICENSE.en.md).
