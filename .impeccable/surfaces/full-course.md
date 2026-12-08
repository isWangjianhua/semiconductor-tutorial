---
version: 1
slug: full-course
primary_target: content/index.mdx
related_targets:
  - components/book.jsx
  - app/globals.css
---

# 全课程阅读站

Mode: Read. 用户最新要求尽量采用 Nextra，不受旧代码影响；对照其附图恢复模板的视觉与交互。 用户锁定 Nextra；内容来自 chenwei810/Semiconductor_Manufacturing_Introduction 的五语规范目录。CMP 只是第 9 章中的交互实验。

## Direction contract

THESIS: 跟着一片晶圆读完完整课程。首页直接承载原书介绍和全书目录；每章都有真实正文和连续前后导航。

OWN-WORLD: 以用户提供的 Nextra 原版截图为视觉依据：原生字体、黑白中性底色、蓝色交互强调、标准三栏阅读框架与系统/深浅主题。移除旧 CMP 全局配色与排版覆盖；模型材质只存在于实验内部。

STORY: 从开始之前与基础，走过工艺模块、工艺集成、质量与良率、测试封装，再到系统与固件；全书搜索和术语附录帮助随时查阅。

FIRST VIEWPORT: 顶栏为课程名、顺序阅读、交互实验、查阅、搜索和语言切换；AI 入口固定在右下角，打开浮动问答面板。左侧为七部可折叠章节树和附录；中央首页直接填入原书正文、目录与阅读路线，沿用 Nextra Docs 默认阅读结构。正文页中央为舒适阅读栏，右侧为本章目录。手机通过菜单访问全书目录，正文单列阅读。

FORM: 按用户最新要求直接使用 Nextra Docs 模板填入五语内容，采用 code-led 扩展，不额外自定义首页或选择视觉概念。原仓库规范目录中的 26 章、7 部导读和3附录均导入；现有实验并入第9章，AI 接口由用户决定后配。

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
