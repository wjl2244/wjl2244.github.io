# Junli Wang · Academic Homepage

仿照 Zebin Xing 的学术主页制作的纯静态网站。无构建步骤，无 npm 依赖；头像、字体、论文缩略图均保存在本地，可直接部署到 GitHub Pages。

## 本地查看

直接打开 `index.html`，或在本目录运行：

```bash
python -m http.server 8765 --bind 127.0.0.1
```

然后访问 `http://127.0.0.1:8765`。BibTeX 支持查看、复制及下载；在部分浏览器的本地文件模式下，复制操作会选中文本，按 Ctrl+C / ⌘C 即可。

## GitHub Pages 部署

1. 在账号 `wjl2244` 下新建仓库 `wjl2244.github.io`；如果已存在，请先保留原网站文件。
2. 将本文件夹内的文件上传至仓库根目录。根目录应直接包含 `index.html`，不要再套一层 `academic-homepage`。
3. 在仓库 **Settings → Pages** 中选择 **Deploy from a branch**，分支选择 `main`，目录选择 `/ (root)`，保存。
4. 部署完成后的预期地址为 `https://wjl2244.github.io/`。

仓库地址：https://github.com/wjl2244/wjl2244.github.io

网站地址：https://wjl2244.github.io/

## 修改内容

- `index.html`：简介、联系方式、教育、新闻及论文。
- `styles.css`：布局、字体、颜色和手机适配。
- `site.js`：BibTeX 弹窗与复制。
- `assets/profile.jpg`：本人提供照片的头像裁切；`assets/profile-full.jpg` 保存完整照片，点击头像可查看。
- `assets/*.webp`：论文配图。
- `bibtex/*.bib` 和 `citations.bib`：引用文件。修改引用时请同时修改 `index.html` 底部相应的 `<template id="bib-…">`。

页面只使用英文姓名。当前单位 TARSBOT、算法工程师职位、邮箱和两段教育经历来自本人提供的信息。研究生导师为赵冬斌和张启超，工业界合作者包括小米的陈龙和它石的丁文超，关系信息由本人提供。毕业年份、学位类别、荣誉和个人简历未补写。

## 公开资料与素材来源

资料整理日期：2026-12-13。

- 布局参考：[Zebin Xing](https://zebinx.github.io/) 和 [Jon Barron](https://jonbarron.info/)；本站自行实现布局，没有复制参考页人物介绍。
- 学术资料：[Google Scholar](https://scholar.google.com/citations?user=atyhKdMAAAAJ)。6 篇精选与 6 篇其他论文；OneVL 的会议版与预印本合并展示。TrajMoE 的 Scholar 条目未列出 Junli Wang，因此未收录。
- 项目信息：[GitHub wjl2244](https://github.com/wjl2244)。头像使用本人提供的照片。
- SNG-VLA：[论文](https://arxiv.org/abs/2604.12208) / [项目主页](https://fudan-magic-lab.github.io/SNG-VLA-web) / [代码](https://github.com/Zhihua-Hua/SNG-VLA)。ICRA 2026，列入精选论文，位于 SimScale 之后、ReasonPlan 之前；配图为论文图 1，作者顺序采用 PDF 正文。
- MeanFuser：[论文](https://arxiv.org/abs/2602.20060) / [代码](https://github.com/wjl2244/MeanFuser)。配图为论文图 1(a)，作者顺序采用 PDF 正文。
- BeyondDrive：[论文](https://arxiv.org/abs/2605.19771) / [代码](https://github.com/wjl2244/BeyondDrive)。配图为论文图 1，作者顺序采用 PDF 正文。
- Hammer：[IEEE RA-L](https://ieeexplore.ieee.org/abstract/document/11593117/)。缩略区域为按论文主题绘制的文字示意，不是原论文配图。
- SimScale：[CVPR 论文](https://openaccess.thecvf.com/content/CVPR2026/html/Tian_SimScale_Learning_to_Drive_via_Real-World_Simulation_at_Scale_CVPR_2026_paper.html) / [代码](https://github.com/OpenDriveLab/SimScale)。配图为论文图 1，作者顺序采用 CVPR 正式论文。
- ReasonPlan：[论文](https://arxiv.org/abs/2505.20024) / [代码](https://github.com/Liuxueyi/ReasonPlan)。配图为论文图 2；作者顺序及 CoRL 2025 会议信息采用 PDF 正文。
- Dual-AEB：[ICRA 论文](https://ieeexplore.ieee.org/abstract/document/11128453/)，展示在 More publications 中。
- 字体使用本地 Lato，许可证见 `assets/fonts/OFL.txt`。

论文图片只用于展示上述研究成果；原作品权利归对应作者及权利人。
