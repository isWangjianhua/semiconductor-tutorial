# GitHub Pages 静态版浏览器验收

验收日期：2026-12-08。范围是本次静态导出、`/semiconductor-tutorial/` 子路径适配及隐藏 Ask AI；保留现有 Nextra 阅读界面。使用真实 Chromium 浏览器操作本地纯静态构建，桌面与 390×844 手机视口均已检查。公网部署验证另行执行。

**最终 disposition：ship。** 本次范围无需额外 fix、recapture 或 rebuild。

## persistence

- 根入口自动进入 `/semiconductor-tutorial/zh-CN/`。
- 从“顺序阅读”进入中文第 0 章，再使用语言选择器切换英文，保留 `course/0-before-you-start/00-overview/` 同章路径。
- 在英文搜索框实际输入 `CMP`，点击结果“How CMP works”，到达 `/semiconductor-tutorial/en/course/2-process-modules/09-cmp/#how-cmp-works`，正文与目标锚点正确。
- 从正文原生实验卡片进入英文 CMP 实验；底部原生模型链接、实验来源页、原生页脚关于页面均真实点击可达，仓库前缀与语言正确。来源外链保留原目标；许可文件链接为 `/semiconductor-tutorial/book-license.txt`。
- 直接加载中文章节深链成功。五语共 210 个教程页面、全部 214 个导出 HTML 的属性扫描未发现漏前缀的站内 `href/src`，未发现 Ask AI 触发器或面板标记。
- 本轮访问和交互的浏览器资源记录中未发现 `/api/` 请求，抽查页面均无 Ask AI 入口。

## fidelity

- 查看本次真实完整页面截图 `desktop.png` 与 `mobile.png`。Nextra 的章节导航、标题层次、段落、提示框、表格与来源署名仍可读，没有发现静态发布适配引入的阅读入口缺失。现有设计检测结果为空。
- 手机 390 像素下，中文首章与 CMP 实验的文档宽度均为 390，无整页横向溢出。手机菜单保留顺序阅读、交互实验、搜索与全书章节；从菜单真实点击实验成功。
- 桌面与手机 CMP 均成功建立 Three.js 画布。“开始/Start”后显示接触中、表面持续变化；暂停后恢复暂停状态，历史时间分别记录到约 0.2 秒与 0.3 秒，曲线与控制区可见。

## ceiling

本结论限于本地静态构建、关键路径抽查及本次完整页面截图，不代替公网 Pages 部署后的路径验证，不表示逐页人工校对了五语正文、外部来源内容或真实移动设备 GPU 性能。本次未以旧截图重设计页面，也未扩大到模型画质评审。

窄桌面实验的 sticky 场景会遮住自动居中滚动后的底部链接；手动调整滚动位置后原生模型链接可点击。本轮未将此现有滚动行为判为静态发布路径问题。

## material_fixes

本轮验收未发现需要阻止发布的静态适配或隐藏 AI 问题，没有修改应用代码。当前构建可进入公网发布验证。

## keep

保留 Nextra 的阅读布局、目录、搜索、语言选择和主题行为；保留正文到实验、模型边界与来源的现有关系。无需新增组件、概念或视觉方案。

本地截图证据位于 `artifacts/pages-review/`：

- `desktop.png`、`mobile.png`：本次完整真实页面。
- `search-results.png`：实际输入 CMP 后的搜索结果。
- `cmp-desktop-paused.png`：英文实验启动后暂停。
- `reading-mobile-390.png`、`menu-mobile-390.png`：手机正文与菜单。
- `cmp-mobile-390.png`：手机实验启动后暂停。

截图是本地验收产物，不属于发布站点内容。
