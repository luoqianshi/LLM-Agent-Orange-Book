---
title: "LLM Agent产品演进调研：从对话助手到智能体平台（2021-2026）"
author: "LLM-Agent-Orange-Book"
date: "2026-07-17"
tags: [LLM, Agent, 产品演进, ChatGPT, Cursor, Claude Code]
---

# LLM Agent 产品演进调研报告（2021--2026）

> Product Research · 2021–2026

系统梳理 27 款代表性 LLM Agent 产品（通用对话、编程智能体、办公智能体）的版本迭代、技术演进与竞争格局，涵盖从代码补全到多智能体协作的完整发展路径。

- 覆盖产品: 27 款
- 时间范围: 2021.06 – 2026.07
- 更新: 2026年7月17日

## 目录

1. [引言与背景](#1-引言与背景)
2. [通用对话 Agent（8 款产品）](#2-通用对话-agent)
3. [编程智能体（13 款产品）](#3-编程智能体)
4. [办公智能体（6 款产品）](#4-办公智能体)
5. [跨产品对比分析与趋势](#5-跨产品对比分析与趋势)
6. [参考文献](#参考文献)

## 1. 引言与背景

2021 年 6 月，GitHub Copilot 以技术预览形式首次亮相，标志着大语言模型（LLM）从实验室走向生产工具的开端。此后五年间，以 LLM 为核心引擎的智能体（Agent）产品经历了爆发式增长：从最初的**代码补全**到**对话式助手**，从**Agent 模式**到**自主编程**，再到如今的**多智能体协作**平台，LLM Agent 产品形态的演进速度远超此前的任何软件范式。

本报告聚焦三类最具代表性的 LLM Agent 产品：**通用对话 Agent**（8 款）、**编程智能体**（13 款）和**办公智能体**（6 款），共计 27 款产品，覆盖国际与国内主要厂商。通过梳理每个产品的关键版本时间线和技术演进要点，本报告试图描绘 2021–2026 年间 LLM Agent 产品生态的全景图。

调研方法上，本报告基于各产品官方博客、技术社区报道及第三方评测信息整理。所有引用均为公开可访问的网页链接，信息截至 2026 年 7 月 17 日。

> **报告范围说明**
> 本报告覆盖的三类产品并非严格互斥。例如 Claude Code 既可视为编程智能体，又是 Claude 通用助手的技术延伸；TRAE Work 从编程 IDE 演进为办公平台。本报告按产品的主要定位进行分类，并在第 5 章进行跨类别分析。

## 2. 通用对话 Agent

通用对话 Agent 是 LLM 技术面向大众用户的第一入口，也是推动大模型普惠化最核心的产品形态。本章覆盖 8 款代表性产品：ChatGPT、Claude、Gemini、豆包、Kimi、DeepSeek、元宝和 MiniMax/海螺 AI。

### ChatGPT（OpenAI）

**定位：** 全球首款面向大众的通用 AI 对话助手，引领大模型 C 端应用浪潮。

#### 关键版本时间线

1. **2022.11.30** — GPT-3.5 / ChatGPT 首发 — 基于 GPT-3.5 Turbo 的免费研究预览，支持多轮对话，上线 5 天用户破百万、2 个月破亿，成为史上增长最快的消费级应用。([OpenAI Blog](https://openai.com/blog/chatgpt))
2. **2023.03.23** — GPT-4 / ChatGPT Plugins Beta — 发布 GPT-4 多模态模型（文本+图像输入），同时上线 Plugin 生态（Browsing、Code Interpreter、第三方插件），ChatGPT 从纯对话走向工具调用。([OpenAI Blog: Plugins](https://openai.com/index/chatgpt-plugins))
3. **2023.06.13** — Function Calling — 为 gpt-4-0613 / gpt-3.5-turbo-0613 增加结构化函数调用能力，模型可智能输出 JSON 对象调用外部函数，大幅提升开发者集成效率。([OpenAI Blog: Function Calling](https://openai.com/blog/function-calling-and-other-api-updates))
4. **2023.11.06** — GPT-4 Turbo / DevDay — 上下文窗口扩展至 128K tokens，训练数据截至 2023 年 4 月，推理更快、价格更低；同时发布 Custom GPTs（用户可自定义 GPT 助手）。([OpenAI Blog: DevDay](https://openai.com/index/new-models-and-developer-products-announced-at-devday))
5. **2024.01.10** — GPT Store 上线 — 用户创建的自定义 GPT 可在商店中发布和分享，按类别浏览热门 GPT。([OpenAI Blog: GPT Store](https://openai.com/index/introducing-the-gpt-store))
6. **2024.05.13** — GPT-4o（Omni）发布 — 首个统一多模态模型，原生处理文本、图像、音频、视频，实现极低延迟实时交互；语音对话可感知情绪与语调。([OpenAI Blog: GPT-4o](https://openai.com/index/hello-gpt-4o))
7. **2024.09.12** — o1-preview / o1-mini 发布 — OpenAI 首款推理模型系列，在科学、编程、数学等复杂任务上通过"深度思考"大幅超越 GPT-4o。([OpenAI Model Release Notes](https://help.openai.com/en/articles/9624314-model-release-notes))
8. **2025.01.31** — o3-mini 发布 — 首个支持 Function Calling 和 Structured Outputs 的小型推理模型，Plus/Team 用户每日限额 150 条。([OpenAI Blog: o3-mini](https://openai.com/index/o3-mini))
9. **2025.04.16** — o3 GA / o4-mini — o3 正式发布成为最强推理模型，o4-mini 作为高效推理替代；6 月推出 o3-pro（更长思考、更高可靠性）。([OpenAI Blog: o3](https://openai.com/index/o3))
10. **2025.04** — GPT-4.1 发布 — 上下文窗口扩展至 1M tokens，专注代码和长文档处理。([OpenAI Blog: GPT-4.1](https://openai.com/index/gpt-4-1/))
11. **2026.05** — GPT-5.4 mini 等新模型持续迭代 — 截至 2026 年 7 月，o3 已进入退役流程。([OpenAI Model Release Notes](https://help.openai.com/en/articles/9624314-model-release-notes))

**技术演进要点：** ChatGPT 的技术演进呈现三条主线：一是**基座模型**从 Dense 架构（GPT-3.5/4）到统一多模态（GPT-4o），再到专门的推理链模型（o1/o3 系列）；二是**工具链**从 Plugin 模式（2023 年初）演进到 Function Calling 标准化（2023 年中），再到 GPT Store 生态（2024 年初）；三是**交互模式**从纯文本对话到多模态实时交互（GPT-4o），再到"快思考/深思考"可切换的双轨架构（o 系列推理模型与 GPT-4.1 互补）。截至 2026 年中，OpenAI 已形成涵盖通用对话、推理、代码的完整模型矩阵。

### Claude（Anthropic）

**定位：** 以安全性和可靠性为核心竞争力的通用 AI 助手，引领"宪法 AI"与 Agentic Coding 方向。

#### 关键版本时间线

1. **2023.03** — Claude 1.0 早期访问 — 首次公开，基于 Constitutional AI 训练，支持 9K 上下文，强调安全对齐。([Anthropic News](https://www.anthropic.com/news))
2. **2023.07.11** — Claude 2 — 上下文窗口扩展至 100K，面向公众开放 claude.ai，编码、数学和推理能力大幅提升。([Anthropic Blog](https://www.anthropic.com/news/claude-2))
3. **2023.11** — Claude 2.1 — 引入系统提示词和 200K 上下文窗口，降低幻觉率。([Anthropic Blog](https://www.anthropic.com/news/claude-2-1))
4. **2024.03.04** — Claude 3 系列（Haiku/Sonnet/Opus）— 三层模型体系，全面多模态（文本+图像输入），Opus 在多个基准测试中超越 GPT-4。([Anthropic Blog: Claude 3](https://www.anthropic.com/news/claude-3-family))
5. **2024.06.20** — Claude 3.5 Sonnet — 代码能力跃升，SWE-bench 得分大幅提高，同时发布 Artifacts 功能（在对话中实时渲染代码/文档/图表）。([Anthropic Blog](https://www.anthropic.com/news/claude-3-5-sonnet))
6. **2024.10.22** — Claude 3.5 Sonnet 升级 + Computer Use — Sonnet 性能进一步提升；Computer Use 让 Claude 能操控电脑（移动光标、点击、输入文本）。([Anthropic Blog: Computer Use](https://www.anthropic.com/news/3-5-models-and-computer-use))
7. **2025.02.24** — Claude 3.7 Sonnet + Claude Code — 首款混合推理模型（Hybrid Reasoning），支持 Extended Thinking 模式；Claude Code 作为 Agentic Coding 工具发布。([Anthropic Blog](https://www.anthropic.com/news))
8. **2025.05.22** — Claude 4（Opus 4 + Sonnet 4）— 新一代旗舰，Opus 4 成为当时最强编程模型，支持混合推理模式；Claude Code 进入主流。([Anthropic Blog: Claude 4](https://www.anthropic.com/news/claude-4))
9. **2025.08.06** — Claude Opus 4.1 — 性能微调优化，持续强化长任务和 Agent 工作流表现。([Anthropic System Card](https://www-cdn.anthropic.com/6d8a8055020700718b0c49369f60816ba2a7c285.pdf))
10. **2026.02.17** — Claude Sonnet 4（新世代）— 持续迭代，Claude 平台逐步推出 Fable 5、Mythos 5 等新模型系列。([Anthropic Transparency Hub](https://www.anthropic.com/transparency))

**技术演进要点：** Anthropic 的技术路线以 **Constitutional AI** 和**安全对齐**为根基，模型演进从单层架构（Claude 2）到三层体系（Haiku/Sonnet/Opus），再收敛到混合推理（Claude 3.7 起支持 Extended Thinking）。**产品创新**方面，Artifacts 首创对话内实时渲染、Computer Use 开启 AI 操作电脑范式、Claude Code 定义了 Agentic Coding 工具标准。Claude 4 系列标志着从"对话助手"向"Agent 引擎"的转型。

### Gemini（Google DeepMind）

**定位：** Google 的多模态原生 AI 模型系列，覆盖搜索、Workspace、Android 等全产品矩阵。

#### 关键版本时间线

1. **2023.12.06** — Gemini 1.0（Ultra/Pro/Nano）— 首个原生多模态模型，支持文本、图像、音频、视频输入；Nano 可在移动端运行；Ultra 定位最强旗舰。([Google Blog](https://blog.google/technology/ai/google-gemini-ai/))
2. **2024.02** — Gemini 1.5 Pro — 上下文窗口扩展至 1M tokens（约 100 万），刷新行业纪录，支持长视频、完整代码库分析。([Google Blog: Gemini 1.5](https://blog.google/technology/gemini/gemini-1-5/))
3. **2024.05** — Gemini 1.5 Flash — 1.5 Pro 的高效轻量版，更低延迟和成本，面向大规模部署。([Google Blog](https://blog.google/products/gemini/gemini-15-flash/))
4. **2024.12.11** — Gemini 2.0 Flash（实验版）— 面向 Agent 时代设计，原生支持多模态输出（文本+图片+TTS），低延迟高性能；同期公布 Project Astra、Project Mariner（浏览器 Agent）、Jules（编程 Agent）。([Google Blog: Gemini 2.0](https://blog.google/technology/google-deepmind/google-gemini-ai-update-december-2024/))
5. **2024.12.19** — Gemini 2.0 Flash Thinking — 实验性推理增强版，支持深度推理。([AI Wiki](https://aiwiki.ai/wiki/gemini/revisions/6))
6. **2025.03.25** — Gemini 2.5 Pro — 新一代"思考模型"（Thinking Model），支持推理预算控制，在 LMArena 排名第一，代码和数学能力大幅领先。([Google Blog: Gemini 2.5](https://blog.google/technology/google-deepmind/gemini-model-thinking-updates-march-2025/))
7. **2025.04** — Gemini 2.5 Flash — 可配置推理预算的轻量思考模型。([Google Blog: Gemini 2.5 Updates](https://blog.google/technology/google-deepmind/google-gemini-updates-io-2025/))
8. **2025.12.17** — Gemini 3 Flash — 1M 上下文 + 可控推理预算，性价比定位。([AI Wiki: Gemini 3 Flash](https://aiwiki.ai/wiki/gemini_3_flash))
9. **2026.05.20** — Gemini 3.5 系列 / Gemini Omni（全模态世界模型）— Google I/O 发布 Gemini 3.5 系列，Gemini Omni 为全模态世界模型。([百度百科](https://m.baike.com/wiki/Gemini/7309807008956743706))

**技术演进要点：** Google Gemini 的演进核心围绕**多模态原生**和**Agent 化**两大方向。从 1.0 的原生多模态输入，到 1.5 的百万级超长上下文，再到 2.0 的原生多模态输出和 Project Mariner 等 Agent 原型，Google 将 Gemini 定位为"Agent 时代的基础模型"。2.5 系列引入可配置推理预算的"思考模式"，3.5 系列进一步迈向全模态世界模型（Gemini Omni），自研 TPU v8 芯片提供算力支撑。Gemini 的差异化优势在于与 Google 全产品矩阵（搜索、Android、Workspace、Cloud）的深度整合。

### 豆包（字节跳动 / 火山引擎）

**定位：** 字节跳动旗下国民级全模态 AI 助手，以极致低价和免费策略推动大模型普惠化。

#### 关键版本时间线

1. **2023.08** — 豆包 1.0 首发上线 — 基于字节自研"云雀"大模型，聚焦中文流畅对话和基础文案创作，基础能力永久免费、无对话次数限制，上线首月日活突破百万。([51CTO 博客](https://blog.51cto.com/u_16213596/14570150))
2. **2023.06.28** — 火山方舟 MaaS 平台发布 — 面向企业提供模型精调、评测、推理等全方位服务。([火山引擎百科](https://m.baike.com/wiki/火山引擎/23312793))
3. **2024.05.15** — 豆包大模型正式发布（FORCE 原动力大会）— 正式商业化，Doubao-pro-32k 推理价格仅 0.8 元/百万 tokens，比同期市场同类模型便宜约 150 倍；推出"扣子（Coze）"应用开发平台。([新华网](http://www1.xinhuanet.com/tech/20240515/0cbd896c16e14a398c26f4195a360410/c.html))
4. **2024.07** — 日均 Tokens 使用量突破 5000 亿。([PROMPT](https://prompt.cn/sites/9352.html))
5. **2024.09** — 豆包视频生成模型（PixelDance、Seaweed）— 进军视频生成领域。([PROMPT](https://prompt.cn/sites/9352.html))
6. **2024.12** — 豆包大模型 1.5 发布 — 综合得分优于 GPT-4o，继续保持低价策略。([ICViews](https://www.icviews.cn/semiCommunity/postDetail/8253))
7. **2025.03.11** — 豆包大模型 1.5 系列全面上线火山方舟 — 含 Pro、Lite、Vision-Pro、Real-Time-Voice-Pro 等细分模型。([AITOP100](https://www.aitop100.cn/tools/detail/1802.html))
8. **2025.12.18** — 豆包大模型 1.8 — 首个面向多模态 Agent 场景定向优化版本，工具调用成功率提升至 92%。([什么值得买](https://post.m.smzdm.com/p/arz2lmwx/))
9. **2026.02.14** — 豆包大模型 2.0 发布（FORCE 原动力大会）— 全模态能力大幅升级，多模态 Agent 能力进一步增强。([智能日报](https://m.pcd.com.cn/laptop/202602/110559.html))
10. **2026 年中** — 持续更新 Seedance 2.0 视频模型、Seedream 5.0 图片模型。([AITOP100](https://www.aitop100.cn/tools/detail/1802.html))

**技术演进要点：** 豆包的技术路线以**极致性价比**和**全模态覆盖**为核心。从云雀大模型到独立豆包品牌，字节跳动通过 MoE 架构优化训练推理效率，实现"同性能最低价"的市场定位。2025 年起重点转向多模态 Agent 方向，工具调用、三维空间感知等能力显著提升。豆包从对话助手扩展为"对话+应用开发（扣子）+视频生成+图片生成"的全模态 AI 平台。

### Kimi（月之暗面 Moonshot AI）

**定位：** 以超长上下文和推理能力见长的国产 AI 助手，引领开源大模型新范式。

#### 关键版本时间线

1. **2023.10** — Kimi Chatbot 首发 — 基于 moonshot-v1-8k 模型，千亿参数规模，支持 8K 上下文，验证法律、学术、金融核心场景。([Kimi 官网](https://kimi-zh.com/about.html))
2. **2023.12** — moonshot-v1-32K — 上下文扩展至 32K。([CSDN](https://blog.csdn.net/victory0431/article/details/161165745))
3. **2024.03** — Kimi 突破 200 万字上下文 — 以"无损长上下文"能力在百模大战中迅速突围，成为现象级产品。([未来智库](https://m.vzkoo.com/read/1084713730970001d1220caaf4b1.html))
4. **2025.01.20** — Kimi K1.5 — 多模态推理模型，引入基于强化学习的推理能力（long-CoT），128K 上下文，推理能力比肩 OpenAI o1。([arXiv:2501.12599](https://arxiv.org/abs/2501.12599))
5. **2025.07.11** — Kimi K2 — 万亿参数 MoE 架构，总参数量 1.04T、每次推理激活 32B，以 Apache 2.0 协议开源。([AI Wiki: Kimi](https://aiwiki.ai/wiki/kimi/revisions/4))
6. **2025.09** — Kimi K2-Instruct-0905 — SWE-bench Verified 达 69.2%。([Kimi K2 Blog](https://kimi-k2.org/blog/23-kimi-k2-6-code-preview))
7. **2025.10–12** — K2.5 / K2.6 系列 — 持续迭代代码和 Agent 能力。([Kimi K2 Blog](https://kimi-k2.org/zh/blog/23-kimi-k2-6-code-preview))
8. **2026.07.16** — Kimi K3 — 最新一代模型，2800 亿参数。([DataLearner](https://www.store.datalearner.com/ai-organizations/Moonshot-AI))

**技术演进要点：** Kimi 的技术基因源自创始团队杨植麟在 Transformer-XL 和 XLNet 上的长上下文研究积累。早期以"200 万字无损长上下文"这一杀手级功能突围，后续演进呈现两条主线：一是**推理能力**从基础对话到强化学习驱动的长链推理（K1.5），再到万亿参数 MoE 开源模型（K2）；二是**Agent 能力**从长文本分析到代码生成、工具调用和通用 Agent 工作流。K2 系列以 Apache 2.0 开源，标志着国产大模型从"闭源追赶"到"开源引领"的策略转变。

### DeepSeek（深度求索）

**定位：** 以极致开源和推理能力震撼全球的中国 AI 公司，以极低训练成本挑战闭源巨头。

#### 关键版本时间线

1. **2024.01.05** — DeepSeek LLM — 67B Dense 基座模型首次开源。([CSDN](https://blog.csdn.net/weixin_60896526/article/details/159998755))
2. **2024.01.11** — DeepSeekMoE — 首个 MoE 架构模型，验证稀疏激活路线。([CSDN](https://blog.csdn.net/weixin_60896526/article/details/159998755))
3. **2024.05.07** — DeepSeek-V2 — 多头潜在注意力（MLA）+ MoE 架构，总参数 236B / 激活 21B，推理成本大幅降低。([arXiv:2405.04434](https://arxiv.org/abs/2405.04434))
4. **2024.12.26** — DeepSeek-V3 — 671B 总参数 / 37B 激活参数，开源发布，训练成本仅约 557 万美元，性能逼近顶尖闭源模型，引发全球震动。([DeepSeek 官方](https://api-docs.deepseek.com/zh-cn/updates/))
5. **2025.01.20** — DeepSeek-R1 — 基于 V3 的推理模型，671B 参数 / 128K 上下文，通过 GRPO 强化学习涌现推理能力，性能比肩 OpenAI o1，开源发布。([DeepSeek 官方](https://api-docs.deepseek.com/zh-cn/updates/))
6. **2025.05.28** — DeepSeek-R1-0528 — 推理能力增强的迭代版本。([TechTarget](https://www.techtarget.com/WhatIs/feature/DeepSeek-explained-Everything-you-need-to-know))
7. **2025.09.29** — DeepSeek-V3.2-Exp — 实验性版本。([百度百科](https://m.baike.com/wiki/DeepSeek%20V3/7463398059143397417))
8. **2025.12.01** — DeepSeek-V3.2 正式版 + V3.2-Speciale。([百度百科](https://m.baike.com/wiki/DeepSeek%20V3/7463398059143397417))
9. **2026.04.24** — DeepSeek-V4 — 1.6T 总参数 / 49B 激活，百万级上下文，Agent 能力、世界知识和推理性能全面突破，MIT 许可证开源，支持华为昇腾芯片。([IT之家](https://m.ithome.com/html/942955.htm))

**技术演进要点：** DeepSeek 的技术路线以**开源**和**训练效率**为核心标签。从 Dense（LLM）到 MoE（V2/V3），V3 以极低训练成本（约 557 万美元）逼近闭源顶尖模型，引发全球关注。R1 系列通过 GRPO 强化学习在推理任务上比肩 o1，开创了"低成本强推理"范式。V4 迈入百万上下文时代，总参数达 1.6T，MoE 架构进一步优化激活效率，并适配华为昇腾国产算力。

### 元宝（腾讯）

**定位：** 基于腾讯混元大模型的 AI 助手，以"多模型融合"策略整合生态内外能力。

#### 关键版本时间线

1. **2024.04.25** — 混元大模型升级 — 新增 hunyuan-lite 版本，输入扩展至 30K tokens。([腾讯云文档](https://cloud.tencent.com/document/product/1729/97765))
2. **2024.05.30** — 腾讯元宝正式上线 — 基于混元大模型，提供 AI 搜索、总结、写作等核心能力，支持多格式文档解析，新增口语陪练、个人智能体创建。([人民日报](https://www.peopleapp.com/column/30045109741-500005449473))
3. **2024.11.14** — 元宝 2.0 — 基于新一代混元 Turbo 大模型，训练推理效率提高一倍，支持任意长宽比及最高 7K 分辨率图片理解。([IT之家](https://www.ithome.com/0/810/540.htm))
4. **2024.12** — 混元大模型视频生成能力上线。([慧聪广电网](http://broadcast.hczyw.com/2024/1203/32774.html))
5. **2025.02** — 元宝接入 DeepSeek-R1 671B 满血版 + 混元 T1 双核驱动 — 用户可在对话框内切换快问快答/深度推理模式，整合微信公众号、视频号等腾讯生态信息源。([CSDN](https://blog.csdn.net/sd7o95o/article/details/146315016))
6. **2025.03** — 推出电脑客户端，苹果商店下载榜第一，月活 0.42 亿，位列 AI 应用第三。([百度百科](https://m.baike.com/wiki/腾讯元宝/7374680884820623372))
7. **2025.12** — 混元 HY 2.0 发布，元宝率先接入 — 同时接入混元 HY 2.0 与 DeepSeek V3.2，用户可在同一对话框切换模型。([腾讯新闻](http://news.qq.com/rain/a/20251205A071OV00))
8. **2026.04.23** — 混元 Hy3 preview 发布 — MoE 架构，总参数 2950B / 激活 21B，256K 上下文，在复杂推理和 Agent 能力上质变。([腾讯官方](https://www.tencent.com.cn/zh-cn/articles/2202320.html))
9. **2026.07.06** — 混元 Hy3 正式发布 — Agent 能力显著提升，元宝同步上线 Agent 功能。([南方都市报](https://www.nfnews.com/content/5385gXm46B.html))

**技术演进要点：** 腾讯元宝的核心策略是**多模型融合**和**生态整合**。一方面自研混元大模型持续迭代（Turbo -> HY 2.0 -> Hy3），MoE 架构从 2950B 总参数起步，Agent 能力逐步增强；另一方面积极接入 DeepSeek R1/V3.2 等外部模型，让用户在同一对话框内灵活切换。元宝的独特优势在于与腾讯生态（微信、QQ、腾讯文档、腾讯会议等 900+ 内部应用）的深度融合。

### MiniMax / 海螺 AI（MiniMax 稀宇科技）

**定位：** 全模态 AI 原生平台，覆盖对话、视频生成、语音合成、角色社交等多个垂直领域。

#### 关键版本时间线

1. **2023.05** — 文本模型 ABAB 5.5 发布 — 16K 上下文窗口，早期 API 客户开始接入。([MiniMax IPO 招股书](https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0109/11985589/sehk25122100319.pdf))
2. **2023.06** — Talkie 发布 — AI 原生角色社交平台，主打海外市场。([申万宏源研报](http://m.microbell.com/wap_detail.aspx?id=c9d04657f0119c7fb17a9895db48778b))
3. **2023.08** — ABAB 5 发布 — 对话助手和生产力工具基座。([AI Wiki](https://aiwiki.ai/wiki/MiniMax))
4. **2023.11** — MiniMax-Speech-01 语音模型发布。([申万宏源研报](http://m.microbell.com/wap_detail.aspx?id=c9d04657f0119c7fb17a9895db48778b))
5. **2024.01** — ABAB 6 发布 — 万亿参数 MoE 架构，性能对标 GPT-4。([AI Wiki](https://aiwiki.ai/wiki/MiniMax))
6. **2024.08** — 海螺 AI（Hailuo AI）发布 — 视觉生成平台，主打视频生成，对标 Sora。([AI Wiki: Hailuo](https://aiwiki.ai/wiki/hailuo/revisions/3))
7. **2025.01.15** — MiniMax-01（Text-01 + VL-01）发布 — 456B 参数 MoE 架构，Lightning Attention 支持 4M 上下文窗口，开源。([AI Wiki: MiniMax](https://aiwiki.ai/wiki/minimax/revisions/3))
8. **2025.04** — Speech-02 发布 — 支持 32 种语言，99% 声音相似度。([AI Wiki](https://aiwiki.ai/wiki/minimax/revisions/3))
9. **2025.06.18** — Hailuo 02 发布 — 视频生成架构重大升级，引入 NCR 架构，效率提升 2.5 倍。([AI Wiki: Hailuo](https://aiwiki.ai/wiki/hailuo/revisions/3))
10. **2025.10.27** — MiniMax M2 + Hailuo 02 发布 — M2 专为编码和 Agent 工作流设计，在 OpenRouter 上日消耗超 50B tokens，Hugging Face 全球趋势榜第一。([MiniMax 官方](https://platform.minimaxi.com/docs/release-notes/models))
11. **2026.01** — Music-2.5（音乐生成）、Speech-2.8（语音合成）持续更新。([MiniMax 开放平台](https://platform.minimaxi.com/docs/release-notes/models))

**技术演进要点：** MiniMax 的独特之处在于**全模态原生**布局，从文本（ABAB -> MiniMax-01 -> M 系列）到语音（Speech-01/02/2.8）到视频（Hailuo 01/02/2.3）到音乐（Music-2.5），形成了完整的 AI 内容生成矩阵。语言模型从万亿参数闭源（ABAB 6）到 456B 开源 4M 上下文（MiniMax-01），再到 M 系列推理模型（M1/M2/M2.1），聚焦编码和 Agent 能力。MiniMax 于 2025 年底向港交所递交 IPO 招股书。

#### 通用对话 Agent 对比总览

| 维度 | ChatGPT | Claude | Gemini | 豆包 | Kimi | DeepSeek | 元宝 | MiniMax |
|------|----------|--------|--------|------|------|----------|------|---------|
| **首发时间** | 2022.11 | 2023.03 | 2023.12 | 2023.08 | 2023.10 | 2024.01 | 2024.05 | 2023.05 |
| **核心标签** | 全能先驱 | 安全 Agent | 多模态生态 | 极致普惠 | 超长上下文 | 开源标杆 | 多模型融合 | 全模态原生 |
| **开源策略** | 闭源 | 闭源 | 闭源 | 闭源 | K2 起开源 | 全面开源 | 闭源 | 01 起开源 |
| **Agent 能力** | Plugin->GPTs | Computer Use | Mariner/Astra | 多模态 Agent | K2 Agent | V4 Agent | Hy3 Agent | M2 Agent |
| **2026 最新** | GPT-5.4 系列 | Claude 5 系列 | Gemini 3.5/Omni | 豆包 2.0 | Kimi K3 | DeepSeek V4 | 混元 Hy3 | M2.1/Hailuo 2.3 |

## 3. 编程智能体

编程智能体是 LLM Agent 技术落地最深、商业化最成熟的领域。从 2021 年 GitHub Copilot 开启代码补全时代，到 2025 年 Agent 模式成为标配，再到 2026 年多智能体协作平台涌现，编程智能体的形态演变集中反映了整个 LLM Agent 领域的技术进步。本章覆盖 13 款产品。

### GitHub Copilot（Microsoft/GitHub）

**定位：** 全球最广泛采用的 AI 编程助手，从代码补全进化为多模型智能体平台。

#### 关键版本时间线

1. **2021.06** — Copilot 技术预览 — 基于 OpenAI Codex 模型的代码自动补全工具，以内测形式向少量开发者开放。([GitHub Blog](https://github.blog/2021-06-29-github-copilot-ai-pair-programmer-new-developer-research/))
2. **2022.06** — Copilot 正式 GA（General Availability）— 个人版 10 美元/月，商业版 19 美元/人/月。([GitHub Blog](https://github.blog/2022-06-21-github-copilot-is-generally-available-to-all-developers/))
3. **2023.03** — Copilot X 愿景发布 — 基于 GPT-4，提出 Chat、Voice、PR 自动描述、CLI、Docs 等全开发生命周期 AI 助手愿景。([GitHub Blog](https://github.blog/2023-03-22-github-copilot-x-the-ai-powered-developer-experience/))
4. **2023.12** — Copilot Chat 正式 GA — 在 VS Code 和 Visual Studio 中提供 ChatGPT 式的对话式编程体验。([SiliconAngle](https://siliconangle.com/2023/12/29/github-copilot-chat-launches-general-availability/))
5. **2024.04** — Copilot Workspace 技术预览 — 面向 Issue 的"从想法到代码"自然语言编程环境。([GitHub Next](https://githubnext.com/))
6. **2024.11** — Copilot 多模型支持 — 除 GPT 系列外，开始集成 Anthropic Claude 和 Google Gemini 模型。([GitHub Blog](https://github.blog/))
7. **2025.02** — Agent Mode 预览 — Copilot 可在 VS Code 中自主操作：跨文件读取/编辑、执行终端命令、运行测试、循环迭代直到任务完成。([GitHub Blog Changelog](https://github.blog/changelog/2025-02-24-copilot-agent-mode-in-vs-code-stable/))
8. **2025.04** — Agent Mode 正式 GA — 用户突破 1500 万，同比增长 4 倍以上。([AI Wiki](https://aiwiki.ai/wiki/github_copilot))
9. **2025.05** — 云端 Coding Agent 发布 — 在 Microsoft Build 2025 上发布异步编码智能体，集成 GitHub Actions，自动创建 Draft PR。([GitHub Blog](https://github.blog/2025-05-20-github-copilot-meet-the-new-coding-agent/))
10. **2026.01** — Copilot 深度集成 GitHub.com — Agent 能力扩展至 PR Review、Code Search 和 GitHub Actions，形成完整的 Agentic DevOps 循环。([IdeaPlan](https://www.ideaplan.io/case-studies/github-copilot-ai-adoption))

**技术演进要点：** 从 OpenAI Codex 单一模型的代码补全，到 GPT-4 驱动的多模态对话（Copilot X），再到多模型架构（GPT/Claude/Gemini）+ MCP 协议的智能体模式。核心技术路线从"下一个 token 预测"演变为"RAG + Agent Loop + 沙箱执行"，并在 2025 年实现了从 IDE 侧栏到云端 GitHub Actions 的异步自主执行。

### Cursor（Anysphere）

**定位：** AI 原生代码编辑器，从 VS Code 分支发展为以多智能体协作为核心的编程平台。

#### 关键版本时间线

1. **2023.03** — Anysphere 成立 — 由 MIT 校友创立，获得 OpenAI 初创基金支持。([AI Wiki](https://aiwiki.ai/wiki/anysphere))
2. **2023** — Cursor 首版发布 — 基于 VS Code 的 fork，集成 AI 代码补全和 Chat 功能。([百度百科](https://m.baike.com/wiki/Cursor/7477627952444899363))
3. **2024.11** — v0.43 — Agent 模式 + 全新 Composer UI，Agent 可自主选择上下文、使用终端命令并独立完成任务。([Cursor Changelog](https://cursor.com/changelog/0-43-x))
4. **2024.12** — v0.44 — Agent 改进 + Yolo Mode，引入自动执行模式，减少人工确认步骤。([Cursor Changelog](https://cursor.com/changelog/0-44-x))
5. **2025.05** — v0.50 — Background Agents + Max Mode，后台智能体可在隔离环境中异步执行任务。([AI Wiki: Cursor](https://aiwiki.ai/wiki/cursor/revisions/2))
6. **2025.06** — v1.0 正式版发布 — 引入信用积分定价体系，稳定性大幅提升。([AI Wiki: Cursor](https://aiwiki.ai/wiki/cursor/revisions/2))
7. **2025.10** — Cursor 2.0 — 发布自研编程模型 Composer，重新设计以智能体为中心的界面，支持最多 8 个并行智能体在隔离沙箱中同时执行任务。([Cursor Changelog](https://cursor.com/changelog/2-0))
8. **2026.05** — v3.3 — PR Review 体验重设计，三标签页内联审查，Agent 执行运行时成熟为可交付的 PR 工作流。([Developer Toolkit](https://developertoolkit.ai/en/cursor-ide/version-management/changelog/))

**技术演进要点：** 从 VS Code fork + 第三方模型 API 调用的"AI 插件"模式，逐步发展为自研模型（Composer）+ 自研 Agent 运行时的"AI 原生平台"。关键转折点是 2024 年底引入 Agent 模式（自主上下文选择 + 终端执行），2025 年底演进到多智能体并行协作，2026 年进一步将 Agent 工作流嵌入 PR 审查等开发环节。

### Claude Code（Anthropic）

**定位：** Anthropic 推出的终端原生 Agentic 编程工具，可在命令行中自主完成复杂软件工程任务。

#### 关键版本时间线

1. **2025.02** — Claude Code 研究预览版发布 — 与 Claude 3.7 Sonnet 同步推出，定义为 Agentic Coding 工具，支持终端运行、文件读写、命令执行、Git 集成和多步推理。([Anthropic Blog](https://www.anthropic.com/news/claude-3-7-sonnet))
2. **2025.05** — Claude Code 1.0 GA — 正式可用，支持 Sonnet 4 和 Opus 4 模型，引入 TypeScript/Python SDK，支持 AWS Bedrock 和 Google Vertex AI 多云部署。([Anthropic Blog](https://www.anthropic.com/news/claude-4))
3. **2025.08** — 企业版发布 — Enterprise 和 Team 客户可升级 Premium Seats 获得 Claude Code 权限，引入 Compliance API。([Anthropic Blog](https://www.anthropic.com/news/claude-code-on-team-and-enterprise))
4. **2025.09** — Claude Code 2.0 — 引入 Checkpoints（安全回滚机制）、原生 VS Code 扩展、Terminal v2.0 UX 改进，SDK 更名为 Claude Agent SDK。([Anthropic Blog](https://www.anthropic.com/news/enabling-claude-code-to-work-more-autonomously))
5. **2025.10** — v2.1 — 引入 Hooks 和 Skills 系统、Skills 热重载、Session Teleportation（会话迁移）。([AI Wiki: Claude Code](https://aiwiki.ai/wiki/claude_code/revisions/2))
6. **2025.12** — Opus 4.5 支持 — Claude Code 可选最强大的 Opus 4.5 模型，用于处理最复杂的编程任务。([Build with Claude Code](https://build-with-claude-code.flagship.cc/reference/claude/history))
7. **2026.05** — Claude Code Analytics API — 组织可通过 API 获取每日聚合使用指标，包括生产力指标、工具使用统计和成本数据。([Anthropic Console](https://console.anthropic.com/docs/en/release-notes/overview))

**技术演进要点：** 从研究预览的终端 CLI 工具，快速迭代为跨平台（终端 + VS Code + JetBrains）的 Agentic 编程环境。核心演进方向是"自主性递增"：从手动确认每步操作到 Checkpoints 安全网下的自主多步执行，从单会话到 Session Teleportation 的跨会话连续工作，从固定工具集到 Hooks/Skills 的可扩展架构。

### TRAE IDE（字节跳动）

**定位：** 字节跳动推出的 AI 原生 IDE，从 AI 辅助编码助手升级为多智能体自主开发平台。

#### 关键版本时间线

1. **2025.01.19** — TRAE 内测版发布 — 首次公开，提供 AI 代码生成和多模态交互功能。([技术栈](https://jishuzhan.net/article/1991434995093798914))
2. **2025.01.20** — TRAE Beta 版 — 开放 macOS 测试，支持 Builder 模式（多文件项目生成）。([技术栈](https://jishuzhan.net/article/1991434995093798914))
3. **2025.04** — v1.3.x 系列更新 — 支持自定义 Agent 头像、配置扩展市场源、稳定性优化。([TRAE Docs](https://docs.trae.ai/ide/changelog?_lang=en))
4. **2025.05** — v2.0 — 推出 Solo 全自动开发模式，支持 Windows/Linux 平台，从 AI 辅助升级为 AI 主导的全流程开发。([CSDN](https://blog.csdn.net/youngerwang/article/details/155101475))
5. **2025.07** — v2.0.0 重大升级 — SOLO 模式正式上线中国版，AI 自动规划并执行从需求理解到测试预览的全流程；支持多智能体协作。([CSDN](https://blog.csdn.net/youngerwang/article/details/155101475))
6. **2025.11** — v3.0 — 进一步增强 Agent 2.0 架构，去掉 Proposal 流程，让模型结合历史上下文直接驱动；引入 Search Codebase Tool。([Wesee Club](https://wesee.club/usr/uploads/2025/11/3433991863.pdf))
7. **2025.12** — SOLO 模式登陆中国版 — 完全免费策略，支持超长上下文窗口，多智能体协作开发。([掘金](https://juejin.cn/post/7584730308751851570))

**技术演进要点：** 架构经历了从"Proposal 驱动"到"Agent 2.0 直接驱动"的关键转变——在 Agent 1.0 中，模型先生成方案（Proposal）经用户确认后执行；Agent 2.0 去掉了这一中间步骤，给予 LLM 更大自主权，让其主动理解需求、感知环境并驱动工具执行。同时从固定 Code RAG 流程演进到引入 Search Codebase Tool 的动态代码检索。

### Codex / OpenAI Codex CLI（OpenAI）

**定位：** 从早期的代码生成 API 演变为开源终端编程智能体 + 云端软件工程 Agent。

#### 关键版本时间线

1. **2021.08** — OpenAI Codex API 发布 — 基于 GPT-3 微调的代码生成模型，是 GitHub Copilot 的早期底层模型。([OpenAI Blog](https://openai.com/blog/openai-codex/))
2. **2023.03** — Codex 模型停用 — OpenAI 逐步将 Codex 功能整合至 ChatGPT 和 GPT-4 中，Codex API 正式退役。([OpenAI Blog](https://openai.com/blog/openai-codex/))
3. **2025.04.16** — Codex CLI 开源发布 — 以 Apache 2.0 协议在 GitHub 开源，基于 o4-mini 微调的 codex-mini-latest 模型，支持本地终端中自主读取、修改和执行代码。([OpenAI Blog](https://openai.com/index/introducing-codex/))
4. **2025.04.16** — 100 万美元开源激励计划 — OpenAI 同步推出 100 万美元基金支持使用 Codex CLI 的开源项目。([OpenAI Blog](https://openai.com/index/introducing-o3-and-o4-mini/))
5. **2025.05.16** — 云端 Codex 智能体发布 — 推出 Web 版和 GitHub 集成版，可在 ChatGPT 移动端使用。([CSDN](https://blog.csdn.net/zsh_1314520/article/details/160104244))
6. **2025.09** — GPT-5-Codex 发布 — 专门针对 Codex Agent 环境训练的模型快照，支持通过 API Key 调用。([OpenAI Blog](https://openai.com/index/introducing-upgrades-to-codex/))
7. **2026.04** — Codex CLI v2 重构 — 围绕 Agentic 编程工作流重新构建，支持图片附加/分享、改进的沙箱执行和多步任务处理。([OpenAI Blog](https://openai.com/index/introducing-upgrades-to-codex/))

**技术演进要点：** 经历了"代码模型 API -> 停用整合 -> 全新开源 Agent"的三段式演进。2025 年的 Codex CLI 与 2021 年的 Codex 模型本质上是两个不同产品——新版本是完整的 Agentic 编程工具，采用沙箱执行 + 强化学习训练策略，模型专门针对 Agent 工具调用和循环执行优化。

### Bolt.new（StackBlitz）

**定位：** 基于浏览器的全栈 AI 应用生成器，从文本描述到可运行应用一键完成。

#### 关键版本时间线

1. **2024.10.03** — Bolt.new 正式上线 — 基于 StackBlitz 七年 WebContainers 技术积累 + Claude API，发布当天 ARR 达 6 万美元。([AI Wiki](https://aiwiki.ai/wiki/bolt_new))
2. **2024.11** — v1 迭代 — 60 天内 ARR 突破 2000 万美元，首周用户超 100 万。([OpenAI Tools Hub](https://www.openaitoolshub.org/ai-product-research/bolt-new))
3. **2025.01** — 完成 1.055 亿美元 B 轮融资 — 由 Emergence Capital 和 GV 领投，估值约 7 亿美元。([AI Wiki: Bolt.new](https://aiwiki.ai/wiki/bolt_new/revisions/4))
4. **2025 上半年** — Bolt V2 发布 — 默认切换至 Claude Agent，大幅提升多步骤代码生成质量。([Taskade](https://www.taskade.com/compare/free-bolt-alternative))
5. **2025 上半年** — Bolt Cloud 上线 — 集成自定义域名和托管服务，后端集成 Supabase。([Bolt.new Release Notes](https://support.bolt.new/release-notes))
6. **2026.04** — Bolt for Teams 发布 — 面向团队协作的版本，支持多人共同编辑 AI 生成的项目。([Taskade](https://www.taskade.com/compare/free-bolt-alternative))

**技术演进要点：** 核心竞争力在于 WebContainers 技术——在浏览器中模拟完整 Linux 用户空间，无需本地环境配置即可运行 Node.js 全栈应用。从 v1 的单次生成到 V2 的 Claude Agent 驱动的迭代式生成，再到 Bolt Cloud 的"生成即部署"一体化，形成了"描述 -> 生成 -> 运行 -> 部署"的完整闭环。

### Lovable（Lovable）

**定位：** 从开源 CLI 工具发展为面向非技术用户的"氛围编程"全栈应用构建平台。

#### 关键版本时间线

1. **2023 中** — GPT Engineer 开源项目发布 — 成为 2023 年 GitHub 增长最快的仓库之一，演示了用 LLM 自主编写应用的可行性。([GitHub](https://github.com/gpt-engineer-org/gpt-engineer))
2. **2023 下半年** — GPT Engineer 商业化平台上线 — 推出 gptengineer.app Web 平台。([Lovable](https://lovable.dev/gpt-engineer))
3. **2024.11/12** — 正式更名为 Lovable — 品牌重命名反映从开发者工具到"人人可用"的战略转变。([Lovable](https://lovable.dev/gpt-engineer))
4. **2025.01** — 2 个月达成 1000 万美元 ARR — 成为欧洲史上最快达到此里程碑的初创公司。([Lovable Blog](https://lovable.dev/blog/2025-01-29-zero-to-10m-arr-in-2-months))
5. **2025 下半年** — ARR 突破 4 亿美元 — 仅约 100 名员工，8 个月内从重命名到 4 亿美元 ARR。([nrich.io](https://nrich.io/challenger-brand-gtm-library/lovable))

**技术演进要点：** 从命令行单文件代码生成（gpt-engineer CLI）到 Web 端全栈应用生成，再到多模型支持的全平台构建器（Lovable）。提出"氛围编程"（Vibe Coding）理念，将技术细节完全隐藏，用户只需描述意图即可获得可运行的全栈应用。核心壁垒在于产品增长飞轮——开源社区积累 + PLG 策略。

### Windsurf（Codeium -> Cognition Labs）

**定位：** 首创 Copilot + Agent 融合范式的 AI 原生 IDE，以 Cascade 流式交互为核心。

#### 关键版本时间线

1. **2022** — Codeium 成立 — 最初定位为 AI 代码补全插件，提供免费/低价的自动补全服务。([AI Wiki](https://aiwiki.ai/wiki/codeium))
2. **2024.08** — Codeium 达到独角兽状态 — 估值 12.5 亿美元，活跃开发者超 70 万。([AI Wiki](https://aiwiki.ai/wiki/codeium))
3. **2024.11.13** — Windsurf Editor 正式发布 — 基于 VS Code 的 AI 原生 IDE，核心是 Cascade（流式 Agent）、Supercomplete（意图预测）和 Command（大范围文件修改）。([Windsurf Blog](https://windsurf.com/blog/windsurf-launch))
4. **2025.04** — 公司更名为 Windsurf — "工具成为了公司"。([YesPress](https://yespress.io/windsurf))
5. **2025.08** — Google 授权核心技术 — Google 以约 24 亿美元授权 Windsurf 核心技术并聘用多名核心领导。([Hivebook Wiki](https://hivebook.wiki/wiki/windsurf-cognition-s-ai-native-code-editor-with-cascade-agent))
6. **2025.12** — Cognition Labs 收购 Windsurf — 收购价格约 2.5 亿美元，Windsurf 约 ARR 8200 万美元。([Hivebook Wiki](https://hivebook.wiki/wiki/windsurf-cognition-s-ai-native-code-editor-with-cascade-agent))
7. **2026.04** — Windsurf 2.0 发布 — Agent Command Center、Devin in Windsurf 集成、SWE-1.6 模型（最高 950 tok/s）。([技术栈](https://jishuzhan.net/article/2047841697632157698))

**技术演进要点：** Cascade 是核心创新——它不是简单的 Chat，而是一种"流"（Flow）范式，AI 实时感知开发者的编辑操作和项目状态变化，在 Copilot（协作式）和 Agent（自主式）之间无缝切换。Windsurf 的命运跌宕（OpenAI 收购失败 -> Google 授权 -> Cognition 收购）使其技术路线经历了从独立产品到 Cognition/Devin 生态一部分的转变。

### Devin（Cognition Labs）

**定位：** 首个"AI 软件工程师"，从全自主编程 Agent 定位转向人机协作的代码审查工具。

#### 关键版本时间线

1. **2024.03.12** — Devin 首次发布 — Cognition Labs 宣布"世界首个 AI 软件工程师"，配备独立 Shell、代码编辑器和浏览器，引发巨大关注和争议。([Cognition AI Blog](https://www.cognition.ai/blog/introducing-devin))
2. **2024.12** — Devin GA — 正式商用，定价 500 美元/月（工程团队版）。([AI Wiki](https://aiwiki.ai/wiki/devin))
3. **2025.04** — Devin 2.0 发布 — 价格大幅降至 20 美元/月起步，性能提升 83%，增加人机协作功能和 Devin Review 代码审查工具。([SiliconAngle](https://siliconangle.com/2025/04/03/cognition-ai-launches-revamped-coding-assistant-devin-2-0-much-lower-starting-price/))
4. **2025.07** — 收购 Windsurf — 以约 2.5 亿美元收购。([AI Wiki: Devin](https://aiwiki.ai/wiki/devin/revisions/5))
5. **2025.09** — 新一轮融资 4 亿美元 — 估值达 102 亿美元。([AI Wiki: Devin](https://aiwiki.ai/wiki/devin/revisions/5))
6. **2026.04** — Windsurf 2.0 + Devin in Windsurf — 将 Devin 的 Agent 能力集成到 Windsurf IDE 中。([技术栈](https://jishuzhan.net/article/2047841697632157698))

**技术演进要点：** Devin 的定位经历了显著转变——2024 年发布时宣称"取代工程师"的全自主 Agent，2025 年转向"AI 编程助手"和"代码审查工具"（Devin Review），Scott Wu 在 2026 年公开表示"AI 不会取代人类"。技术层面，Devin 始终运行在独立沙箱虚拟机中，核心优势在于长期推理和规划能力。收购 Windsurf 后形成了"云端自主 Agent + 本地 IDE 协作"的双形态产品矩阵。

### Amazon Q Developer（Amazon）

**定位：** 从代码补全工具发展为深度绑定 AWS 生态的云原生 AI 编程智能体平台。

#### 关键版本时间线

1. **2022 中** — CodeWhisperer 预览版 — AWS 推出的 AI 代码补全工具，支持安全扫描和参考追踪。([AITOCore](https://aitocore.com/en/tool/amazon-codewhisperer))
2. **2023.04** — CodeWhisperer GA — 推出免费个人版和企业版。([AITOCore](https://aitocore.com/en/tool/amazon-codewhisperer))
3. **2023.11** — re:Invent 2023 发布 Amazon Q — CodeWhisperer 整合至 Amazon Q，支持 Java 版本自动升级等代码转换功能。([AI Wiki](https://aiwiki.ai/wiki/amazon_q))
4. **2024.04.30** — 正式更名为 Amazon Q Developer — CodeWhisperer 品牌退役。([AITOCore](https://aitocore.com/en/tool/amazon-codewhisperer))
5. **2024.10** — Inline Chat 发布 — 在 VS Code 和 JetBrains 编辑器中直接发起对话并内联修改代码。([AWS Blog](https://aws.amazon.com/blogs/devops/amazon-q-developer-inline-chat/))
6. **2024.12** — re:Invent 2024 — Q Developer Agent 能力 — 支持自动生成文档、代码审查和单元测试。([AWS Blog](https://aws.amazon.com/blogs/aws/new-amazon-q-developer-agent-capabilities-include-generating-documentation-code-reviews-and-unit-tests/))
7. **2025.07** — CLI 自定义 Agent — Q Developer CLI 支持用户创建自定义 Agent。([AWS Blog](https://aws.amazon.com/fr/about-aws/whats-new/2025/07/amazon-q-developer-cli-custom-agents/))
8. **2025.12** — re:Invent 2025 — 三款前沿 AI Agent — Kiro 自主 Agent、Amazon Security Agent、新一代 Q Developer Agent，支持数小时至数天的连续自主工作。([CSDN](https://blog.csdn.net/GZZN2019/article/details/155523805))

**技术演进要点：** 从单一代码补全（CodeWhisperer）到覆盖全生命周期的 AI 助手（Amazon Q Developer），再到多 Agent 协作的云原生开发平台。核心差异化在于与 AWS 生态的深度绑定——IaC、Lambda、boto3 SDK、CloudWatch 等 AWS 服务的代码生成和运维自动化。2025 年底推出 Bedrock AgentCore 框架，支持企业构建自定义 Agent。

### CodeBuddy（腾讯云）

**定位：** 腾讯云推出的覆盖插件/IDE/CLI 三种形态的 AI 编程工具，聚焦软件工程全生命周期。

#### 关键版本时间线

1. **2023 初** — 项目启动 — 腾讯内部两个团队并行开发，从内部工具孵化。([DoNews](https://www.donews.com/news/detail/4/6453537.html))
2. **2024.01** — VS Code 插件 v1.6.0 — 基于原生交互的代码助手对话能力基座，支持单元测试生成和产品新手引导。([CodeBuddy Docs](https://copilot.tencent.com/docs/plugin/%E4%BA%A7%E5%93%81%E5%8A%A8%E6%80%81/VS%20Code%20%E6%8F%92%E4%BB%B6%E6%9B%B4%E6%96%B0%E8%AE%B0%E5%BD%95))
3. **2024.05** — CodeBuddy 正式对外发布 — Craft 模式支持多文件项目生成，是国内首个支持 MCP 的代码助手。([DoNews](https://www.donews.com/news/detail/4/6453537.html))
4. **2025.07** — CodeBuddy IDE 内测 + CodeBuddy Code CLI 发布 — 独立 IDE 产品主打"对话即编程"，形成插件/IDE/CLI 三种形态。([CSDN](https://blog.csdn.net/csdnnews/article/details/151369645))
5. **2026.05** — v4.9.9 — 优化 Remote SSH 连接稳定性，优化会话消息读写性能与可靠性。([CodeBuddy Docs](https://copilot.tencent.com/docs/ide/release-notes/release-notes))

**技术演进要点：** 从 VS Code 插件的单点工具，发展为覆盖插件（嵌入传统 IDE）、独立 IDE（对话即编程）和 CLI（终端场景）三种形态的全栈编程智能体。Craft 模式是国内最早的 Agent 式编程功能之一，2024 年即支持 MCP 协议。产品定位从"代码助手"演进为"软件工程全生命周期平台"。

### 通义灵码 / Qoder（阿里巴巴）

**定位：** 基于通义千问大模型的智能编码工具，从 IDE 插件升级为 Agent First 工作台。

#### 关键版本时间线

1. **2023.10** — 通义灵码首次发布 — 在阿里云云栖大会上亮相，提供代码续写、自然语言生成代码、单元测试生成等功能。([阿里云开发者](https://developer.aliyun.com/article/1570633))
2. **2024.05** — 底层模型升级至 CodeQwen1.5 — 登顶 BigCode 模型排行榜，掌握 200+ 编程语言。([阿里云开发者](https://developer.aliyun.com/article/1505004))
3. **2024.12** — 通义灵码 2.0 发布 — 新增"AI 程序员"，具备多文件代码修改和使用工具的能力，从代码补全到 Agentic AI 的关键跃迁。([阿里云开发者](https://developer.aliyun.com/article/1663414))
4. **2025.08** — Qoder 1.0 发布 — 从"通义灵码"升级为"Qoder"，定位从 AI IDE 进阶为"智能体自主开发工作台"。([什么值得买](https://post.m.smzdm.com/p/ak844o38/))
5. **2026.05.20** — Qoder CN v1.0.0 — Quest 从 IDE 内模式升级为独立窗口，成为 Agent First 工作范式的指挥台，支持多个 Workspace 同时运行不同 Agent 任务。([阿里云帮助中心](https://help.aliyun.com/zh/lingma/product-overview/dynamics-and-announcements))

**技术演进要点：** 演进分为三个阶段——第一阶段是 IDE 内的代码补全和问答（2023-2024.11），第二阶段是 IDE 内的智能体自主处理多文件任务（2024.12 通义灵码 2.0），第三阶段是跳出 IDE 的多智能体自主研发平台（2025.08 Qoder）。底层模型从 CodeQwen1.5 -> Qwen2.5 Coder -> Qwen3-Coder 持续演进，每代模型都针对代码场景专门优化。

### 百度秒哒（百度）

**定位：** 面向非程序员的多智能体协作无代码应用开发平台，一句话生成生产级应用。

#### 关键版本时间线

1. **2024.11.12** — 秒哒首次发布 — 李彦宏在百度世界 2024 大会上发布，定位"不需要懂代码就能生成软件应用"，超 5000 家企业排队测试。([新华网](https://www.xinhuanet.com/tech/20241112/041eaddb008049fdb7a9b93d7713c4f1/c.html))
2. **2025.03.24** — 正式全量上线 — 向所有用户开放使用。([搜狐](https://m.sohu.com/a/957612252_122543251/))
3. **2025.11.13** — 秒哒 2.0 发布 — 实现"全栈应用一键生成"和"一站式开发与分发"，累计生成 40 万+应用，服务超千万用户。([搜狐](https://m.sohu.com/a/957612252_122543251/))
4. **2025.11** — 海外版 MeDo 发布 — 同步亮相并登顶全球新产品榜单。([AI Product Hub](https://aiproducthub.cn/sites/miaoda.html))
5. **2025.12** — 7 大功能升级 — 支持生成微信原生小程序（全球首个）、代码可视化、深度分析等。([秒哒社区](https://www.miaoda.cn/community/questions/10010000000001538))

**技术演进要点：** 秒哒的核心技术是"多智能体协作"——不同于传统低代码平台的拖拽式开发，秒哒通过多个专项智能体（需求理解、UI 设计、前端生成、后端生成、数据库设计、部署等）的协作完成应用构建。从 1.0 的展示型 H5 到 2.0 的"全栈应用一键生成"，关键突破在于生成的应用达到了"生产级"可用状态。81% 用户为非程序员，体现了其"降低开发门槛"的产品定位。

#### 编程智能体行业演进趋势

| 维度 | 2021–2023 | 2024 | 2025 | 2026 |
|------|-----------|------|------|------|
| **核心形态** | 代码补全插件 | 对话式助手 + 全栈生成器 | Agent 模式 IDE + 自主编程 | 多智能体协作平台 |
| **交互范式** | 行内补全（Ghost Text） | Chat 对话 | Agent 自主执行 + 人工确认 | 多 Agent 并行 + 后台异步 |
| **模型策略** | 单一模型 | 多模型支持 | 自研专用模型 + 多模型 | Agent 专用训练（RL on code） |
| **执行环境** | 无 | 浏览器沙箱（Bolt） | 本地沙箱 + 云端 VM | Git Worktrees 隔离 + 云端异步 |
| **目标用户** | 专业开发者 | 开发者 + 非技术用户 | 全栈覆盖 | 组织级/企业级部署 |

## 4. 办公智能体

办公智能体是 LLM Agent 技术从编程领域向通用办公场景的延伸。与编程智能体相比，办公智能体面对的任务更加多样化（文档处理、日程管理、数据分析、邮件通信等），对工具集成和流程自动化的要求更高。本章覆盖 6 款产品。

### TRAE WORK（字节跳动）

**定位：** 从 AI 原生 IDE 演进而来的全员 AI 办公与智能体协作平台，支持 Work/Code/Design 三模式。

#### 关键版本时间线

1. **2025.01** — TRAE v1.0 国际版发布 — 面向海外开发者推出 AI 原生 IDE，集成 GPT-4o 和 Claude 3.5 Sonnet，提供 Chat + Builder 双模式。([AI Wiki](https://aiwiki.ai/wiki/trae))
2. **2025.03** — TRAE 国内版正式发布 — 定位"国内首个 AI 原生 IDE"，内置豆包 1.5-Pro + DeepSeek R1/V3 模型。([CSDN](https://blog.csdn.net/youngerwang/article/details/155101475))
3. **2025.05** — 国际版付费订阅上线 — Pro 版 $10/月，月活用户达 100 万，累计生成代码超 60 亿行。([AI Wiki](https://aiwiki.ai/wiki/trae))
4. **2025.07** — TRAE 2.0 + SOLO 模式预览 — SOLO 模式实现全自主软件工程流水线，新增 MCP 市场、语音交互、Cue 多行补全。([AI Wiki](https://aiwiki.ai/wiki/trae))
5. **2025.11** — SOLO 模式 GA（正式可用）— AI 可独立完成端到端开发任务，具备编辑器、浏览器、终端、文档等工具调度能力。([TRAE Blog](https://www.trae.ai/blog/product_solo_1112))
6. **2025.12** — TRAE 年度产品报告 — 注册用户 600 万，覆盖近 200 个国家和地区。([36Kr](https://eu.36kr.com/zh/p/3887715461003777))
7. **2026.03** — SOLO 独立桌面端 + 网页端上线 — 从 IDE 内拆出为独立产品，成为 TRAE Work 的前身。([AI Product Hub](https://aiproducthub.cn/sites/trae-work.html))
8. **2026.05** — TRAE Work 与飞书打通 — 完成与飞书的深度集成，支持飞书 CLI 接入，可操作飞书 IM、文档、日历、多维表格等。([TRAE Forum](https://forum.trae.cn/t/topic/17114))
9. **2026.06** — TRAE Work 正式品牌升级 — 明确 Work/Code/Design 三模式定位，引入 Skills 技能系统、MCP 协议深度集成、Task 工具（定时任务调度）。([CSDN](https://blog.csdn.net/weixin_73092597/article/details/161846385))

**技术演进要点：** 从 AI 辅助编码（Chat/Builder）到全自主开发（SOLO），再到全员办公平台（TRAE Work），完成了从"开发工具"到"通用智能体平台"的三级跳。核心架构基于 VS Code fork，采用 JIT 上下文分析策略。MCP（Model Context Protocol）是关键技术支柱，通过标准化协议让 AI 调用外部工具（数据库、浏览器、飞书 API 等），配合 Skills 技能系统实现工作流封装与跨场景自动化。模型策略从依赖海外模型逐步转向豆包 + DeepSeek 国产模型双引擎。

### Microsoft 365 Copilot（Microsoft）

**定位：** 深度集成 Microsoft 365 全家桶的 AI 助手，从辅助工具演进为企业级智能体编排平台。

#### 关键版本时间线

1. **2023.03** — 首次发布 — CEO Satya Nadella 发布，集成 GPT-4 + Microsoft Graph，覆盖 Word/Excel/PowerPoint/Outlook/Teams。([AI Wiki](https://aiwiki.ai/wiki/microsoft_365_copilot/revisions/5))
2. **2023.11** — 正式商用（GA）— $30/用户/月附加许可；同时发布 Copilot Studio 低代码平台，支持企业构建自定义 AI 智能体。([AI Wiki](https://aiwiki.ai/wiki/microsoft_365_copilot/revisions/5))
3. **2024.05** — Copilot+ PC 发布 — 推出搭载 NPU 硬件加速的 Copilot+ PC 品类。([Microsoft 365 Roadmap](https://www.microsoft.com/en-us/microsoft-365/roadmap))
4. **2024.09** — Wave 2 更新 — 发布 Copilot Pages（多人 AI 协作画布）、Python in Excel、Copilot Agents GA、PowerPoint Narrative Builder。([Microsoft 365 Blog](https://www.microsoft.com/en-us/microsoft-365/blog/2024/09/16/microsoft-365-copilot-wave-2-pages-python-in-excel-and-agents/))
5. **2025.05** — Build 2025 — 发布 Microsoft 365 Agents SDK（GA）、Multi-Agent Orchestration（多智能体编排）、Copilot Tuning。([Microsoft 365 Blog](https://www.microsoft.com/en-us/microsoft-365/blog/2025/05/19/introducing-microsoft-365-copilot-tuning-multi-agent-orchestration-and-more-from-microsoft-build-2025/))
6. **2025.11** — Ignite 2025 — 提出"Frontier Firm"愿景，发布 Work IQ、Office Agents、Agent 365、Teams Mode。([Microsoft 365 Blog](https://www.microsoft.com/en-us/microsoft-365/blog/2025/11/18/microsoft-ignite-2025-copilot-and-agents-built-to-power-the-frontier-firm/))
7. **2026.03** — Wave 3 发布 — 引入 Copilot Cowork（与 Anthropic 合作，将 Claude Cowork 技术融入 Copilot），Copilot 从"辅助"全面转向"执行型智能体"。([Microsoft 365 Blog](https://www.microsoft.com/en-us/microsoft-365/blog/2026/03/09/powering-frontier-transformation-with-copilot-and-agents/))
8. **2026.04** — Copilot Studio 语音智能体 — 支持构建和部署实时语音智能体。([Microsoft Learn](https://learn.microsoft.com/sr-latn-rs/microsoft-copilot-studio/whats-new))

**技术演进要点：** 底层模型从 GPT-4 Turbo（2023）到 GPT-4o（2024）再到 GPT-5 系列（2025-2026），并引入 Anthropic Claude 作为多模型路由的组成部分（Wave 3）。架构从"单轮对话辅助"到"多人协作画布"（Copilot Pages），再到"多智能体编排"（Multi-Agent Orchestration + Agents SDK），最终演进为"执行型 AI"（Copilot Cowork + Agent 365 控制平面），完成了从工具到平台到操作系统的三级跃迁。Microsoft Graph 作为数据骨干贯穿始终，通过混合检索连接组织数据。

### Notion AI（Notion）

**定位：** 从 AI 写作助手演进为内嵌于知识工作空间的智能体平台，让 AI 从"建议"走向"执行"。

#### 关键版本时间线

1. **2022.12** — Notion AI 私有 Alpha — 获得早期 GPT-4 访问权限，开始构建 AI 功能原型。([Notion Blog](https://www.notion.com/blog/behind-the-scenes-notion-ai))
2. **2023.02** — Notion AI 正式上线 — 作为附加功能推出，支持文本生成、摘要、翻译、润色等写作辅助，定价 $10/月。([AI Wiki](https://aiwiki.ai/wiki/notion_ai/revisions/1))
3. **2023.11** — Q&A 功能 Beta — 在工作区知识库上构建检索层（Embedding + 混合检索），用户可直接提问获取跨页面答案。([Notion Blog](https://www.notion.com/blog/introducing-q-and-a))
4. **2024.02** — AI 默认开启 + 涨价 — Notion AI 默认启用，Plus 计划从 $8 涨至 $10/月。([PricingSaaS](https://share.pricingsaas.com/diffs/notion-20240215.html))
5. **2025.09** — Notion 3.0 正式发布 — Personal Agent 上线，AI 可在 Notion 内执行超过 20 分钟的连续操作，标志 AI 从"建议"到"执行"的质变。([Atomica](https://atomica.site/fr/releases/2025-09-18))
6. **2026.02** — Custom Agents 公测 — 用户可创建自主运行的自定义智能体（无需用户触发即可后台执行任务）。([Notion](https://notion.notion.site/Custom-Agents-Community-Launch-Guide-2b1efdeead0580fd980fcb80fb9d1c7e))
7. **2026.05** — Gmail 客户端关闭 — 因 Custom Agent 已能自动化处理绝大多数收件箱工作，Notion 于 5 月 15 日关闭独立 Gmail 客户端。([NextGen Tech Insider](https://www.thenextgentechinsider.com/posts/notion-pulls-gmail-client-as-ai-agents-automate-inboxes))

**技术演进要点：** 从 OpenAI GPT 系列单模型驱动扩展到 Anthropic Claude 等多模型组合，AI Harness（围绕大模型构建的系统层）约每六个月重写一次，经历了 3-4 次完整重构才在 2025 年 9 月交付可用的通用 Agent。核心技术从简单文本生成到混合检索的 Q&A 到多步骤动作编排再到后台自主运行的 Custom Agent，逐步实现从"用户驱动"到"Agent 自主"的范式转变。

### Kimi Work（月之暗面 / Moonshot AI）

**定位：** 面向知识工作者的通用型桌面本地 Agent，在本地电脑上自主完成复杂办公任务。

#### 关键版本时间线

1. **2025.03** — Kimi 智能助手上线 Agent 模式 — Kimi 对话产品中引入 Agent 模式，支持多步骤任务执行。([Kimi Help](https://www.kimi.com/zh-cn/help/agent/agent-overview))
2. **2026.04** — Kimi K2.6 发布 — 主打编程和 Agent 集群能力，单次任务最高可调度 300 个专业化子代理并行协作。([Kimi K2 Blog](https://kimi-k2.org/zh/blog/24-kimi-k2-6-release))
3. **2026.06** — Kimi Work 正式发布（公测）— 定位"通用型本地 Agent"。核心能力：自然语言任务拆解、并行执行、浏览器操控、文件读写、文档/表格/PPT 生成、金融数据直连。所有操作在本地完成、数据不出设备。([Biyapay](https://news.biyapay.com/news/analysis/4102?topicType=2))
4. **2026.06** — Kimi K2.7 Code 发布 — 编程专用模型，在基准测试上较 K2.6 进一步提升。([网易](http://m.163.com/dy/article/L0MKGNEB0550ANUU.html))

**技术演进要点：** 从云端对话助手（Kimi Chat）到桌面本地 Agent（Kimi Work），核心转变在于"数据不出设备"的隐私优先策略。Kimi K2.6 的 Agent 集群架构是其技术亮点：单次任务可调度 300 个专业化子代理并行协作，配合 Cron 调度器实现定时任务自动化，代表了从"单 Agent"到"Agent 集群"的规模化方向。

### MiniMax Agent / 海螺 AI（MiniMax / 稀宇科技）

**定位：** 从 AI 视频生成平台演进为集通用智能体、视频创作 Agent 和开源模型于一体的 AI 平台。

#### 关键版本时间线

1. **2024.08** — abab-video-1 模型发布 — MiniMax 首款 AI 高清视频生成模型，支持最高 720p/25fps/6 秒视频生成。([掘金](https://juejin.cn/post/7451789046274785330))
2. **2024.09** — 海螺 AI 平台正式推出 — 上线首月月访问量大涨 860%，全球月访问量超越 OpenAI Sora、Pika 等竞品。([公课网](https://gongke.net/tools/hailuoai-video))
3. **2025.06** — MiniMax Agent 超级智能体发布 — 定位"长程复杂任务"处理。核心能力：编程、多模态理解与生成、MCP 无缝集成（输入框 @ 调用工具）、复杂任务分解与端到端执行。内部试用期间已成为 50%+ 员工的日常工具。([太平洋电脑网](https://g.pconline.com.cn/ai/product/368.html))
4. **2025.10** — M2 开源模型发布 — 专为智能体和代码任务设计的模型，MoE + Linear Attention 技术架构，价格仅 Claude 的 1/10。([腾讯新闻](https://view.inews.qq.com/a/20251030A02GZF00))

**技术演进要点：** 从视频生成（abab-video-1）到通用智能体（MiniMax Agent），MiniMax 的技术栈实现了从单一模态到多模态融合的跨越。自研 MoE + Linear Attention 架构是底层技术核心。MiniMax Agent 的 MCP 集成方案采用了极简交互设计（输入框 @ 即调用），配合复杂任务分解能力实现了"长程任务端到端执行"的 Agent 体验。全球用户突破 2.36 亿。

### ZCode（智谱 AI）

**定位：** 轻量级 AI 协同编程桌面工具，通过统一可视化界面整合多个主流 Agent 编程工具。

#### 关键版本时间线

1. **2025.12** — ZCode 首次发布（Alpha 测试）— 12 月 26 日正式发布，支持 Mac 和 Windows 系统。核心功能：深度整合 Claude Code、OpenAI Codex、Google Gemini 三款主流 Agent 编程工具，通过一个 API Key 即可丝滑切换多模型。内置"思考模式"（Agent 自我分析与修正）、可视化代码编辑环境、API Key 加密管理中心。([IT之家](https://www.ithome.com/0/908/179.htm))

**技术演进要点：** ZCode 的核心创新在于"Agent 聚合器"定位——不是自研模型，而是为 Claude Code、Codex、Gemini 等 CLI 形态的 Agent 编程工具提供统一的可视化桌面入口，解决命令行工具操作门槛高的问题。通过内置 API Key 管理中心实现多模型无缝切换，配合"思考模式"提升代码质量。作为智谱 AI 产品矩阵的一部分，ZCode 补全了智谱在编程工具链的布局，但 Alpha 阶段功能尚在早期迭代中。

## 5. 跨产品对比分析与趋势

### 5.1 功能矩阵对比

#### 通用对话 Agent 功能矩阵

| 功能 | ChatGPT | Claude | Gemini | 豆包 | Kimi | DeepSeek | 元宝 | MiniMax |
|------|----------|--------|--------|------|------|----------|------|---------|
| 多模态输入 | 图文音视频 | 图文 | 图文音视频 | 图文音视频 | 图文 | 文本 | 图文音视频 | 图文音视频 |
| 实时语音 | GPT-4o | 第三方 | Gemini 2.0 | Real-Time-Voice | 否 | 否 | 否 | Speech-02 |
| 超长上下文 | 1M (GPT-4.1) | 200K | 1M (1.5 Pro) | 未公开 | 200 万字 | 1M (V4) | 256K (Hy3) | 4M (MiniMax-01) |
| 推理模型 | o3/o4 系列 | Extended Thinking | 2.5/3 Thinking | 否 | K1.5 long-CoT | R1 系列 | T1/Hy3 | M1/M2 |
| Plugin/工具调用 | Plugin + GPTs | Computer Use | Extensions | Coze/Agent | Agent 模式 | FC | Agent | MCP |
| 视频生成 | Sora | 否 | Veo | Seedance | 否 | Janus | 混元视频 | Hailuo |
| 开源 | 否 | 否 | 部分 | 否 | K2 起 | 全面 | 否 | 01 起 |

#### 编程智能体功能矩阵

| 功能 | GitHub Copilot | Cursor | Claude Code | TRAE IDE | Codex CLI | Bolt.new | Devin |
|------|----------------|--------|-------------|----------|-----------|----------|-------|
| 产品形态 | IDE 插件 + 云端 | AI 原生 IDE | CLI + IDE 插件 | AI 原生 IDE | CLI + 云端 | Web 浏览器 | 云端 VM + IDE |
| Agent 模式 | 2025.02 | 2024.11 | 2025.02 | 2025.05 (SOLO) | 2025.04 | 2025 (V2) | 2024.03 |
| 多智能体 | 否 | 2025.10 (8) | 否 | 2025.07 | 否 | 否 | 否 |
| 后台异步 | 2025.05 | 2025.05 | 否 | 否 | 2025.05 | 否 | 是 |
| 沙箱执行 | GitHub Actions | Git Worktrees | 本地 Shell | 本地 Shell | 沙箱 | WebContainers | 云端 VM |
| 多模型支持 | GPT/Claude/Gemini | 多模型 | Claude 系列 | 豆包/DS/多模型 | OpenAI 系列 | Claude Agent | 自研 |
| 定价（月） | $10-$39 | $20 | $20-$200 | 免费 | 免费(开源) | $20+ | $20-$500 |

#### 办公智能体功能矩阵

| 功能 | TRAE Work | M365 Copilot | Notion AI | Kimi Work | MiniMax Agent | ZCode |
|------|-----------|-------------|-----------|-----------|--------------|-------|
| 文档生成 | 是 | Word/PPT/Excel | Notion 页面 | 文档/PPT/表格 | PPT | 代码文件 |
| 多应用集成 | 飞书生态 | M365 全家桶 | Slack/GCalendar | 本地应用 | MCP 生态 | IDE 工具 |
| Agent 自主执行 | SOLO 模式 | Agent 365 | Custom Agents | 本地 Agent | 长程 Agent | 否 |
| 定时任务 | Task 工具 | Power Automate | 后台 Agent | Cron 调度器 | 否 | 否 |
| 数据隐私 | 企业版 | 企业级 | 工作区权限 | 本地执行 | 云端 | 本地 API Key |

### 5.2 技术演进路径总结

通过对 27 款产品的梳理，LLM Agent 产品的技术演进呈现出清晰的四阶段路径：

> **[图表说明：LLM Agent 产品技术演进四阶段路径]**
> 阶段一（2021-2022）代码补全 --> 阶段二（2023）对话式助手 --> 阶段三（2024-2025）Agent 模式 --> 阶段四（2025-2026）多Agent协作

**阶段一：代码补全（2021–2022）。** 以 GitHub Copilot（2021.06）和 OpenAI Codex API（2021.08）为代表，核心形态是 IDE 内的行内代码补全（Ghost Text）。模型以 GPT-3 微调为主，交互范式为"开发者写注释 -> AI 补全代码"，无工具调用和自主执行能力。

**阶段二：对话式助手（2023）。** 以 ChatGPT（2022.11 延续至 2023）和 Claude（2023.03）为代表，核心形态从单行补全扩展为多轮对话。关键技术突破包括 Function Calling（结构化工具调用）、Plugin 生态和上下文窗口扩展（GPT-4 Turbo 128K、Claude 2 100K）。Copilot X 愿景提出全开发生命周期 AI 助手。

**阶段三：Agent 模式（2024–2025）。** 以 Claude Code（2025.02）、Cursor Agent（2024.11）、Copilot Agent Mode（2025.02）、TRAE SOLO（2025.05）为代表，核心突破是 AI 获得自主执行能力——可跨文件读写、执行终端命令、运行测试并迭代修复。沙箱执行（Sandbox）和 Checkpoint 安全网成为标配，模型开始针对 Agent 环境进行强化学习训练。

**阶段四：多智能体协作（2025–2026）。** 以 Cursor 2.0（8 个并行智能体）、Kimi Work（300 个子代理）、TRAE Work（Skills + MCP + Task）、Microsoft 365 Agents SDK（Multi-Agent Orchestration）为代表，多个专业化智能体在隔离环境中并行处理不同子任务，由编排层协调和汇总结果。后台异步执行、定时任务调度和跨平台工具集成成为新常态。

### 5.3 国际 vs 国内能力差距分析

| 维度 | 国际领先产品 | 国内对标产品 | 差距评估 |
|------|-------------|-------------|---------|
| **基座模型能力** | GPT-5 系列、Claude 4、Gemini 3.5 | 豆包 2.0、DeepSeek V4、Kimi K3、混元 Hy3 | DeepSeek V4 已在开源赛道领先；闭源模型仍有一定差距，但在快速收敛 |
| **Agent 框架成熟度** | Claude Code 2.0（Hooks/Skills/Checkpoints）、Copilot Agent Mode | TRAE IDE SOLO、CodeBuddy、Qoder | 国内产品 Agent 模式上线时间仅晚 3–6 个月，但在工具生态和稳定性上仍有差距 |
| **多智能体协作** | Cursor 2.0（8 并行）、M365 Agents SDK | Kimi Work（300 子代理）、TRAE Work | TRAE Work 和 Kimi Work 在并行规模上已对齐甚至超越，但在企业级编排能力上仍需追赶 |
| **办公生态集成** | Microsoft 365 Copilot（10 亿用户生态）、Notion AI | TRAE Work（飞书）、元宝（腾讯生态） | 国际产品在用户基数和企业渗透率上大幅领先，国内产品借助本土生态快速追赶 |
| **开源生态** | Codex CLI（Apache 2.0）、Open Interpreter | DeepSeek（MIT）、Kimi K2（Apache 2.0）、MiniMax-01 | 国内在开源模型上表现突出（DeepSeek、Kimi K2），但在开源工具链上仍需加强 |
| **商业化成熟度** | GitHub Copilot（1500 万+用户）、Copilot（$30/用户/月） | TRAE IDE（免费）、CodeBuddy（免费） | 国际产品已形成成熟的订阅和商业化体系，国内产品仍以免费策略为主 |
| **非技术用户产品** | Lovable（Vibe Coding）、Bolt.new | 百度秒哒 | 秒哒在微信小程序生成上有独特优势，但 Lovable 的 ARR 增速（4 亿美元）远超国内同类 |

> **关键发现**
>
> **模型层面：** DeepSeek V4（1.6T 参数、MIT 开源）和 Kimi K3（2800 亿参数）的发布表明国内在开源大模型上已具备全球竞争力。DeepSeek 以极低训练成本（V3 仅约 557 万美元）改写了行业对训练效率的认知。
>
> **产品层面：** 国内编程智能体的 Agent 模式上线时间与国际产品差距仅 3–6 个月，但商业化成熟度和企业级功能仍有 1–2 年差距。TRAE IDE 以免费策略和豆包/DeepSeek 双引擎在开发者市场快速渗透（600 万注册用户）。
>
> **办公层面：** Microsoft 365 Copilot 凭借 10 亿级用户基数和企业渗透率占据绝对领先地位。国内 TRAE Work 与飞书的深度集成、Kimi Work 的本地隐私策略是差异化竞争点。

### 5.4 产品演进时间线可视化

> **[图表说明：LLM Agent 产品演进时间线（2021–2026）]**
> 横轴为时间（2021–2026），纵轴按类别分层（通用对话 Agent、编程智能体、办公智能体），气泡大小反映相对市场影响力。悬停可查看详情。共 25 款产品的完整时间线分布。

## 参考文献

### 通用对话 Agent

1. [1] ChatGPT 首发 — OpenAI Blog: https://openai.com/blog/chatgpt
2. [2] ChatGPT Plugins Beta — OpenAI Blog: https://openai.com/index/chatgpt-plugins
3. [3] Function Calling and Other API Updates — OpenAI Blog: https://openai.com/blog/function-calling-and-other-api-updates
4. [4] New Models and Developer Products at DevDay — OpenAI Blog: https://openai.com/index/new-models-and-developer-products-announced-at-devday
5. [5] Introducing the GPT Store — OpenAI Blog: https://openai.com/index/introducing-the-gpt-store
6. [6] Hello GPT-4o — OpenAI Blog: https://openai.com/index/hello-gpt-4o
7. [7] OpenAI Model Release Notes: https://help.openai.com/en/articles/9624314-model-release-notes
8. [8] Introducing o3-mini — OpenAI Blog: https://openai.com/index/o3-mini
9. [9] Introducing o3 — OpenAI Blog: https://openai.com/index/o3
10. [10] GPT-4.1 — OpenAI Blog: https://openai.com/index/gpt-4-1/
11. [11] Claude 2 — Anthropic Blog: https://www.anthropic.com/news/claude-2
12. [12] Claude 3 Family — Anthropic Blog: https://www.anthropic.com/news/claude-3-family
13. [13] Claude 3.5 Sonnet — Anthropic Blog: https://www.anthropic.com/news/claude-3-5-sonnet
14. [14] 3.5 Models and Computer Use — Anthropic Blog: https://www.anthropic.com/news/3-5-models-and-computer-use
15. [15] Claude 4 — Anthropic Blog: https://www.anthropic.com/news/claude-4
16. [16] Claude 4 Opus System Card — Anthropic: https://www-cdn.anthropic.com/6d8a8055020700718b0c49369f60816ba2a7c285.pdf
17. [17] Anthropic Transparency Hub: https://www.anthropic.com/transparency
18. [18] Google Gemini AI — Google Blog: https://blog.google/technology/ai/google-gemini-ai/
19. [19] Gemini 1.5 — Google Blog: https://blog.google/technology/gemini/gemini-1-5/
20. [20] Gemini 1.5 Flash — Google Blog: https://blog.google/products/gemini/gemini-15-flash/
21. [21] Gemini 2.0 Update Dec 2024 — Google Blog: https://blog.google/technology/google-deepmind/google-gemini-ai-update-december-2024/
22. [22] Gemini 2.5 Thinking Model — Google Blog: https://blog.google/technology/google-deepmind/gemini-model-thinking-updates-march-2025/
23. [23] Gemini 3 Flash — AI Wiki: https://aiwiki.ai/wiki/gemini_3_flash
24. [24] Gemini 3.5 / Gemini Omni — 百度百科: https://m.baike.com/wiki/Gemini/7309807008956743706
25. [25] 豆包 1.0 首发上线 — 51CTO 博客: https://blog.51cto.com/u_16213596/14570150
26. [26] 火山方舟 MaaS 平台 — 百度百科: https://m.baike.com/wiki/火山引擎/23312793
27. [27] 豆包大模型正式发布 — 新华网: http://www1.xinhuanet.com/tech/20240515/0cbd896c16e14a398c26f4195a360410/c.html
28. [28] 豆包大模型 1.5 发布 — ICViews: https://www.icviews.cn/semiCommunity/postDetail/8253
29. [29] 豆包大模型 1.8 — 什么值得买: https://post.m.smzdm.com/p/arz2lmwx/
30. [30] 豆包大模型 2.0 发布 — 智能日报: https://m.pcd.com.cn/laptop/202602/110559.html
31. [31] Kimi 官网: https://kimi-zh.com/about.html
32. [32] Kimi K1.5 — arXiv:2501.12599: https://arxiv.org/abs/2501.12599
33. [33] Kimi K2 — AI Wiki: https://aiwiki.ai/wiki/kimi/revisions/4
34. [34] Kimi K2 Blog: https://kimi-k2.org/blog/23-kimi-k2-6-code-preview
35. [35] Kimi K3 — DataLearner: https://www.store.datalearner.com/ai-organizations/Moonshot-AI
36. [36] DeepSeek V2 — arXiv:2405.04434: https://arxiv.org/abs/2405.04434
37. [37] DeepSeek 官方更新日志: https://api-docs.deepseek.com/zh-cn/updates/
38. [38] DeepSeek V3.2 — 百度百科: https://m.baike.com/wiki/DeepSeek%20V3/7463398059143397417
39. [39] DeepSeek V4 — IT之家: https://m.ithome.com/html/942955.htm
40. [40] 腾讯元宝正式上线 — 人民日报: https://www.peopleapp.com/column/30045109741-500005449473
41. [41] 元宝 2.0 — IT之家: https://www.ithome.com/0/810/540.htm
42. [42] 元宝接入 DeepSeek-R1 — CSDN: https://blog.csdn.net/sd7o95o/article/details/146315016
43. [43] 混元 HY 2.0 发布 — 腾讯新闻: http://news.qq.com/rain/a/20251205A071OV00
44. [44] 混元 Hy3 preview — 腾讯官方: https://www.tencent.com.cn/zh-cn/articles/2202320.html
45. [45] 混元 Hy3 正式发布 — 南方都市报: https://www.nfnews.com/content/5385gXm46B.html
46. [46] MiniMax IPO 招股书: https://www1.hkexnews.hk/listedco/listconews/sehk/2026/0109/11985589/sehk25122100319.pdf
47. [47] MiniMax / 海螺 AI — AI Wiki: https://aiwiki.ai/wiki/MiniMax
48. [48] Hailuo AI — AI Wiki: https://aiwiki.ai/wiki/hailuo/revisions/3
49. [49] MiniMax M2 发布 — MiniMax 开放平台: https://platform.minimaxi.com/docs/release-notes/models

### 编程智能体

50. [50] GitHub Copilot: AI Pair Programmer — GitHub Blog: https://github.blog/2021-06-29-github-copilot-ai-pair-programmer-new-developer-research/
51. [51] GitHub Copilot GA — GitHub Blog: https://github.blog/2022-06-21-github-copilot-is-generally-available-to-all-developers/
52. [52] GitHub Copilot X — GitHub Blog: https://github.blog/2023-03-22-github-copilot-x-the-ai-powered-developer-experience/
53. [53] Copilot Chat GA — SiliconAngle: https://siliconangle.com/2023/12/29/github-copilot-chat-launches-general-availability/
54. [54] Copilot Agent Mode Stable — GitHub Blog Changelog: https://github.blog/changelog/2025-02-24-copilot-agent-mode-in-vs-code-stable/
55. [55] Meet the New Coding Agent — GitHub Blog: https://github.blog/2025-05-20-github-copilot-meet-the-new-coding-agent/
56. [56] GitHub Copilot AI Adoption — IdeaPlan: https://www.ideaplan.io/case-studies/github-copilot-ai-adoption
57. [57] Anysphere / Cursor — AI Wiki: https://aiwiki.ai/wiki/anysphere
58. [58] Cursor Changelog 0.43 — Cursor: https://cursor.com/changelog/0-43-x
59. [59] Cursor Changelog 2.0 — Cursor: https://cursor.com/changelog/2-0
60. [60] Claude 3.7 Sonnet — Anthropic Blog: https://www.anthropic.com/news/claude-3-7-sonnet
61. [61] Claude Code on Team and Enterprise — Anthropic Blog: https://www.anthropic.com/news/claude-code-on-team-and-enterprise
62. [62] Enabling Claude Code to Work More Autonomously — Anthropic Blog: https://www.anthropic.com/news/enabling-claude-code-to-work-more-autonomously
63. [63] Claude Code History — Build with Claude Code: https://build-with-claude-code.flagship.cc/reference/claude/history
64. [64] Claude Code Analytics API — Anthropic Console: https://console.anthropic.com/docs/en/release-notes/overview
65. [65] TRAE IDE 更新 — TRAE Docs: https://docs.trae.ai/ide/changelog?_lang=en
66. [66] TRAE v2.0 SOLO 模式 — CSDN: https://blog.csdn.net/youngerwang/article/details/155101475
67. [67] TRAE Agent 2.0 架构 — Wesee Club: https://wesee.club/usr/uploads/2025/11/3433991863.pdf
68. [68] TRAE SOLO 中国版 — 掘金: https://juejin.cn/post/7584730308751851570
69. [69] OpenAI Codex API — OpenAI Blog: https://openai.com/blog/openai-codex/
70. [70] Introducing Codex — OpenAI Blog: https://openai.com/index/introducing-codex/
71. [71] Introducing o3 and o4-mini — OpenAI Blog: https://openai.com/index/introducing-o3-and-o4-mini/
72. [72] Upgrades to Codex — OpenAI Blog: https://openai.com/index/introducing-upgrades-to-codex/
73. [73] Bolt.new — AI Wiki: https://aiwiki.ai/wiki/bolt_new
74. [74] Bolt.new Research — OpenAI Tools Hub: https://www.openaitoolshub.org/ai-product-research/bolt-new
75. [75] Bolt.new Release Notes: https://support.bolt.new/release-notes
76. [76] GPT Engineer — GitHub: https://github.com/gpt-engineer-org/gpt-engineer
77. [77] Lovable — Lovable: https://lovable.dev/gpt-engineer
78. [78] Lovable ARR Milestone — Lovable Blog: https://lovable.dev/blog/2025-01-29-zero-to-10m-arr-in-2-months
79. [79] Lovable GTM — nrich.io: https://nrich.io/challenger-brand-gtm-library/lovable
80. [80] Windsurf Launch — Windsurf Blog: https://windsurf.com/blog/windsurf-launch
81. [81] Windsurf / Cognition Labs — Hivebook Wiki: https://hivebook.wiki/wiki/windsurf-cognition-s-ai-native-code-editor-with-cascade-agent
82. [82] Introducing Devin — Cognition AI Blog: https://www.cognition.ai/blog/introducing-devin
83. [83] Devin 2.0 — SiliconAngle: https://siliconangle.com/2025/04/03/cognition-ai-launches-revamped-coding-assistant-devin-2-0-much-lower-starting-price/
84. [84] Amazon Q Developer Inline Chat — AWS Blog: https://aws.amazon.com/blogs/devops/amazon-q-developer-inline-chat/
85. [85] Q Developer Agent Capabilities — AWS Blog: https://aws.amazon.com/blogs/aws/new-amazon-q-developer-agent-capabilities-include-generating-documentation-code-reviews-and-unit-tests/
86. [86] Amazon Q Developer CLI Custom Agents — AWS Blog: https://aws.amazon.com/fr/about-aws/whats-new/2025/07/amazon-q-developer-cli-custom-agents/
87. [87] CodeBuddy 发布 — DoNews: https://www.donews.com/news/detail/4/6453537.html
88. [88] CodeBuddy IDE + CLI — CSDN: https://blog.csdn.net/csdnnews/article/details/151369645
89. [89] CodeBuddy Release Notes — CodeBuddy Docs: https://copilot.tencent.com/docs/ide/release-notes/release-notes
90. [90] 通义灵码发布 — 阿里云开发者: https://developer.aliyun.com/article/1570633
91. [91] 通义灵码 2.0 / Qoder — 什么值得买: https://post.m.smzdm.com/p/ak844o38/
92. [92] Qoder CN v1.0.0 — 阿里云帮助中心: https://help.aliyun.com/zh/lingma/product-overview/dynamics-and-announcements
93. [93] 百度秒哒首发 — 新华网: https://www.xinhuanet.com/tech/20241112/041eaddb008049fdb7a9b93d7713c4f1/c.html
94. [94] 秒哒 2.0 发布 — 搜狐: https://m.sohu.com/a/957612252_122543251/
95. [95] 秒哒 MeDo 海外版 — AI Product Hub: https://aiproducthub.cn/sites/miaoda.html
96. [96] 秒哒微信小程序 — 秒哒社区: https://www.miaoda.cn/community/questions/10010000000001538

### 办公智能体

97. [97] TRAE / TRAE Work — AI Wiki: https://aiwiki.ai/wiki/trae
98. [98] TRAE SOLO GA — TRAE Blog: https://www.trae.ai/blog/product_solo_1112
99. [99] TRAE 年度报告 — 36Kr: https://eu.36kr.com/zh/p/3887715461003777
100. [100] TRAE Work 产品 — AI Product Hub: https://aiproducthub.cn/sites/trae-work.html
101. [101] TRAE Work 飞书集成 — TRAE Forum: https://forum.trae.cn/t/topic/17114
102. [102] TRAE Work 品牌升级 — CSDN: https://blog.csdn.net/weixin_73092597/article/details/161846385
103. [103] Microsoft 365 Copilot — AI Wiki: https://aiwiki.ai/wiki/microsoft_365_copilot/revisions/5
104. [104] Copilot Wave 2 — Microsoft 365 Blog: https://www.microsoft.com/en-us/microsoft-365/blog/2024/09/16/microsoft-365-copilot-wave-2-pages-python-in-excel-and-agents/
105. [105] Copilot Tuning, Multi-Agent Orchestration — Microsoft 365 Blog: https://www.microsoft.com/en-us/microsoft-365/blog/2025/05/19/introducing-microsoft-365-copilot-tuning-multi-agent-orchestration-and-more-from-microsoft-build-2025/
106. [106] Ignite 2025: Copilot and Agents — Microsoft 365 Blog: https://www.microsoft.com/en-us/microsoft-365/blog/2025/11/18/microsoft-ignite-2025-copilot-and-agents-built-to-power-the-frontier-firm/
107. [107] Powering Frontier Transformation with Copilot and Agents — Microsoft 365 Blog: https://www.microsoft.com/en-us/microsoft-365/blog/2026/03/09/powering-frontier-transformation-with-copilot-and-agents/
108. [108] Behind the Scenes: Notion AI — Notion Blog: https://www.notion.com/blog/behind-the-scenes-notion-ai
109. [109] Introducing Q&A — Notion Blog: https://www.notion.com/blog/introducing-q-and-a
110. [110] Notion AI Agent Overview 2023-2026: https://app-tatsujin.com/notion-ai-agent-overview-2023-2026-updates/
111. [111] Custom Agents Community Launch Guide — Notion: https://notion.notion.site/Custom-Agents-Community-Launch-Guide-2b1efdeead0580fd980fcb80fb9d1c7e
112. [112] Notion Pulls Gmail Client as AI Agents Automate Inboxes — NextGen Tech Insider: https://www.thenextgentechinsider.com/posts/notion-pulls-gmail-client-as-ai-agents-automate-inboxes
113. [113] Kimi Agent Overview — Kimi Help: https://www.kimi.com/zh-cn/help/agent/agent-overview
114. [114] Kimi K2.6 Release — Kimi K2 Blog: https://kimi-k2.org/zh/blog/24-kimi-k2-6-release
115. [115] Kimi Work 发布 — Biyapay: https://news.biyapay.com/news/analysis/4102?topicType=2
116. [116] Kimi K2.7 Code — 网易: http://m.163.com/dy/article/L0MKGNEB0550ANUU.html
117. [117] MiniMax abab-video-1 — 掘金: https://juejin.cn/post/7451789046274785330
118. [118] 海螺 AI 平台 — 公课网: https://gongke.net/tools/hailuoai-video
119. [119] MiniMax Agent 超级智能体 — 太平洋电脑网: https://g.pconline.com.cn/ai/product/368.html
120. [120] MiniMax M2 开源模型 — 腾讯新闻: https://view.inews.qq.com/a/20251030A02GZF00
121. [121] ZCode 首次发布 — IT之家: https://www.ithome.com/0/908/179.htm
