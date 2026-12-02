# 使用指南

[English](USAGE.en.md) · [项目首页](../README.md) · [开发指南](DEVELOPMENT.md)

## 浏览展台

打开[国内可访问主站](https://shouzhou-kiln-interactive.yuxuan.wiki/)（或基于 [GitHub Pages 的在线站点](https://yuxuan6426.github.io/shouzhou-kiln-interactive/)）。宽屏将器物主舞台与展签说明并排呈现，底部为文物缩略图导航；窄屏按纵向顺序展示主舞台、器物名称、视图切换、可横滑的缩略图轨道与展签详情。两种布局均支持左右方向键切换展品，也可通过导航轨道两侧的按钮翻阅目录。

“器物视图”展示独立器物图像，“图录原页”展示扫描书影。全馆 78 件文物中，76 件提供双视图切换，其余 2 件直接展示图录原页。点击图录原页可进入全屏阅读器上下滚动阅览。

点击“查看文物资料”打开档案摘要面板，集中查阅器物尺寸、出土与流传、馆藏信息、工艺特征与史学价值。按 `Esc` 或点击关闭按钮退出资料面板或全屏阅读器；弹层打开期间支持 `Tab` 与 `Shift+Tab` 焦点循环，关闭后焦点自动回到原入口按钮。

## 本地启动

准备 Node.js 22 与 npm：

```sh
git clone https://github.com/yuxuan6426/shouzhou-kiln-interactive.git
cd shouzhou-kiln-interactive
npm ci
npm run dev -- --host 127.0.0.1
```

默认开发地址为 `http://127.0.0.1:3000/`（以终端实际输出为准）。首次安装依赖需访问 npm 仓库；日常开发与构建仅依赖 Node.js，Python 仅用于可选的 WebP 缩略图批量重建。

## 构建与静态托管

```sh
npm run check
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

访问 `http://127.0.0.1:4173/` 预览静态构建产物。`dist/` 目录可通过任意 HTTP 静态服务器部署于公网域名、子路径或内网环境；图像资源与样式均在本地打包，无需外部 CDN。

浏览器要求：Chrome 111+、Safari 16.4+、Firefox 128+。当视口宽度不小于 1024 CSS 像素且宽高比大于 1:1 时启用宽屏展台布局，其余尺寸启用窄屏纵向布局；嵌入 `iframe` 时依据 `iframe` 自身视口响应切换，并保留当前选中展品、视图状态与已打开的弹层。

## 常见问题

| 情况 | 处理方法 |
| --- | --- |
| 端口被占用 | 停止占用进程，或向 `dev` / `preview` 传入其他 `--port` |
| 预览内容未更新 | 重新执行 `npm run build` 后刷新浏览器 |
| 单张图片加载异常 | 检查图片路径、部署子路径与网络连接，恢复后点击“重试加载” |
| 直接双击打开 HTML 无法运行 | 使用本地或远程 HTTP 静态服务器访问 `dist/` |
| 数据或权利清单校验报错 | 按终端提示核对来源清单、实际文件与 SHA-256，见[二次开发教程](DEVELOPMENT.md) |

文物素材用于交流学习与非商用分发，详见[素材使用说明](../ASSET_LICENSE.md)。
