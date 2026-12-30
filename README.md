# Wen Jay · 个人学术主页

[访问主页](https://halcyon-silvanus.github.io/) · [查看改版前的源码](https://github.com/Halcyon-Silvanus/Halcyon-Silvanus.github.io/tree/49a555ee1bf38573d89466f102fe0b170942c1db)

Wen Jay，笔名臻林（HalcyonSilvanus），中国矿业大学数据科学与大数据技术专业本科生。首页提供中文和英文两种语言，支持深浅色切换。浏览器在本地保存语言和主题偏好。

## 修改内容

- 在 `index.html` 中修改基本信息、邮箱、教育经历和研究方向。教育经历按时间倒序排列。请同步更新带有 `lang="zh-CN"` 和 `lang="en"` 的中英文内容。
- 在 `#outputs`（研究成果）和 `#honors`（荣誉与称号）中，用实际条目替换 `<p class="pending">` 段落，保留对应的标题和导航锚点。
- `assets/style.css` 定义排版、配色和不同屏幕宽度下的布局。`assets/site.js` 处理导航、语言和主题切换。
- 页首的三张校园照片每 6 秒切换一次，可暂停、左右滑动，或用按钮和方向键选图。点击照片可查看原图。系统开启「减少动态效果」时默认暂停。加载失败的照片会自动跳过，全部失败时由 `assets/landscape.js` 绘制备用图。
- `about.html` 和 `about/index.html` 将旧版链接引导至首页。旧版头像保留在 `images/chat_image.jpg`。

## 预览与发布

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，然后访问 [本地预览](http://127.0.0.1:8000/)。

站点通过 GitHub Pages 从 `main` 分支根目录发布。推送后可在 [Actions](https://github.com/Halcyon-Silvanus/Halcyon-Silvanus.github.io/actions) 查看发布结果。保留 `.nojekyll` 即可直接发布静态文件，无需安装 Ruby 或 Node.js。

## 图片、字体与历史版本

| 南湖校区 | 原图尺寸 | 图片来源 |
| --- | --- | --- |
| [校园航拍](images/nanhu.jpg) | 6555 × 1931 | [中国矿业大学国际合作交流处](https://international.cumt.edu.cn/) · [图片](https://international.cumt.edu.cn/_upload/article/images/4b/a3/1efcae5f487f8c32031bec882bd6/96e30c01-d79d-40de-a22b-495a996b1d40.jpg) |
| [正门](images/gate.jpg) | 1324 × 690 | [贵州广播电视台《高校招生面对面》](https://www.gzstv.com/a/608e44907dff4c4d892ce73c63d44f8d) · [图片](https://media.gzstv.com/images/2025/06/22/9ebc011646264ddf912aa185effb1ed9.jpg) |
| [图书馆夜景](images/library.jpg) | 1820 × 790 | [中国矿业大学图书馆](https://lib.cumt.edu.cn/) · [图片](https://lib.cumt.edu.cn/images/banner.jpg) |

航拍图在首页使用 2048 或 3840 像素宽的 WebP 预览，点击后才加载完整 JPEG。校园照片的版权归各自权利人所有，不包含在代码的 MIT 许可内。

本站托管 [Newsreader](assets/fonts/newsreader-LICENSE.txt) 和 [Inter](assets/fonts/inter-LICENSE.txt) 字体。旧版基于 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)，保留了原有的 [MIT 许可](LICENSE) 和 Git 历史。
