# LLM Agent Orange Book — Design System

> 版本: 1.0 &middot; 更新日期: 2026-07-17 &middot; 适用范围: 全站

---

## 1. 设计哲学

**Warm Scholarly Paper（温暖学术纸本）**

本项目面向学术研究场景，整体视觉语言借鉴了**学术论文/书籍内页**的美学特质：

- **纸质质感**：暖白色背景，拒绝冷白与纯黑，营造阅读舒适感
- **克制的色彩**：以暖橙色（Amber）为唯一主强调色，辅以青绿（Teal）作为次强调色
- **排版优先**：衬线字体用于标题建立学术气质，无衬线字体保证正文可读性，等宽字体用于元数据/代码
- **细线分隔**：用细边框和分割线代替阴影，构建"纸张上的内容块"感
- **微动效**：动画仅用于页面载入和悬停反馈，不使用炫技式过渡

**禁止使用**：深色模式、霓虹/渐变光效、毛玻璃过度、圆角药丸按钮、紫色/蓝色渐变等典型"AI 产品"视觉语言。

---

## 2. 色彩系统

所有颜色通过 CSS 自定义属性（CSS Variables）管理，定义在 `:root` 中。

### 2.1 核心色板

| Token | 色值 | 用途 |
|-------|------|------|
| `--bg` | `#fafaf9` | 页面主背景（暖白，接近纸张色） |
| `--bg2` | `#f0efed` | 次级背景（封面/统计栏/页脚） |
| `--bg3` | `#e7e5e2` | 三级背景（悬停/更深的区块） |
| `--white` | `#ffffff` | 卡片内部背景 |
| `--ink` | `#1a1a19` | 正文主文字色（近黑，非纯黑） |
| `--muted` | `#6b6b66` | 次要文字/描述文字 |
| `--muted2` | `#9a9a92` | 辅助文字/占位符/时间戳 |
| `--rule` | `#d4d4cf` | 边框/分割线 |
| `--rule-light` | `#e4e4df` | 浅色边框/卡片边界 |

### 2.2 强调色

| Token | 色值 | 用途 |
|-------|------|------|
| `--accent` | `#b45309` | **主色**：暖琥珀橙（Amber 700）。用于链接、按钮、标签、强调文字、图表数据点 |
| `--accent-light` | `#d97706` | 主色悬停态 |
| `--accent-soft` | `rgba(180,83,9,0.08)` | 主色8%透明。用于标签背景、悬停背景、焦点环 |
| `--accent2` | `#0d9488` | **次色**：青绿（Teal 600）。用于辅助强调、公式/代码高亮、图表第二色系 |
| `--accent2-soft` | `rgba(13,148,136,0.08)` | 次色8%透明 |

### 2.3 色彩使用原则

- **一个页面中橙色出现频率不超过15%**。它是"标点"，不是"底色"。
- 正文始终使用 `--ink`，描述文字用 `--muted`，元数据用 `--muted2`。
- 边框使用 `--rule`（1px solid），不使用 `box-shadow` 作为分隔手段。
- 阴影仅用于卡片悬停态，极淡：`0 4px 16px rgba(26,26,25,0.08)`。

---

## 3. 字体系统

项目使用三套字体，均为本地 TTF 文件，存放于 `surveys/llm-agent-survey/_shared/fonts/`。

### 3.1 字体族

| 字体 | 字重 | 用途 |
|------|------|------|
| **IBM Plex Serif** | Regular / Italic / Bold | 所有标题（h1-h3）、Hero 标题、统计数字、品牌标识 |
| **Work Sans** | Regular / Bold | 正文、导航、按钮、描述文字、UI 元素 |
| **JetBrains Mono** | Regular / Bold | 代码、时间戳、编号、元数据、GitHub 链接、标签 |

### 3.2 字体回退栈

```css
/* 衬线标题 */
font-family: 'IBMPlexSerif', Georgia, 'Noto Serif SC', serif;

/* 无衬线正文 */
font-family: 'WorkSans', system-ui, -apple-system, 'Noto Sans SC', 'PingFang SC', sans-serif;

/* 等宽元数据 */
font-family: 'JetBrainsMono', 'SF Mono', Menlo, Consolas, monospace;
```

### 3.3 字号规范

| 元素 | 字号 | 字重 | 行高 |
|------|------|------|------|
| Hero 标题 | `clamp(2.2rem, 5.5vw, 3.6rem)` | 700 | 1.2 |
| 章节标题 (h2) | `clamp(1.5rem, 3vw, 2rem)` | 700 | 1.3 |
| 卡片标题 (h3) | 1.1-1.2rem | 700 | 1.4 |
| 正文 | 0.9-0.95rem | 400 | 1.7 |
| 辅助文字 | 0.82-0.88rem | 400 | 1.6 |
| Eyebrow/标签 | 0.72rem | 700 | 1.0 | letter-spacing: 0.15-0.18em |

