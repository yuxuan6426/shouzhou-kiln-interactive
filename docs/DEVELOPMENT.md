# 二次开发教程

[English](DEVELOPMENT.en.md) · [项目首页](../README.md) · [Agent 指南](AGENT_GUIDE.md)

以下命令均在项目根目录执行。准备 Node.js 22，通过 `npm ci` 安装依赖，`npm run dev -- --host 127.0.0.1` 启动开发服务器。

## 1. 理解数据流

```text
src/data/shouzhou_ceramics.json
  → App.jsx 解析资源路径，维护当前展品、视图模式与弹层状态
  → ArtifactRail 渲染底部横向缩略图轨道
  → CeramicDisplay 渲染器物视图与图录原页舞台
  → DataPanel 渲染文物档案摘要弹窗
  → ArchiveReader 渲染图录原页全屏阅读器
```

`public/assets/ceramics/archive/index.json` 与逐件 `szk-*.json` 保存档案来源索引与解析文本，由构建期校验脚本与运行数据保持同步。`public/` 下的静态资源会完整复制到 `dist/`，替换展览内容前请确认所用图文资源的授权范围，详见[素材使用说明](../ASSET_LICENSE.md)。

## 2. 修改展台名称与外观

项目采用 Tailwind CSS 4.3 与 `@tailwindcss/vite`。`src/index.css` 通过 `@config` 加载 `tailwind.config.js` 中的主题色板，并通过 `@source` 指定模板扫描目录；新增样式类请使用完整字面量，便于构建阶段静态提取。

| 需求 | 文件 | 修改位置 |
| --- | --- | --- |
| 浏览器标签标题 | `index.html` | `<title>` |
| 展台中英文标题 | `src/App.jsx` | 顶部标题栏 |
| 青瓷与青铜主题色板 | `tailwind.config.js` | `theme.extend.colors` |
| 全局字体、动效与滚动条样式 | `src/index.css` | 全局规则与工具类 |
| 缩略图单次滚动步长 | `src/constants/index.js` | `RAIL_SCROLL_STEP` |
| 舞台与视图切换 | `src/components/CeramicDisplay.jsx` | `ModeToggle`、`AssetStage`、`ArchiveStage` |
| 档案摘要弹窗与尺寸展示 | `src/components/DataPanel.jsx` | `getDimensionEntries` 与各信息卡片 |

默认字体栈使用本机安装的衬线字体（`Noto Serif SC` / `Source Han Serif SC`）。若新增打包字体或第三方图标库，请同步更新许可声明。

## 3. 修改已有文物

1. 在 `src/data/shouzhou_ceramics.json` 中按 `archiveId` 定位条目，编辑展签说明、年代、尺寸或馆藏字段。
2. 若调整中英文名称或 `assetSlug`，同步更新 `public/assets/ceramics/archive/index.json` 与对应 `szk-*.json` 中的 `titleZh`、`titleEn`、`assetSlug`、`targetBaseName`。
3. 替换图片时同步原图、处理图与缩略图文件名；运行数据中的路径以 `/assets/ceramics/` 开头，由 `App.jsx` 结合 Vite `BASE_URL` 解析。
4. 更新 `docs/asset-rights.json` 中受影响文件的 SHA-256 校验值，运行 `npm run docs:generate` 刷新目录与双语清单。
5. 执行 `npm run check` 并在浏览器中核验该条目的主舞台与弹窗显示。

`dimensions` 支持按器物形制选用语义化正数键：`mouthDiameter`（口径）、`bellyCircumference`（腹围）、`diameter`（直径）、`baseDiameter`（底径/底座径）、`length`（长度/枕面长）、`width`（宽度/枕面宽）、`thickness`（厚度）、`baseLength`（底座长）、`baseWidth`（底座宽）、`height`（高度）与 `unit`（单位）。未知字段直接省略或留空字符串，不使用 `0`、负数或“不详”等占位文本。

`hiddenFields` 支持按条目在界面上隐藏指定分区（`dynasty`、`period`、`dimensions`、`excavation`、`collection`、`description`、`highlightTags`、`technicalFeatures`、`historicalSignificance`）；静态 JSON 本身仍随站点发布。

## 4. 添加一件展品：完整字段示例

以下虚构条目（编号 `szk-079`）演示标准数据结构。请准备自有或具备明确授权的 PNG 图像放入 `public/assets/ceramics/szk-079-demo-vase.png`；若有透明背景器物图则放入 `public/assets/ceramics/processed/szk-079-demo-vase.png`，无处理图时省略 `processedImageUrl` 即可默认展示图录原页。

