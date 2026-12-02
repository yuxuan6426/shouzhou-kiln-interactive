# 贡献指南

[English](CONTRIBUTING.en.md) · [开发指南](docs/DEVELOPMENT.md)

欢迎改进展台交互、勘误文物资料与完善双语文档。可复现的问题与功能建议请提交至[项目 Issues](https://github.com/yuxuan6426/shouzhou-kiln-interactive/issues)。

1. 基于 `main` 创建分支，清晰说明变更目标与验证结果。
2. 使用 Node.js 22，执行 `npm ci` 与 `npm run check`。
3. 同步维护中英文文档；修改源指南、素材清单或文物数据后执行 `npm run docs:generate`。
4. 界面与样式变更需覆盖导航滚动、视图切换、全屏阅读、资料弹窗、键盘焦点循环及窄屏布局验证。
5. 调整依赖时执行 `npm audit`，并同步更新第三方许可声明。

原创代码与工程文档贡献采用 MIT 许可。新增或替换展品素材需提供明确来源与授权依据，并同步更新来源清单、逐件记录与 SHA-256 校验值；现有文物素材遵循[非商用使用范围](ASSET_LICENSE.md)。内容勘误请注明对应的 `archiveId` 与文献依据。
