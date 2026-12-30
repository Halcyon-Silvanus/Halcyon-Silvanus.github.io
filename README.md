# Wen Jay · 个人学术主页

[访问主页](https://halcyon-silvanus.github.io/) · [查看改版前的源码](https://github.com/Halcyon-Silvanus/Halcyon-Silvanus.github.io/tree/49a555ee1bf38573d89466f102fe0b170942c1db)

中国矿业大学数据科学与大数据技术专业本科生 Wen Jay 的个人网站。首页提供中文和英文两种语言，支持深浅色切换。浏览器在本地保存语言和主题偏好。

## 修改内容

- 在 `index.html` 中修改基本信息、邮箱、教育经历和研究方向。教育经历按时间倒序排列。请同步更新带有 `lang="zh-CN"` 和 `lang="en"` 的中英文内容。
- 在 `#outputs`（研究成果）和 `#honors`（荣誉与称号）中，用实际条目替换 `<p class="pending">` 段落，保留对应的标题和导航锚点。
- `assets/style.css` 定义排版、配色和不同屏幕宽度下的布局。`assets/site.js` 处理导航、语言和主题切换。
- `assets/landscape.js` 在 Canvas 中绘制首页的数学曲面。它是装饰性示意图，不代表实验数据。
- `about.html` 和 `about/index.html` 将旧版链接引导至首页。旧版头像保留在 `images/chat_image.jpg`。

## 预览与发布

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，然后访问 [本地预览](http://127.0.0.1:8000/)。

站点通过 GitHub Pages 从 `main` 分支根目录发布。推送后可在 [Actions](https://github.com/Halcyon-Silvanus/Halcyon-Silvanus.github.io/actions) 查看发布结果。保留 `.nojekyll` 即可直接发布静态文件，无需安装 Ruby 或 Node.js。

## 字体与历史版本

Newsreader 和 Inter 的拉丁字形由本站托管，许可见 [Newsreader](assets/fonts/newsreader-LICENSE.txt) 和 [Inter](assets/fonts/inter-LICENSE.txt)。旧版基于 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)，保留了原有的 [MIT 许可](LICENSE) 和 Git 历史。
