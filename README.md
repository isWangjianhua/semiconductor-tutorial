# 半导体制造概论 · Nextra

使用 Nextra Docs 原生组件的五语文字教程，正文来自固定版本的 [chenwei810/Semiconductor_Manufacturing_Introduction](https://github.com/chenwei810/Semiconductor_Manufacturing_Introduction)。每语含 26 章、7 部导读、附录导读、3 篇附录、首页和关于页，共 195 页。

2026-12-09 按已确认方案撤下 CMP 实验、模型前端、模型说明和来源页面。第 9 章保留完整文字，直接连接第 8、10 章。模型制作项目未修改，后续接入另行设计。Ask AI 仍不挂载。

## 运行

```sh
npm ci
npm run dev
```

默认入口 http://127.0.0.1:5188/zh-CN/；其他语言使用 /zh-TW/、/en/、/ja/、/ko/。原生语言切换保留章节路径。开发模式搜索使用最近一次生产构建生成的 public/_pagefind/ 索引。

生产构建与项目 Pages 子路径预览：

```sh
npm test
NEXT_PUBLIC_BASE_PATH=/semiconductor-tutorial npm run build
NEXT_PUBLIC_BASE_PATH=/semiconductor-tutorial npm run preview
```

打开 http://127.0.0.1:5188/semiconductor-tutorial/ 。无子路径时省略构建与预览中的环境变量。部署制品为 out/；Pagefind 在构建后生成 195 页五语索引，并同步给开发模式使用。

## 阅读结构

顶栏、侧栏、目录、搜索、语言、主题、提示框、表格和前后页导航使用 Nextra 原生组件。关闭可选整栏折叠与 Copy page；不挂载 Footer，不添加自制章末来源区。作者、原文来源、贡献方式和许可集中在关于页。

首页只保留介绍、读者、目录和阅读路线；分部首页使用 asIndexPage 合并为导航入口。宽屏采用「仅正文居中」：导航和目录保持贴边，原生 article 最大 66rem，默认桌面正文阅读宽度为 960px。术语总表使用局部横向滚动，其余排版和断点沿用 Nextra。

## 内容导入与来源

source-book/ 保存固定版本的规范原书与许可，版本见 provenance.json。npm run import:course 重新生成 content/ 和课程元数据；不要手改生成的 MDX。所有规范章节正文和提示框必须完整保留，重复的原书页尾导航由 Nextra 翻页替代。原书已有图与 Mermaid 保留，未实现的图示注释仍在规范源文件中。

原书许可为 CC BY-NC-SA 4.0，见 public/book-license.txt 与各语言关于页。

## 检查

npm test 验证 26 章顺序、五语结构、全部规范正文等价、原生 Callout 保留、195 页纯文字边界、链接前缀和归档问答适配器。模型实验测试随已撤下的实验模块一起移除。

生产构建校验全部 MDX 并建立搜索索引。正式页面的浏览器验收记录见 docs/reviews/2026-12-09/production-checks.json。

## 发布与模型边界

GitHub Pages 工作流在 main 推送时构建和发布，配置见 docs/github-pages.md。发布前完成本地验证，发布后核对工作流结果与线上页面。模型项目和未来接入步骤见 docs/model-integration.md。

原服务端问答适配器保存在 server/，不导出 API 或前端入口。环境变量仅供未来独立后端使用，不进入浏览器。

Nextra / Docs Theme 固定 4.6.1。postinstall 中的 scripts/patch-nextra.mjs 仅应用该版本与新 Zod 的上游等价兼容修复；升级时重新审查。
