<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# 模型消费边界

接入、升级或核查模型时，读 `docs/model-integration.md` 和 `model-dependencies.json`；生产来源是独立的 `../models/`。制作新模型时读 `../models/.agents/skills/semiconductor-model-production/SKILL.md`。GitHub Pages发布前读 `docs/github-pages.md`。教程使用静态导出，Ask AI 不挂载；可选 Node 问答适配器保存在 `server/`，不能放回静态站路由或把密钥交给浏览器。
