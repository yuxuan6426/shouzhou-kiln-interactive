# 素材使用说明

[English](ASSET_LICENSE.en.md) · [项目首页](README.md)

## 使用范围

本项目中的文物图片、扫描书影、器物处理图、缩略图、档案文字、OCR 文本、译文、运行数据及包含这些内容的界面截图，允许用于交流学习与非商用分发，禁止商业使用。素材使用授权来源为淮南师范学院美术与设计学院。

分发时请保留本说明、既有来源信息与署名。商业用途或超出上述范围的使用需另行取得相应权利人授权。

原创代码与工程文档采用 [MIT](LICENSE) 许可。第三方开源软件遵循各自许可条款，见[第三方声明](THIRD_PARTY_NOTICES.md)。

## 适用文件范围

- `public/assets/ceramics/`：文物图录原页、器物处理图、缩略图、档案索引与逐件解析记录。
- `src/data/shouzhou_ceramics.json`：展签说明、译文与运行数据。
- `docs/assets/`：首页主题封面与功能截图，具体来源见[视觉素材说明](docs/assets/README.md)。
- `docs/catalog.json`、素材清单与检索索引中引用的文物名称、描述及图像，沿用对应素材条款。

## 来源与记录规则

原始文件名、档案标识、关联文件及 SHA-256 校验值记录于[文物素材清单](docs/ASSET_INVENTORY.md)与[机器可读清单](docs/asset-rights.json)。原文件名保留《寿州窑》扫描件原始命名与编号以供溯源；书目版次与印刷页码在核实后填入，未核实项留空。

档案文字包含 OCR 提取与英文译名，器物处理图的加工链路记录在 `docs/asset-rights.json` 中。核对器物细节与著录文字时可结合图录原页查阅。提交来源补充或勘误时请附上档案标识（`archiveId`）、文件路径及可核查依据。

联系入口：[项目 Issues](https://github.com/yuxuan6426/shouzhou-kiln-interactive/issues)。
