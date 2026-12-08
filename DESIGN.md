---
name: "半导体制造概论 · Nextra Docs"
description: "由原生 Nextra Docs 承载的五语连续教材，附 CMP 实验并保留 AI 问答视觉规范。"
colors:
  native-primary-light: "hsl(212 100% 45%)"
  native-primary-dark: "hsl(204 100% 55%)"
  native-background-light: "rgb(250,250,250)"
  native-background-dark: "rgb(17,17,17)"
  native-body-light: "oklch(37.2% 0.044 257.287)"
  native-body-dark: "oklch(92.9% 0.013 255.508)"
  native-heading-light: "oklch(20.8% 0.042 265.755)"
  native-heading-dark: "oklch(96.8% 0.007 247.896)"
  native-border-light: "oklch(92.8% 0.006 264.531)"
  native-border-dark: "oklch(26.9% 0 0)"
  native-info-background: "oklch(93.2% 0.032 255.585)"
  native-info-ink: "oklch(48.8% 0.243 264.376)"
  native-tip-background: "oklch(96.2% 0.044 156.743)"
  native-tip-ink: "oklch(52.7% 0.154 150.069)"
  course-surface-light: "#fff"
  course-surface-dark: "#111"
  course-panel-light: "#fafafa"
  course-panel-dark: "#171717"
  course-ink-light: "#171717"
  course-ink-dark: "#ededed"
  course-muted-light: "#525252"
  course-muted-dark: "#a3a3a3"
  course-border-light: "#e5e7eb"
  course-border-dark: "#303030"
  course-hover-light: "#f3f4f6"
  course-hover-dark: "#262626"
  course-accent-light: "#0066d6"
  course-accent-dark: "#38bdf8"
  course-error-light: "#b91c1c"
  course-error-dark: "#f87171"
  course-selected-light: "#e0f2fe"
  course-selected-dark: "#112d3d"
  course-gold-light: "#a77b33"
  course-gold-dark: "#dfb168"
  launcher-background: "#262626"
  launcher-border-hover: "#404040"
  launcher-ink: "#fff"
  cmp-stage: "#25282b"
typography:
  page-title:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: "calc(2.5 / 2.25)"
    letterSpacing: "-0.025em"
  section-title:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: "calc(2.25 / 1.875)"
    letterSpacing: "-0.025em"
  subsection-title:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: "calc(2 / 1.5)"
    letterSpacing: "-0.025em"
  body:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.75"
  navigation:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "calc(1.25 / 0.875)"
  mono:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
  assistant-body:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "1.8"
  assistant-input:
    fontFamily: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "1.7"
rounded:
  native-small: "0.25rem"
  native-medium: "0.375rem"
  native-large: "0.5rem"
  native-panel: "0.75rem"
  course-input: "7px"
  cmp-control: "5px"
  launcher: "999px"
spacing:
  unit: "0.25rem"
  control-small: "0.5rem"
  control-medium: "0.75rem"
  article-mobile: "1rem"
  assistant-section: "20px"
  shell-inset: "1.5rem"
  section-gap: "2rem"
  heading-gap: "2.5rem"
  article-desktop: "3rem"
components:
  native-chapter-link:
    typography: "{typography.navigation}"
    rounded: "{rounded.native-small}"
    padding: "0.375rem 0.5rem"
  native-search:
    typography: "{typography.navigation}"
    rounded: "{rounded.native-large}"
    padding: "0.5rem 0.75rem"
    width: "16rem"
  book-notes:
    backgroundColor: "{colors.native-info-background}"
    textColor: "{colors.native-info-ink}"
    rounded: "{rounded.native-large}"
    padding: "0.5em 1em 0.5em 0"
  experiment-entry:
    backgroundColor: "{colors.course-panel-light}"
    textColor: "{colors.course-ink-light}"
    rounded: "{rounded.native-large}"
    padding: "20px 24px"
  ai-launcher:
    backgroundColor: "{colors.launcher-background}"
    textColor: "{colors.launcher-ink}"
    rounded: "{rounded.launcher}"
    padding: "12px 18px"
  ai-question:
    backgroundColor: "{colors.course-surface-light}"
    textColor: "{colors.course-ink-light}"
    typography: "{typography.assistant-input}"
    rounded: "{rounded.course-input}"
    padding: "10px 12px"
  ai-submit:
    backgroundColor: "{colors.course-accent-light}"
    textColor: "{colors.launcher-ink}"
    rounded: "{rounded.native-medium}"
    padding: "8px 12px"
  ai-close:
    textColor: "{colors.course-muted-light}"
    rounded: "{rounded.native-medium}"
    size: "32px"
  ai-panel:
    backgroundColor: "{colors.course-surface-light}"
    textColor: "{colors.course-ink-light}"
    rounded: "{rounded.native-panel}"
    width: "380px"
    height: "min(650px,calc(100dvh - 120px))"
  cmp-step:
    backgroundColor: "{colors.course-selected-light}"
    textColor: "{colors.course-accent-light}"
    rounded: "{rounded.cmp-control}"
    padding: "6px 4px"
