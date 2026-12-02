# 寿州窑文物数字展台

[English](README.en.md) · **[在线展台（国内可访问） ↗](https://shouzhou-kiln-interactive.yuxuan.wiki/)** · [GitHub Pages ↗](https://yuxuan6426.github.io/shouzhou-kiln-interactive/) · [本地运行](#本地运行) · [二次开发](docs/DEVELOPMENT.md)

![青瓷器物、窑火与窑洞构成的寿州窑主题插画](docs/assets/shouzhou-kiln-cover.png)

*寿州窑主题插画 · [来源与使用说明](docs/assets/README.md)*

寿州窑文物数字展台收录 **78 件文物**，支持器物图像浏览、图录原页对照，以及尺寸、出土与馆藏资料查阅。

展台基于 React 构建，数据与图像保存在本地文件中，可直接部署为静态站点。替换 JSON 数据与图像资源即可用于其他专题展陈。

**78 件文物 · 76 张器物处理图 · 图录原页对照 · 全屏阅览 · 静态部署**

## 浏览文物

展台已部署[国内可访问主站](https://shouzhou-kiln-interactive.yuxuan.wiki/)与基于 [GitHub Pages 的在线版本](https://yuxuan6426.github.io/shouzhou-kiln-interactive/)。打开任一入口并在底部文物导航选择展品，主展台即呈现器物图像、中英文名称、展签说明与特征标签，支持使用左右方向键连续切换。

![展台实景：青釉四系龙柄盘口壶、展签说明与底部文物导航](docs/assets/gallery.png)

*展台截图：青釉四系龙柄盘口壶（szk-003）。*

| 视图切换与原页对照 | 文物资料摘要 |
| --- | --- |
| ![图录原页视图展示同一件文物的扫描书影与展签说明](docs/assets/archive-view.png) | ![文物档案摘要弹窗展示尺寸、出土、馆藏与工艺特征](docs/assets/artifact-details.png) |
| 在“器物视图”与“图录原页”之间切换，对照器物细节与文献书影；无单独抠图的条目直接展示图录原页。 | 点击“查看文物资料”，集中查阅器物尺寸、出土与流传、馆藏单位、工艺特征及史学价值。 |

<details>
<summary><strong>展开查看：全屏阅览图录原页</strong></summary>

点击图录原页进入全屏阅读器，查看高清书影与原文著录；按 `Esc` 或点击右上角按钮返回展台。

![全屏阅读器展示图录原页的文字与器物细节](docs/assets/archive-fullscreen.png)

</details>

## 本地运行

准备 **Node.js 22** 与 npm，在终端执行：

```sh
git clone https://github.com/yuxuan6426/shouzhou-kiln-interactive.git
cd shouzhou-kiln-interactive
npm ci
npm run dev -- --host 127.0.0.1
```

浏览器访问终端输出的地址（默认 [http://127.0.0.1:3000/](http://127.0.0.1:3000/)）。

执行数据与文档检查、构建静态产物并在本地预览：

```sh
npm run check
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

打开 [http://127.0.0.1:4173/](http://127.0.0.1:4173/) 查看生产预览。`dist/` 目录可通过任意 HTTP 静态服务器托管。

**技术栈：** React 18 · Vite 6 · Tailwind CSS 4。浏览器要求：Chrome 111+、Safari 16.4+、Firefox 128+。

## 使用与开发文档

| 内容 | 文档 |
| --- | --- |
| 浏览展台 | [主站（国内可访问）](https://shouzhou-kiln-interactive.yuxuan.wiki/) · [GitHub Pages](https://yuxuan6426.github.io/shouzhou-kiln-interactive/) · [使用指南](docs/USAGE.md) |
| 替换或添加展品 | [二次开发教程](docs/DEVELOPMENT.md)：运行数据、图片与档案的对应关系 |
| 调整配色与布局 | [外观开发入口](docs/DEVELOPMENT.md#2-修改展台名称与外观)：主题配置、全局样式与组件 |
| Agent 开发 | [Agent 指南](docs/AGENT_GUIDE.md) · [检索与引用](docs/DISCOVERY.md) · [llms.txt](llms.txt) |
| 查阅素材来源 | [逐件素材清单](docs/ASSET_INVENTORY.md)与[机器可读清单](docs/asset-rights.json) |
| 贡献改进或反馈问题 | [贡献指南](CONTRIBUTING.md) · [项目 Issues](https://github.com/yuxuan6426/shouzhou-kiln-interactive/issues) |

## 许可与致谢

**代码与原创工程文档采用 [MIT](LICENSE)**，作者为 **缪雨轩**。复用展台代码开发其他展览时请保留版权与许可声明。

**文物素材允许非商用分发，仅供交流学习。** 素材授权来源为淮南师范学院美术与设计学院，适用范围见[素材使用说明](ASSET_LICENSE.md)。

感谢淮南师范学院美术与设计学院提供素材使用授权。第三方开源软件许可见[依赖与许可清单](THIRD_PARTY_NOTICES.md)，文档配图说明见[视觉素材说明](docs/assets/README.md)。
