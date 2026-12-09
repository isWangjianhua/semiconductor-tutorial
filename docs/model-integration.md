# 消费模型制作项目

教程项目与 `../models/` 独立。教程负责26章五语正文、Nextra阅读与教学编排；模型项目负责可编辑资产、运行场景、精选证据和验证。模型skill的权威位置为 `../models/.agents/skills/semiconductor-model-production/SKILL.md`，需要新模型或核查时可直接读取；本机已注册时也可用 `$semiconductor-model-production`。

## 当前状态

2026-12-09 按已确认的设计方案撤下全部 CMP 实验、模型说明、实验来源和模型前端代码。教程只发布五语文字课程；`model-dependencies.json` 的 `consumers` 为空。模型项目及其资产未修改。旧教程实验可从 Git 历史查看，不再随站点构建或搜索索引发布。

后续模型接入需要单独确认内容与设计，再按下列步骤对接模型项目的版本化制品；不恢复旧实验作为默认入口。Ask AI 仍不挂载，原服务端适配器保留。

## 接入步骤

1. 在模型子项目brief写章节/段落、学习难点、希望读者执行的动作和可观察结果，锁定材料与工艺状态。
2. 读取producer project.json、参考板、资产说明和验证范围。对接实际版本，不直接从旧prototype目录复制。
3. 用模型项目的validate与bundle建立可追溯交接。内部评审包可能含research-only原图，不能整个复制进public；只发布获准分发的制品。
4. 以教程组件适配模型mount/dispose/getState、参数和视角。正文、样品状态与五种语言界面须一起核对。
5. 多个教学步骤共享同一过程状态，离开课页释放模型资源。模型预览CSS不覆盖Nextra全局排版/主题；图注、alt、来源和简化边界在正文可找到。
6. 在目标发布路径验证模型/字体/搜索URL、深链刷新、五语路由、手机交互与历史。更新消费manifest的producer版本、实际制品SHA和验证记录，候选升级才成为实际消费。

## GitHub Pages接入

教程已使用静态导出部署至 `https://iswangjianhua.github.io/semiconductor-tutorial/`。新模型仍需适配 `/semiconductor-tutorial/` 子路径，在纯静态制品和公网验证GLB、字体、异步加载与深链；根路径预览成功不能替代该检查。AI如恢复须使用服务端，不把密钥放进静态构建。详见[发布配置与验证](github-pages.md)。