---

# Design System: 半导体制造概论 · Nextra Docs

## Overview

**Creative North Star: "Nextra Docs"**

这是一套沿用 Nextra Docs 原生模板的教材阅读系统。系统字体、中性背景、蓝色阅读状态、细分隔线与三栏结构直接来自安装的 Nextra / Docs Theme（4.6.1）；本文件记录已完成的实现，不建立另一套视觉概念。五种语言共用同一排版和导航规则。

第 9 章 CMP 实验是已挂载的局部工具。AI 问答的样式与组件继续保留，但公共 GitHub Pages 静态版不挂载 Ask AI 入口或面板；`app/[lang]/layout.jsx` 已移除挂载，`server/assistant-route.js` 仅归档，不发布问答接口。`--course-*` 仍限定于这些局部扩展及其入口、来源标注，不是正文主题变量。原三维机台的白色涂层、金色工作面与石墨舞台只属于实验场景。本站不新增装饰性栅格图片。

**Key Characteristics:**
- 原生 Nextra 字体、正文、导航与系统/浅色/深色主题。
- 章节树、阅读栏与本章目录形成可折叠的文档框架。
- 中性界面以蓝色标示链接、当前位置和键盘焦点。
- 章节内 CMP 实验保留原有视觉；AI 工具规范保留，公共静态版不挂载。

依据：`app/[lang]/layout.jsx`、`app/globals.css`、`components/book.jsx`、`components/assistant.jsx`、`components/cmp/lesson.css`、`components/cmp/engine/cmp-experience.js`，以及安装包的 `nextra/dist/client/components/head.js`、`nextra-theme-docs/dist/style.css`、原生 MDX/导航/搜索/提示框组件。方向与范围见 `PRODUCT.md`、`README.md`、`.impeccable/surfaces/full-course.md`；视觉证据位于 `.impeccable/review/nextra-native/`。本目录上层的旧 CMP `DESIGN.md` 不适用于这个阅读站。

## Colors

原生中性色托住长篇阅读，蓝色负责交互；教材提示与实验图线保留各自的语义颜色。

### Primary

- **原生阅读蓝**：`native-primary-light` / `native-primary-dark` 是 Nextra 默认 primary-600；链接与当前目录项随原生主题变化。色阶由 Nextra 的 hue、saturation、lightness 及其偏移生成，保留安装包的 HSL 表达。
- **工具焦点蓝**：`course-accent-light` / `course-accent-dark` 映射 `--course-accent`，用于问答按钮、局部焦点、引用和实验探针，不替换 Nextra 的 primary 色阶。

### Secondary

- **教材语义提示**：术语使用原生 info 蓝色提示框；Know-how 使用原生 default 绿色提示框。前置 token 记录其浅色值；深色背景、文字和边框继续使用 Nextra 组件的语义色阶及透明度。绿色提示是模板原生语义，不能据此恢复旧站的全局绿色主题。
- **实验高度金**：`course-gold-light` / `course-gold-dark` 仅标示当前高度曲线。`course-selected-*` 表示当前实验步骤；`course-error-*` 表示问答失败。

### Neutral

- **原生阅读底与文字**：`native-background-*` 来自默认 `Head`，`native-body-*` 与 `native-heading-*` 来自原生 article/heading。正文没有自定义的 body 配色覆盖。
- **原生分隔线**：`native-border-*` 用于标题、导航和文档分区，遵循原生高对比度分支。
- **局部工具表面**：`course-surface-*`、`course-panel-*`、`course-ink-*`、`course-muted-*`、`course-border-*` 与 `course-hover-*` 分别映射同名 `--course-` 变量的浅/深主题值。浅色工具表面为白色，原生页面底色仍由 `Head` 控制。
- **保留的问答入口**：`launcher-*` 在两个主题下保持深色胶囊；展开或悬停使用同一较亮中性色。公共静态版不挂载该入口。
- **实验舞台**：`cmp-stage` 属于 Canvas 容器和加载层，不能应用于课程阅读背景。

