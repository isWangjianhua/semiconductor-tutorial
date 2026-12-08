# 消费模型制作项目

教程项目与 `../models/` 独立。教程负责26章五语正文、Nextra阅读与教学编排；模型项目负责可编辑资产、运行场景、精选证据和验证。模型skill的权威位置为 `../models/.agents/skills/semiconductor-model-production/SKILL.md`，需要新模型或核查时可直接读取；本机已注册时也可用 `$semiconductor-model-production`。

## 当前状态

`components/cmp/engine/` 是此前独立原型的旧快照，仍显示金色局部工作面。最新完整晶圆母版与双尺度CMP在模型项目；`model-dependencies.json` 区分实际消费与可用候选，尚未宣称接入新版本。旧正文、五语界面和现有AI服务不在本次框架建立中改写。

## 接入步骤

1. 在模型子项目brief写章节/段落、学习难点、希望读者执行的动作和可观察结果，锁定材料与工艺状态。
2. 读取producer project.json、参考板、资产说明和验证范围。对接实际版本，不直接从旧prototype目录复制。
3. 用模型项目的validate与bundle建立可追溯交接。内部评审包可能含research-only原图，不能整个复制进public；只发布获准分发的制品。
4. 以教程组件适配模型mount/dispose/getState、参数和视角。新CMP需异步加载waferMaster，支持wafer/surface两个观察尺度。正文旧“金色工作面”描述须与新样品同步；五种语言一起核对。
5. 多个教学步骤共享同一过程状态，离开课页释放模型资源。模型预览CSS不覆盖Nextra全局排版/主题；图注、alt、来源和简化边界在正文可找到。
6. 在目标发布路径验证模型/字体/搜索URL、深链刷新、五语路由、手机交互与历史。更新消费manifest的producer版本、实际制品SHA和验证记录，候选升级才成为实际消费。

## GitHub Pages目标

正文、图片和浏览器3D可部署为静态站。现有Node问答POST/动态配置检查、Next redirects和根路径资源需要适配，不能仅打开output:export就声明可发布。详见[发布边界](github-pages.md)。本次未创建GitHub远程仓库、上传源码或启用外网发布。
