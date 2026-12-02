# 检索、导览与引用

[English](DISCOVERY.en.md) · [首页](../README.md) · [Agent 指南](AGENT_GUIDE.md)

| 文件 | 用途 |
| --- | --- |
| [llms.txt](../llms.txt) | 中英文核心文档结构化导航 |
| [llm.txt](../llm.txt) | 与 `llms.txt` 内容一致的兼容入口 |
| [llms-full.txt](../llms-full.txt) | 核心双语指南合并全文，内置仓库绝对链接 |
| [catalog.json](catalog.json) | 78 件文物的稳定标识、中英文名称、时期、标签与文件路径 |
| [asset-rights.json](asset-rights.json) | 逐件素材来源、授权范围、加工元数据与 SHA-256 校验值 |
| [CITATION.cff](../CITATION.cff)、[CodeMeta](../codemeta.json) | 软件作者、仓库地址与学术引用元数据 |

上述索引供检索工具与代码助手直接读取；前端应用在运行时仅加载 `src/data/shouzhou_ceramics.json`。

## 生成与检查

```sh
npm run docs:generate
npm run docs:check
npm run catalog:search -- szk-003
```

`docs:generate` 读取运行 JSON、权利清单与核心 Markdown，按固定顺序确定性生成 `docs/catalog.json`、双语素材清单及 `llms.txt`、`llm.txt`、`llms-full.txt`。`docs:check` 比对派生文件是否最新，并校验全仓相对链接、图片路径、标题锚点与 JSON 示例语法。

`catalog:search` 支持按 `archiveId` 或中英文关键词（多词取交集）检索，输出标准 JSON 数组；直接运行 `node scripts/search_catalog.mjs szk-003` 可获得不含 npm 前缀日志的纯 JSON 输出。

## 引用与复用

引用展台软件请注明作者 **缪雨轩**、项目名称与仓库地址（`https://github.com/yuxuan6426/shouzhou-kiln-interactive`）。引用具体文物图像或著录信息请注明 `archiveId` 及来源清单记录，并遵守[素材使用说明](../ASSET_LICENSE.md)。MIT 软件许可与非商用素材条款分别适用于对应内容。