**The Native Ownership Rule.** 让 Nextra 控制文档主题、文字和布局；新增 `--course-*` 用途必须留在局部工具边界内。

## Typography

**Display Font / Body Font:** Nextra 的系统无衬线字体栈；没有独立展示字体，也没有自定义字体下载。

**Label/Mono Font:** 代码与搜索快捷键沿用原生等宽字体栈。界面图标使用 SVG；原书内容本身的符号继续保留。

**Character:** 以教材的真实标题与长段落构成层级。不同语言随系统字体回退，不引入 Manrope、衬线展示字或 CMP 的旧排版。

### Hierarchy

- **Page title**：原生 h1 使用 `page-title`；同一尺度用于桌面和手机，依靠换行适应长标题。
- **Section / subsection**：原生 h2 / h3 使用 `section-title` / `subsection-title`；h2 自带细底线。h4–h6 继续使用安装包的原生递减层级。
- **Body**：`body` 对应正文段落，行距由原生 leading-7 产生。段落间距（1.25em）、列表缩进（1.5em）和列表项间距（0.5em）来自原生 MDX 组件，没有额外的字符数宽度限制。
- **Navigation**：`navigation` 用于章树；当前位置加粗，右侧目录按标题深度缩进。来源标注与辅助信息使用较小字级。
- **Assistant（保留组件）**：问答消息使用 `assistant-body`，输入框使用 `assistant-input`；欢迎标题（22px，手机 21px）只在工具内部使用，公共静态版不挂载。
- **CMP**：实验叙述使用局部正文（14px / 1.9）；步骤标题使用局部字号（20px，手机 21px）。这些不改变普通章节标题。

**The Inherited Type Rule.** 正文优先使用原生 MDX 组件；局部工具的字号规则不提升为全站标题或段落规则。

## Layout

原生文档壳层最大宽度（90rem），顶栏高度（64px）。桌面左章树与右本章目录各占固定宽度（16rem）；中央 article 占剩余空间，保留最小宽度为零与自然断行。中央内边距在桌面为左右（3rem），手机为左右（1rem）；顶部（1rem），底部（2rem）。没有另设营销首页网格。

宽度小于原生 xl（80rem）时右侧目录隐藏；小于 md（48rem）时左章树与桌面导航进入手机菜单，正文单列。搜索在桌面顶栏，在手机菜单内；手机长标题旁隐藏 Copy page 控件。原生间距基准（0.25rem）用于标题、列表、导航与分隔。

以下 AI 布局记录保留组件的规范，公共静态版不挂载。入口固定在右下角：桌面边距（24px）、最小高度（48px）；手机侧边距（16px）、底部取安全区与 16px 的较大值、最小高度（46px）。桌面面板宽度（380px）、右侧（24px）、底部（84px），最大宽度保留视口余量。手机面板边界为上/左右（12px）、底部（78px），最大高度减去（90px），采用模态对话框；桌面为非模态面板。入口和面板层级（45）高于原生顶栏（30）。

只有含 CMP 实验的页面放宽 main，并调整 article 内边距。实验内部桌面为模型列与叙述列（260–300px），间距（30px）；宽度不超过（1199px）时改为垂直布局，模型保持粘性。手机实验舞台高度（240px），参数网格两列，步骤栏只保留数字；工具的手机规则与原生 md 均衔接于（767px / 768px）。

## Elevation & Depth

阅读页面主要通过中性表面、细边框和留白分层。原生顶栏使用半透明背景与模糊；原生搜索结果使用浮层阴影和模糊。保留的问答入口与面板各有柔和阴影，公共静态版不挂载；实验容器使用边框，三维场景内部保留真实光照与投影。

### Shadow Vocabulary

- **问答入口（保留样式）**（`0 6px 20px #00000018`）：与阅读内容分离；公共静态版不挂载。
- **问答面板（保留样式）**（`0 12px 36px #00000024`）：表示浮动工具层；公共静态版不挂载。
- **原生搜索结果**（`0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`）：沿用 Nextra shadow-xl。

原生键盘焦点使用两层蓝色环（2px ring，加 1px offset）；自定义工具使用蓝色轮廓（2px，外移 3px）。保留组件的面板入场仅为短距离上移（10px）与淡入（180ms，ease-out）；降低动态效果时取消该动画。原生状态过渡保持安装包默认（150ms），搜索浮层沿用原生（200ms，ease-out）。侧栏仅过渡宽度，保留折叠动画；高度随视口立即更新，避免缩放窗口时页脚短暂停留在旧高度。

## Shapes