### 3.4 排版原则

- **中文与英文混排**：中文使用 `Noto Sans SC` / `Noto Serif SC` 作为回退，英文优先使用加载的字体。
- **斜体仅用于强调**：Hero 标题中的 "Orange Book" 使用 `em` 斜体+橙色。
- **大写标签**：Eyebrow 文字（如 "Research Topics"、"Reports"）使用 `text-transform: uppercase` + `letter-spacing: 0.15em`。

---

## 4. 间距与布局

### 4.1 间距尺度

| Token | 值 | 用途 |
|-------|----|------|
| xs | 0.25rem (4px) | 图标与文字间距 |
| sm | 0.4-0.5rem | 标签内边距 |
| md | 0.75-1rem | 卡片内元素间距、按钮内边距 |
| lg | 1.5-2rem | 卡片外边距、区块间距 |
| xl | 3-5rem | 章节内边距 (`padding: 5rem 2rem`) |
| 2xl | 5rem+ | Hero 区块最小高度 (`min-height: 75vh`) |

### 4.2 布局容器

- 最大内容宽度：`1120px`（通过 `.section-inner` / `.nav-inner` / `.footer-inner` 统一管理）
- 页面两侧留白：`2rem`（桌面端）/ `1.25rem`（移动端）
- 栅格：
  - 分类卡片：桌面 4 列 / 平板 2 列 / 手机 1 列
  - 报告卡片：桌面 2 列 / 手机 1 列
  - 统计数据：桌面 4 列 / 移动端 2 列

### 4.3 圆角

| Token | 值 | 用途 |
|-------|----|------|
| `--radius` | 4px | 按钮、输入框、图标容器、标签（小圆角，接近直角） |
| `--radius-lg` | 6px | 卡片、分类网格容器（稍大圆角） |

**原则**：不使用大圆角（>8px）和药丸形按钮（pill shape）。保持"纸张折角"般的克制圆角。

---

## 5. 组件规范

### 5.1 导航栏 (Nav)

- 位置：`position: sticky; top: 0`
- 背景：`rgba(250,250,249,0.92)` + 轻微毛玻璃 `backdrop-filter: blur(8px)`
- 高度：60px（桌面）/ 52px（移动）
- 底部边框：1px solid `--rule`
- 品牌标识：橙色方块（26x26px, `border-radius: 3px`）内含衬线字体 "O"

### 5.2 Hero 区域

- 最小高度：75vh
- 背景：`linear-gradient(160deg, var(--bg) 0%, var(--bg2) 100%)`
- 装饰：中心极淡的橙色径向光晕（5%透明度，不使用模糊大光斑）
- 内容居中，依次呈现：Eyebrow标签 → 大标题（衬线）→ 副标题（衬线）→ 描述 → 元数据行（等宽，带橙色圆点前缀）→ CTA按钮
- 载入动画：`fadeUp`（opacity 0→1, translateY 20px→0），通过 `animation-delay` 阶梯延迟（0.1s 递增）

### 5.3 按钮

| 类型 | 背景 | 文字 | 边框 | 悬停效果 |
|------|------|------|------|----------|
| Primary | `--accent` | `--bg` (暖白) | 无 | 背景变 `--accent-light`，上移1px，加阴影 |
| Secondary | 透明 | `--ink` | 1px `--rule` | 边框变 `--muted`，背景变白 |
| 文字链接 | 透明 | `--accent` | 无 | 图标右移2px（gap扩大） |

- 按钮圆角：4px
- 字号：0.9rem，字重：700

### 5.4 卡片 (Cards)

**分类卡片**：
- 背景：白色
- 使用 1px 间隙（`gap: 1px` + 父容器 `background: --rule-light`）实现细线分隔网格
- 悬停：背景变 `--accent-soft`，顶部出现3px橙色条（从左到右展开动画）
- 内容：编号（等宽）→ 图标（36x36方形容器，背景 `--bg2`）→ 标题（衬线）→ 描述

**报告卡片**：
- 白色背景，1px `--rule-light` 边框，6px圆角
- 三段式结构：header（badge + 日期，底部分隔线）→ body（标题+标签+描述）→ footer（统计+阅读按钮，顶部分隔线）
- 悬停：边框变 `--rule`，加淡阴影，上移2px
- 标签：等宽字体，0.72rem，背景 `--bg2`，3px圆角

### 5.5 统计栏 (Stats Bar)

- 背景：`--bg2`
- 上下边框：1px `--rule`
- 4列网格，数字使用衬线大字号（2.2rem）橙色，标签使用大写等宽小字体

### 5.6 搜索框

- 白色背景，1px `--rule` 边框，4px圆角
- 焦点态：边框变 `--accent`，加 3px `--accent-soft` 外发光
- 搜索图标绝对定位在左侧

### 5.7 页脚 (Footer)

- 背景：`--bg2`
- 顶部边框：1px `--rule`
- 布局：左对齐品牌+版权，右对齐链接

