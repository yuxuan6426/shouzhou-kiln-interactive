# Shouzhou Kiln Interactive Gallery

[简体中文](README.md) · **[Live gallery (China-accessible) ↗](https://shouzhou-kiln-interactive.yuxuan.wiki/)** · [GitHub Pages ↗](https://yuxuan6426.github.io/shouzhou-kiln-interactive/) · [Run locally](#run-locally) · [Development guide](docs/DEVELOPMENT.en.md)

![Thematic illustration of celadon vessels, kiln arches and the glow of firing](docs/assets/shouzhou-kiln-cover.png)

*Shouzhou kiln thematic illustration · [Source and usage notes](docs/assets/README.md)*

This gallery presents **78 Shouzhou kiln artifacts**, combining isolated vessel views, scanned catalog pages, and structured curatorial records covering dimensions, provenance, and museum collections.

Built with React, the gallery stores its data and images as local static assets and deploys to any static web host. Replace the JSON records and images to adapt it for another exhibition.

**78 artifacts · 76 isolated vessel views · Catalog page comparison · Fullscreen reading · Static deployment**

## Browse artifacts

The gallery is available at the [China-accessible primary site](https://shouzhou-kiln-interactive.yuxuan.wiki/) and via [GitHub Pages](https://yuxuan6426.github.io/shouzhou-kiln-interactive/). Open either address and select an artifact from the navigation rail to inspect the vessel image, Chinese and English titles, curatorial label, and feature tags, or use the Left and Right Arrow keys to step through the collection.

![Live application showing a celadon-glazed jar with four loops and a dragon handle, its description and the artifact navigation strip](docs/assets/gallery.png)

*Gallery screenshot: celadon-glazed dish-mouthed jar with four loops and dragon handle (szk-003).*

| Vessel and catalog page views | Curatorial dossier |
| --- | --- |
| ![Catalog page view displaying the scanned page alongside the artifact description](docs/assets/archive-view.png) | ![Artifact record dialog displaying dimensions, excavation, collection and technical features](docs/assets/artifact-details.png) |
| Switch between the vessel view (“器物视图”) and the catalog page (“图录原页”). Entries without a separate cutout open directly in the catalog page view. | Select “查看文物资料” to inspect dimensions, excavation and provenance, collection details, technical features, and historical significance. |

<details>
<summary><strong>Expand: read the catalog page in fullscreen</strong></summary>

Select the catalog page on stage to inspect the full scan and printed commentary. Press `Esc` or select the close button to return to the gallery.

![Fullscreen archive reader displaying text and artifact details on a scanned page](docs/assets/archive-fullscreen.png)

</details>

## Run locally

Install **Node.js 22** and npm, then run:

```sh
git clone https://github.com/yuxuan6426/shouzhou-kiln-interactive.git
cd shouzhou-kiln-interactive
npm ci
npm run dev -- --host 127.0.0.1
```

Open the local URL printed in the terminal (default [http://127.0.0.1:3000/](http://127.0.0.1:3000/)).

Run validation checks, build the static site, and preview the production bundle:

```sh
npm run check
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). Serve `dist/` with any HTTP static server.

**Stack:** React 18 · Vite 6 · Tailwind CSS 4. Browser requirements: Chrome 111+, Safari 16.4+, Firefox 128+.

## Usage and development guides

| Topic | Documentation |
| --- | --- |
| Browse the gallery | [Primary site (China-accessible)](https://shouzhou-kiln-interactive.yuxuan.wiki/) · [GitHub Pages](https://yuxuan6426.github.io/shouzhou-kiln-interactive/) · [User guide](docs/USAGE.en.md) |
| Replace or add artifacts | [Development guide](docs/DEVELOPMENT.en.md): connect runtime data, images and archive records |
| Customize colors and layout | [Appearance guide](docs/DEVELOPMENT.en.md#2-customize-the-gallery-appearance): theme settings, global styles and components |
| Agent development | [Agent guide](docs/AGENT_GUIDE.en.md) · [Discovery and citation](docs/DISCOVERY.en.md) · [llms.txt](llms.txt) |
| Find material sources | [Artifact inventory](docs/ASSET_INVENTORY.en.md) and [machine-readable manifest](docs/asset-rights.json) |
| Contribute or report an issue | [Contribution guide](CONTRIBUTING.en.md) · [Project issues](https://github.com/yuxuan6426/shouzhou-kiln-interactive/issues) |

## Licensing and acknowledgments

**Code and original engineering documentation are licensed under [MIT](LICENSE)**, authored by **缪雨轩 (Miao Yuxuan)**. Retain the copyright and license notices when reusing the gallery codebase.

**Artifact materials may be distributed for noncommercial learning and exchange.** Material authorization is provided by the School of Art and Design, Huainan Normal University (淮南师范学院美术与设计学院); see the [material terms](ASSET_LICENSE.en.md).

Thanks to the School of Art and Design, Huainan Normal University, for authorizing the use of the materials. See [third-party software notices](THIRD_PARTY_NOTICES.en.md) and the [visual asset notes](docs/assets/README.md) for software credits and documentation visuals.