向 `src/data/shouzhou_ceramics.json` 数组末尾追加：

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

向 `public/assets/ceramics/archive/index.json` 数组末尾追加：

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

新建 `public/assets/ceramics/archive/szk-079.json`：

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

如需批量重新生成 WebP 缩略图（最长边 320 像素，优先读取同名处理图），可在安装 Pillow 的 Python 3.10+ 环境中运行：

```sh
python scripts/generate_thumbnails.py
```

随后将新条目的来源、授权标识与文件 SHA-256 补入 `docs/asset-rights.json`，执行 `npm run docs:generate` 与 `npm run check`。

## 5. 维护来源与权利清单

`docs/asset-rights.json`（`schemaVersion: 2`）字段结构：

| 字段 | 含义 |
| --- | --- |
| `sources` | 来源标识、原始文件名模式与书目核实状态 |
| `authorizations` | 授权来源、记录日期、允许用途与条款文件引用 |
| `records` | 每件文物的 `archiveId`、`runtimeId`、原文件名与关联文件哈希 |
| `records[].processingMetadata` | 衍生图像的加工链路与提取时间记录 |
| `records[].files` | `role`（`archive-image` / `processed-image` / `thumbnail` / `archive-text`）、路径、`hashMode` 与 SHA-256 |
| `sharedFiles` | 运行数据与汇总档案索引的跨条目哈希记录 |

二进制图片使用 `hashMode: "raw-bytes"`；JSON 文件使用 `hashMode: "utf8-lf"`（计算哈希前将 CRLF 统一为 LF，消除跨操作系统换行差异）。在项目根目录计算单个文件哈希：

```sh
node --input-type=module -e "import fs from 'node:fs'; import {createHash} from 'node:crypto'; const p=process.argv[1]; const b=fs.readFileSync(p); console.log(createHash('sha256').update(p.endsWith('.json')?b.toString('utf8').replace(/\r\n/g,'\n'):b).digest('hex'))" src/data/shouzhou_ceramics.json
```

文档配图与封面单独登记在 `docs/assets/manifest.json` 中，`npm run rights:check` 会同时核验两份清单。修改后依次执行：

```sh
npm run docs:generate
npm run check
```

删除展品时，同步移除运行数据条目、档案索引条目、逐件解析件、`public/` 下对应图片及 `docs/asset-rights.json` 记录，并更新汇总文件哈希。

## 6. 交互修改与回归验证

- 主舞台图片地址直接由当前选中条目与视图模式派生，切换展品时自动重挂载图片状态。
- 宽屏（宽度 ≥ 1024px 且宽高比 > 1:1）采用固定单屏三段式舞台布局，展签与弹窗正文通过 `.detail-scroll` 提供细滚动条；窄屏采用单列流式布局与独立横滑缩略图轨道。
- `GalleryDialog` 通过 Portal 挂载到 `document.body`，开启时将底层展台设为 `inert` 并暂停方向键切页，支持 `Escape` 关闭、`Tab` / `Shift+Tab` 焦点循环以及关闭后焦点归位。
- 界面修改后请在桌面视口（如 `1440×900`、`1280×800`）与移动视口（如 `390×844`、`320×568`）下核查首屏加载、方向键导航、双视图切换、不同器型尺寸标签及全屏阅读表现。

## 7. 构建、检查与部署

```sh
npm run check
npm audit
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

`npm run check` 依次运行数据校验、素材权利与哈希核验、文档同步与链接检查，并执行 `vite build`。默认 `base: './'` 支持根域名与子路径静态托管：线上主站（`https://shouzhou-kiln-interactive.yuxuan.wiki/`）提供国内直接访问，仓库自带的 `.github/workflows/pages.yml` 在推送到 `main` 分支后自动完成校验、校验和归档与 GitHub Pages（`https://yuxuan6426.github.io/shouzhou-kiln-interactive/`）部署。更新 npm 依赖后请同步维护 `THIRD_PARTY_NOTICES.md`、`THIRD_PARTY_NOTICES.en.md` 与 `public/THIRD_PARTY_NOTICES.txt`。

## 8. 检索与引用

`llms.txt`、`docs/catalog.json` 与检索命令说明见[检索、导览与引用](DISCOVERY.md)；代码与数据定位工作流见 [Agent 指南](AGENT_GUIDE.md)。引用本软件请参考 [CITATION.cff](../CITATION.cff) 或 [codemeta.json](../codemeta.json)；引用具体文物资料请注明 `archiveId` 及对应来源记录。