---

## 6. 图表与可视化

### 6.1 ECharts 配色

- 主数据系列：`--accent` (`#b45309`)
- 次数据系列：`--accent2` (`#0d9488`)
- 坐标轴/网格线：`--rule` / `--rule-light`
- 文字标签：`--ink` / `--muted`
- 背景：透明（继承页面 `--bg`）

### 6.2 Mermaid 图表

- 使用 `theme: 'base'` 自定义主题，主色序列 `[#b45309, #0d9488, #d4d4cf]`
- 线条颜色：`--ink`
- 节点文字：Work Sans

### 6.3 数学公式 (KaTeX)

- 块级公式居中，字号 1.15rem
- 公式块使用 `--bg2` 背景 + 1px `--rule` 边框，各公式间用虚线分隔
- 行内公式直接嵌入正文

---

## 7. 动效规范

### 7.1 动画时长

- 微交互（按钮悬停、边框变色）：`0.15s ease`
- 卡片悬停：`0.2s ease`
- 页面载入序列：`0.7s ease-out`，每项延迟 0.1s

### 7.2 动画曲线

- 标准：`cubic-bezier(0.4, 0, 0.2, 1)`（Material Design 标准曲线）
- 入场：`ease-out`

### 7.3 允许的动效

- 页面载入时的 fadeUp 渐入
- 按钮/卡片的 hover 状态变化
- 分类卡片顶部橙色条的展开（width 0→100%）
- 阅读按钮箭头的右移
- 引用高亮的闪烁（2.5s ease）
- 图表标签在 hover 时的浮现

### 7.4 禁止的动效

- 弹跳/弹性过度（bounce/overshoot）
- 3D翻转、旋转
- 持续循环的背景动画
- 超过1秒的页面过渡

---

## 8. 文件结构与资源

```
/workspace/
├── index.html                          # 首页（集合页）
├── docs/
│   ├── Design.md                       # 本文件（设计系统文档）
│   └── survey-01-llm-agent-2021-2026.md  # Markdown 版综述
├── surveys/
│   └── llm-agent-survey/
│       ├── llm-agent-survey.html       # 交互式HTML调研报告
│       ├── _shared/
│       │   └── fonts/                  # 本地字体文件（WorkSans/IBMPlexSerif/JetBrainsMono）
│       └── assets/
│           └── charts.js               # ECharts 图表配置
└── .gitignore
```

### 8.1 字体引用路径

- 首页（`index.html`）引用路径：`./surveys/llm-agent-survey/_shared/fonts/`
- 调研报告引用路径：`./_shared/fonts/`
- 未来新增页面：根据相对位置调整，始终复用同一套字体文件，不重复拷贝。

### 8.2 外部依赖

本项目尽量零外部CDN依赖，仅调研报告使用：
- **KaTeX**（CDN）：数学公式渲染，版本 0.16.11
- **ECharts**（本地 `_shared`）：图表
- **Mermaid**（CDN）：架构图/时间线图

首页不加载任何外部CDN资源，使用纯CSS+JS。

---

## 9. 响应式断点

| 断点 | 宽度 | 调整内容 |
|------|------|----------|
| 桌面 | >900px | 4列分类，2列报告，4列统计 |
| 平板 | 641-900px | 2列分类，1列报告，2列统计 |
| 手机 | ≤640px | 1列分类，隐藏导航链接（保留GitHub），Hero压缩padding，卡片内边距缩小 |

---

## 10. 可访问性 (A11y)

- 文字对比度：`--ink` on `--bg` 约 14:1（远超 WCAG AAA）
- `--muted` on `--bg` 约 5.5:1（满足 WCAG AA）
- 所有交互元素保留 focus 环样式（橙色3px外发光）
- 语义化 HTML：使用 `<nav>` `<header>` `<section>` `<article>` `<footer>`
- SVG 图标设置 `aria-hidden="true"`（装饰性），功能性图标提供 `aria-label`

---

## 11. 未来扩展指南

新增页面/报告时，请遵循以下 checklist：

1. 复制 `:root` CSS 变量到新文件的 `<style>` 中
2. 使用 `@font-face` 引用正确相对路径的三套字体
3. 标题用 `IBMPlexSerif`，正文用 `WorkSans`，元数据/标签用 `JetBrainsMono`
4. 背景使用 `--bg`，卡片用白色，分割线用 `--rule`
5. 橙色（`--accent`）仅用于强调，覆盖率不超过15%
6. 按钮圆角4px，卡片圆角6px
7. 不使用深色背景、霓虹光效、药丸按钮
8. 图表配色使用 `#b45309` 和 `#0d9488`
9. 页面标题使用 `.section-label`（大写橙色小标签）+ `.section-title`（衬线大标题）模式
10. 新报告文件放入 `surveys/<report-slug>/` 目录，Markdown版本放入 `docs/`
