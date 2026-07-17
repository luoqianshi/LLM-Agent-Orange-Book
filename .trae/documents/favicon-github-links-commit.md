# 计划：创建 Favicon + 替换 GitHub 链接 + 提交推送

## 概述

三项小改动：为项目创建 SVG favicon（橙色方块+"O"标识）、将所有占位 GitHub 链接替换为真实仓库地址、测试后提交推送。

## 当前状态分析

- **Favicon**：项目无 favicon，`index.html` 和 `llm-agent-survey.html` 的 `<head>` 中均无 `<link rel="icon">` 声明。
- **GitHub 链接**：`index.html` 中有 3 处占位链接需要替换：
  - 第 929 行：`<a href="#" class="nav-brand">` → 保持 `#`（品牌链接回首页）
  - 第 936 行：`<a href="#" class="nav-github">` → 替换为 `https://github.com/luoqianshi/LLM-Agent-Orange-Book`
  - 第 1126 行：`<a href="#" target="_blank" rel="noopener">GitHub</a>` → 替换为 `https://github.com/luoqianshi/LLM-Agent-Orange-Book`
- **llm-agent-survey.html**：无需修改（无 GitHub 导航链接，内容中提及 GitHub Issue 是正文内容）。
- **远程仓库**：origin 已配置为 `https://github.com/luoqianshi/LLM-Agent-Orange-Book.git`。

## 实施步骤

### 步骤 1：创建 SVG Favicon

- 在 `/workspace/favicon.svg` 创建一个 SVG 图标
- 设计：橙色方块（`#b45309`）内含白色衬线字母 "O"，与导航栏品牌标识 `.nav-brand-mark` 风格一致
- 尺寸：32x32 viewBox，无外部依赖

### 步骤 2：在两个 HTML 文件中引用 Favicon

- `/workspace/index.html`：在 `<head>` 的 `<title>` 后添加 `<link rel="icon" type="image/svg+xml" href="favicon.svg">`
- `/workspace/surveys/llm-agent-survey/llm-agent-survey.html`：在 `<head>` 的 `<title>` 后添加 `<link rel="icon" type="image/svg+xml" href="../favicon.svg">`（相对路径回上一级）

### 步骤 3：替换 GitHub 链接

仅修改 `/workspace/index.html`：

| 行号 | 当前 | 替换为 |
|------|------|--------|
| 936 | `href="#"` (nav-github) | `href="https://github.com/luoqianshi/LLM-Agent-Orange-Book"` |
| 1126 | `href="#"` (footer GitHub) | `href="https://github.com/luoqianshi/LLM-Agent-Orange-Book"` |

注：第 929 行 `nav-brand` 的 `href="#"` 保持不变（品牌链接回到首页顶部）。

### 步骤 4：测试验证

- 启动 HTTP 服务器，浏览器验证：
  - 浏览器标签页显示 favicon 图标
  - 导航栏 GitHub 按钮点击后跳转到正确仓库
  - 页脚 GitHub 链接跳转到正确仓库
  - 调研报告页面 favicon 正常显示

### 步骤 5：Git 提交并推送

```
git add favicon.svg index.html surveys/llm-agent-survey/llm-agent-survey.html
git commit -m "feat: add favicon and fix GitHub links"
git push origin main
```

## 假设与决策

- favicon 使用 SVG 格式（而非 ICO/PNG）：现代浏览器全部支持，文件小，与项目纯静态无构建工具的特性匹配
- favicon 设计复用导航栏品牌标识的视觉语言（橙色方块+"O"），保持设计一致性
- `nav-brand` 的 `href="#"` 不改为仓库地址，因为它应该导航回首页而非 GitHub

## 验证清单

- [ ] favicon.svg 存在于项目根目录
- [ ] 两个 HTML 文件都有正确的 `<link rel="icon">` 引用
- [ ] index.html 中 2 处 GitHub 链接已替换
- [ ] 浏览器标签页显示 favicon
- [ ] GitHub 链接点击跳转正确
- [ ] git push 成功
