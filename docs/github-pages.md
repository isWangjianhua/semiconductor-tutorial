# GitHub Pages 发布

适配日期：2026-12-08。公开地址为 [半导体制造概论](https://iswangjianhua.github.io/semiconductor-tutorial/)，仓库为 [isWangjianhua/semiconductor-tutorial](https://github.com/isWangjianhua/semiconductor-tutorial)。

## 静态托管方式

- Next.js 使用 `output: 'export'`、目录形式的路由和不经过服务器的图片。
- 根入口是静态 HTML 跳转；五种语言分别有完整静态页面，可直接访问章节深链。
- `NEXT_PUBLIC_BASE_PATH` 决定仓库子路径。Next Link 负责自身前缀；原生链接和语言切换统一使用 `lib/site-path.mjs`，避免遗漏或重复。
- 构建后 Pagefind 在最终 `out/` 上建立210页、5语索引；浏览器加载索引，在当前语言中搜索并跳转章节锚点。
- `out/.nojekyll` 与全部运行资源一起发布。当前导出约81 MB，不发布模型生产项目的研究原件或源工程。

Ask AI 已从前端布局移除。`server/assistant-route.js` 保存原 Node 适配器，未放在 `app/`，不会导出 API。Pages 不运行 Node 后端；以后需要独立后端才能重新接入。密钥不进入浏览器、公开仓库或部署制品。

## 自动发布

仓库 Settings → Pages 的 Source 设为 **GitHub Actions**。`.github/workflows/pages.yml` 在 `main` 推送或手动触发时执行：

1. Node 22 与 `npm ci` 安装锁定依赖。
2. `configure-pages` 读取实际 Pages 子路径。
3. `npm test` 核查课程、CMP 教学过程、问答遗留逻辑和路径工具。
4. 带 `NEXT_PUBLIC_BASE_PATH` 运行 `npm run build`，生成静态页面与搜索索引。
5. 官方 Pages Actions 上传并发布 `out/`。

官方 Actions 均固定到提交 SHA；工作流只需要 `contents: read`、`pages: write`、`id-token: write`。无额外服务端或部署密钥。

## 本地复现

```sh
npm ci
npm test
NEXT_PUBLIC_BASE_PATH=/semiconductor-tutorial npm run build
NEXT_PUBLIC_BASE_PATH=/semiconductor-tutorial npm run preview
```

打开 http://127.0.0.1:5188/semiconductor-tutorial/ 。预览器直接提供 `out/` 文件，不用单页应用兜底路由，能暴露真实的静态深链问题。

## 验证记录

生产构建生成213条静态/SSG路由；最终214个HTML文件（含404页），Pagefind索引210个可搜索页面。原生链接、样式、脚本和图片的本地路径已检查前缀和文件存在性；16项自动检查通过。浏览器通过首页跳转、章节深链、语言切换保留章节、实际搜索结果点击、CMP启动/暂停及390px手机菜单/正文/实验，详见 [独立核查](pages-browser-review.md)。

教程内CMP仍是登记过的旧快照，最新晶圆母版尚未集成，见 `model-dependencies.json`；发布适配不代表重新认证其科学内容或达到未来模型画质目标。

官方依据：[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)、[Next.js静态导出](https://nextjs.org/docs/app/guides/static-exports)、[Nextra静态导出](https://nextra.site/docs/guide/static-exports)、[Pages容量限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)。
