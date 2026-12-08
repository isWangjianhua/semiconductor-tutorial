# 半导体制造概论 · Nextra

基于 Nextra Docs 模板的完整课程阅读站，内容来自 [chenwei810/Semiconductor_Manufacturing_Introduction](https://github.com/chenwei810/Semiconductor_Manufacturing_Introduction) 的五个语言版本（简体中文、繁体中文、English、日本語、한국어）。每种语言含26章（00–25）、7部导读、3附录及附录导读；现有CMP场景作为第9章的交互实验。原独立原型保留。

公开地址：[半导体制造概论](https://iswangjianhua.github.io/semiconductor-tutorial/)。GitHub Pages 静态托管，Ask AI 暂不显示。

## 运行

```sh
npm ci
npm run dev
```

默认入口 http://127.0.0.1:5188/zh-CN/，其他语言使用 `/zh-TW/`、`/en/`、`/ja/`、`/ko/` 前缀。切换语言保留对应章节；实验跨语言会重新进入实验。

生产构建与纯静态预览：

```sh
npm run build
npm run preview
```

项目 Pages 子路径预览必须在构建和预览时使用同一前缀：

```sh
NEXT_PUBLIC_BASE_PATH=/semiconductor-tutorial npm run build
NEXT_PUBLIC_BASE_PATH=/semiconductor-tutorial npm run preview
```

打开 http://127.0.0.1:5188/semiconductor-tutorial/ 。部署制品是 `out/`，不需要 Node.js 主机。根入口跳转到简体中文；五语正文、图片、浏览器搜索和 CMP 实验均包含在静态制品中。开发模式下可先构建一次生成搜索索引。

阅读界面使用 Nextra 原生字体、导航、正文、提示框和系统/深浅主题。旧 CMP 的配色只保留于实验模型内部。

## GitHub Pages

`.github/workflows/pages.yml` 在推送 `main` 时安装依赖、运行检查、根据 Pages 的 `base_path` 静态构建并发布。仓库的 Settings → Pages 使用 **GitHub Actions**。不需要 AI 密钥或自定义部署密钥。详细配置与验证见 [docs/github-pages.md](docs/github-pages.md)。

## 原书与内容导入

- `source-book/`：五语规范源文件与原许可，固定版本见`provenance.json`；不包含未被作者当前目录引用的旧编号副本。
- `npm run import:course`：依据源书首页的规范链接，为每种语言重新生成37个正文页面（26章、7部导读、附录导读和3附录）、章节元数据与`lib/course.json`。保留名词框/Know-how/正文与相对链接，移除重复页尾导航，由Nextra提供连续阅读导航。
- `content/[lang]/index.mdx`：直接填入原书介绍、目录与阅读路线；Nextra负责默认阅读结构。`components/book.jsx`提供名词/Know-how排版、来源标注和实验入口。
- `content/[lang]/course/2-process-modules/09-cmp/`：原书CMP正文、连续交互实验、实验边界与依据。
- `components/cmp/engine/`：现有Three.js机台与定性高度场，物理模型未改；离开课页时释放资源。
- `content/[lang]/about.mdx`：原书与贡献者署名、CC BY-NC-SA 4.0授权、本站改编说明。

源书已有的图与Mermaid保留；29个未实现图示注释继续保存在源文件中，不显示为虚假的已完成配图。搜索按当前语言覆盖所有阅读页面。构建索引共210页、5种语言。滚动/跳转CMP实验内部步骤保留累计表面和历史；离开实验页重新进入时开始新的实验。

## AI（当前不启用）

公开静态版不挂载 `components/assistant.jsx`，也不导出 `/api/assistant/`。原 Node 适配器保存在 `server/assistant-route.js`，供后续接到服务端或独立后端；仅填写环境变量不会在 Pages 上启用 AI。

未来后端可使用 `.env.example` 中的 `AI_BASE_URL`、`AI_MODEL`、`AI_API_KEY`，只在服务端保管密钥。现有全书段落检索与问答测试保留；其中响应使用明确的 mock，未宣称真实模型服务已验收。

## 检查

`npm test`：16项检查，覆盖规范章节完整性、原书提示框保留、各语言正文完整性、问答检索/接口状态/引用、原CMP的6项模型行为以及 Pages 原生链接前缀。`npm run build`校验全部MDX并生成210页、5种语言的Pagefind索引。真实静态子路径浏览器核查记录见 [docs/pages-browser-review.md](docs/pages-browser-review.md)。

## Nextra版本兼容

Nextra / Docs Theme固定4.6.1。该发布包在新Zod下的Layout校验问题由`postinstall`中的`scripts/patch-nextra.mjs`应用上游等价修复，没有回退Zod。升级时重新核查并移除兼容处理：[上游PR 4990](https://github.com/shuding/nextra/pull/4990)。
