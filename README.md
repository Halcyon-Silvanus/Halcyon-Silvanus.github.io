# 文嘉 Wen Jay · 个人学术主页

[访问主页](https://halcyon-silvanus.github.io/) · [查看改版前的源码](https://github.com/Halcyon-Silvanus/Halcyon-Silvanus.github.io/tree/49a555ee1bf38573d89466f102fe0b170942c1db)

文嘉（Wen Jay），笔名臻林（HalcyonSilvanus），中国矿业大学数据科学与大数据技术专业本科生。首页提供中文和英文两种语言，支持深浅色切换。浏览器在本地保存语言和主题偏好。

## 修改内容

- 在 `index.html` 中修改基本信息、邮箱、教育经历和研究方向。教育经历按时间倒序排列。请同步更新带有 `lang="zh-CN"` 和 `lang="en"` 的中英文内容。
- 在 `#outputs`（研究成果）和 `#honors`（荣誉与称号）中，用实际条目替换 `<p class="pending">` 段落，保留对应的标题和导航锚点。
- `assets/style.css` 定义排版、配色和不同屏幕宽度下的布局。`assets/site.js` 处理导航、语言和主题切换。
- 页首照片保存在 `images/cumt.jpg`。照片无法加载时，`assets/landscape.js` 会绘制蓝色数学曲面作为备用图。
- `about.html` 和 `about/index.html` 将旧版链接引导至首页。旧版头像保留在 `images/chat_image.jpg`。

## 预览与发布

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，然后访问 [本地预览](http://127.0.0.1:8000/)。

站点通过 GitHub Pages 从 `main` 分支根目录发布。推送后可在 [Actions](https://github.com/Halcyon-Silvanus/Halcyon-Silvanus.github.io/actions) 查看发布结果。保留 `.nojekyll` 即可直接发布静态文件，无需安装 Ruby 或 Node.js。

## 图片、字体与历史版本

校园照片由 H2v5o68z 于 2024 年 4 月 6 日拍摄，来自 [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:China_University_of_Mining_and_Technology.jpg)，以 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) 发布。本站使用 1280 像素宽的版本，由浏览器按屏幕比例显示。

本站托管 [Newsreader](assets/fonts/newsreader-LICENSE.txt)、[Inter](assets/fonts/inter-LICENSE.txt) 和 [Noto Serif SC](assets/fonts/noto-serif-sc-LICENSE.txt) 字体。Noto Serif SC 仅包含“文嘉”两个字。旧版基于 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)，保留了原有的 [MIT 许可](LICENSE) 和 Git 历史。