阅读框架保持平直。原生章树链接为小圆角，搜索框与提示框为中等圆角，搜索结果和问答面板为更大的圆角；前置 `rounded` 记录实际值。问答入口是全圆角胶囊，实验入口与实验容器使用相同的温和圆角。局部工具边框通常为细线（1px），图标以描边 SVG 为主，不用纹理、硬偏移阴影或栅格装饰模拟材质。

## Components

### Navigation and search

顶栏、七部章树、右侧目录、面包屑和前后阅读导航均使用原生组件。章树默认项采用低对比中性文字，悬停改变底色与文字，当前项采用蓝色底与加粗文字；原生深色变体保留透明度。章树可折叠，搜索支持原生键盘快捷键与结果选择，按当前语言返回全书结果。语言选择沿用字体，使用原生 select，并给局部控件添加蓝色焦点轮廓。

### Book notes and attribution

术语与 Know-how 包装原生 Callout：保留其语义颜色、边框、SVG 图标与圆角；标题在框内加粗，正文仍为教材内容。章末来源以顶部分隔线、辅助字级与外链图标呈现，不变成装饰卡片。

全站页脚在原有署名下列出参考项目，分别注明原书、站点框架、画面与交互用途。沿用原生页脚背景与文字，链接带下划线及可见键盘焦点；宽屏横向排列，窄屏自然换行。五语标签随当前页面语言变化。

### Experiment entry

整块链接采用工具面板底色、细边框、柔和圆角；左侧为动作标题与描述，右侧为箭头。悬停变换面板底色。标题上方没有额外小标签；该重复标签已按最终审阅移除。入口的目的地保留在第 9 章实验。

### AI controls and panel

本节记录继续保留的 AI 组件及其启用时的行为规范。公共 GitHub Pages 静态版不挂载入口、面板或问答接口；sidecar 中的 AI 标本仅展示保留样式。

深色胶囊入口包含 SVG 与文字，展开状态与悬停共同变亮。面板由标题、当前章节、可滚动问答区和固定输入区组成；关闭按钮为中性幽灵按钮，提示问题为带细分隔线的文字行。输入框有标签、占位、蓝色焦点和固定三行初始高度；发送按钮采用局部蓝色，深色主题使用深色按钮文字，禁用状态回到中性色。

打开面板后聚焦输入，Escape 关闭并把焦点返回入口；手机使用原生 dialog 的模态焦点保护。未连接模型服务时显示实际状态并禁用发送；不填充模拟回答。有效引用显示为可回读教材的链接。接口由用户明确延期配置，本文件不把本地 mock 或状态检查写成真实模型验收。

### CMP teaching controls

模型、播放/重置、载头与浆料动作、高度曲线、探针、历史、参数和五步连续讲解保持一个实验状态。当前步骤使用浅蓝底与蓝色数字，参数读数使用等宽数字。金色实线表示当前高度，灰色虚线表示初始高度，蓝色表示探针。数值为相对教学量；离开实验页释放三维资源，重新进入开始新实验。

三维白色外壳、金色表面、金属接口与石墨地面保留在模型内部；其材质颜色由 `cmp-experience.js` 控制，不是网站配色 token。源书已有图与 Mermaid 保留；原书未提供的图不以新图片冒充完成。

## Do's and Don'ts

### Do:
- **Do** 让 Nextra 原生组件管理正文、导航、搜索和系统/浅色/深色主题。
- **Do** 把 `--course-*` 限定到问答、实验及其局部入口与来源标注。
- **Do** 在五种语言中保留同一层级、自然换行与连续前后阅读导航。
- **Do** 为自定义交互保留可见键盘焦点、真实连接状态和降低动态效果分支。
- **Do** 将 CMP 的材质、金色高度线和相对教学读数限制在第 9 章实验。

### Don't:
- **Don't** 恢复纸色底、绿灰正文、Manrope、强制浅色或覆盖原生阅读宽度的全站样式。
- **Don't** 将原生 Know-how 绿色语义提示误认成全局绿色主题，或删除其模板语义。
- **Don't** 在实验入口标题上方重新加入小标签或眉题。
- **Don't** 把 AI 移回顶栏，或把未连接的接口展示为已完成的模型回答。
- **Don't** 用新增装饰图片替代真实教材内容或原书尚未提供的图示。

未固化为规则或擅自修复的漂移：上层工作区 `DESIGN.md` 仍描述旧 CMP 原型，属于本次写入边界之外；不作为教程站视觉依据。最终审阅发现的实验入口眉题已从组件与 CSS 移除，不记作可复用样式。原书正文中的图标和语义提示来自教材，不转化为新增界面装饰规范。
