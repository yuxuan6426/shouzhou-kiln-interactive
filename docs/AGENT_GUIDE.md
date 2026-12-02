# Agent 阅读与开发指南

[English](AGENT_GUIDE.en.md) · [项目首页](../README.md) · [索引说明](DISCOVERY.md)

## 文件导航

| 任务 | 入口 | 关键文件 |
| --- | --- | --- |
| 了解作品与交互 | [项目首页](../README.md)、[使用指南](USAGE.md) | `src/App.jsx`、`src/components/` |
| 检索单件文物 | [机器目录](catalog.json)、[素材清单](ASSET_INVENTORY.md) | `src/data/shouzhou_ceramics.json` |
| 调整外观与布局 | [二次开发教程](DEVELOPMENT.md) | `src/components/`、`src/index.css`、`tailwind.config.js` |
| 新增或修订文物 | [完整字段示例](DEVELOPMENT.md#4-添加一件展品完整字段示例) | 运行数据、档案索引、逐件解析件与权利清单 |
| 核查许可与来源 | [素材使用说明](../ASSET_LICENSE.md)、[第三方声明](../THIRD_PARTY_NOTICES.md) | `LICENSE`、`docs/asset-rights.json` |

仓库开发约定见 [AGENTS.md](../AGENTS.md)（[中文](../AGENTS.zh-CN.md)）。`llms.txt` 提供文档索引，`llms-full.txt` 合并核心中英文指南全文。

## 查找文物与来源

```sh
npm run catalog:search -- szk-003
npm run catalog:search -- "Celadon-glazed"
npm run catalog:search -- 龙柄
```

检索输出为 JSON 数组，通过稳定标识 `archiveId`（`szk-001` 至 `szk-078`）关联运行记录、图录原页、器物处理图与逐件解析件。说明软件行为时以源码与实际运行表现为准；说明文物信息时引用 `archiveId` 及已核实的档案记录，未知的书目版次与印刷页码保持留空。

## 安装与运行

```sh
git clone https://github.com/yuxuan6426/shouzhou-kiln-interactive.git
cd shouzhou-kiln-interactive
npm ci
npm run check
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

使用 Node.js 22，本地预览默认监听 `http://127.0.0.1:4173/`。

## 内容维护流程

1. 运行 `npm run catalog:search -- szk-003` 定位目标条目及其关联文件路径。
2. 同步修改 `src/data/shouzhou_ceramics.json`、`public/assets/ceramics/archive/index.json` 与对应 `szk-*.json`。
3. 更新 `docs/asset-rights.json` 中受影响文件的 SHA-256 校验值。
4. 运行 `npm run docs:generate` 与 `npm run check`。
5. 在浏览器中核验该展品的双视图切换、档案摘要弹窗与全屏原页阅览。

## 界面维护流程

修改弹层或舞台组件时，重点检查 `GalleryDialog.jsx` Portal 挂载、底层 `inert` 锁定、`Escape` 关闭、`Tab` / `Shift+Tab` 焦点循环以及宽屏/窄屏切换时的状态保持。若校验脚本报错，按提示的 `archiveId` 或文件路径修正源文件后重新执行 `npm run docs:generate` 与 `npm run check`。提交流程见[贡献指南](../CONTRIBUTING.md)。
