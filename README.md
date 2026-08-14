<p align="center">
  <strong style="font-size:1.8em;font-family:Georgia,serif;">LLM Agent Orange Book</strong>
</p>
<p align="center">
  <em>系统收集整理关于大语言模型智能体的学术研究与产品演进</em>
</p>

---

## 关于本项目

LLM Agent Orange Book 是一个开放的研究资料集合，包含三大主线：

1. **学术综述** — 汇集 CCF 推荐会议和期刊中关于 LLM-based Agent 的核心研究文献
2. **产品调研** — 系统追踪主流 LLM Agent 产品的功能演进与技术路线
3. **框架调研** — 深度解析主流 Agent 开发框架的技术原理、选型与学习路径

- 时间范围：2021-2026
- 覆盖产品：27 款（通用对话、编程智能体、办公智能体）
- 覆盖框架：23 个（编排框架、多智能体框架、低代码平台）
- 文献来源：CCF A/B 类顶刊顶会 + 各公司官方发布 + GitHub 实测数据
- 内容形式：交互式 HTML 报告 + Markdown 文档
- 持续更新

## 调研报告

| # | 标题 | 日期 | HTML | Markdown |
|---|------|------|------|----------|
| 01 | 基于大语言模型的智能体：定义、框架与研究前沿综述（2021-2026） | 2026.07 | [阅读](surveys/llm-agent-survey/llm-agent-survey.html) | [Markdown](docs/survey-01-llm-agent-2021-2026.md) |
| 02 | LLM Agent 产品演进调研：从对话助手到智能体平台（2021-2026） | 2026.07 | [阅读](surveys/llm-agent-products-2021-2026/llm-agent-products.html) | [Markdown](docs/survey-02-llm-agent-products-2021-2026.md) |
| 03 | AI Agent 开发框架全景调研：技术原理、选型指南与学习路径（2023-2026） | 2026.08 | [阅读](surveys/llm-agent-frameworks-2023-2026/llm-agent-frameworks.html) | [Markdown](docs/survey-03-llm-agent-frameworks-2023-2026.md) |

## 产品覆盖

| 类别 | 数量 | 代表产品 |
|------|------|----------|
| 通用对话 Agent | 8 | ChatGPT、Claude、Gemini、豆包、Kimi、DeepSeek、元宝、MiniMax |
| 编程智能体 | 13 | GitHub Copilot、Cursor、Claude Code、TRAE IDE、Codex、Bolt.new、Lovable、Windsurf、Devin、Amazon Q、CodeBuddy、Qoder、百度秒哒 |
| 办公智能体 | 6 | TRAE WORK、Microsoft 365 Copilot、Notion AI、Kimi Work、MiniMax Agent、ZCode |

## 框架覆盖

| 类别 | 数量 | 代表框架 |
|------|------|----------|
| L1 单智能体编排 | 10 | LangChain/LangGraph、LlamaIndex、OpenAI Agents SDK、Claude Agent SDK、Google ADK、PydanticAI、Smolagents、Agno |
| L2 多智能体协作 | 8 | AutoGen、CrewAI、MetaGPT、AgentScope、Qwen-Agent、AutoGPT、Letta、OpenHands |
| L3 低代码平台 | 5 | Dify、Coze、n8n、FastGPT、Flowise |

## 研究方向

- **定义与形式化** — Agent 的形式化定义、POMDP 建模、理论基础
- **实现框架与架构** — ReAct、Toolformer、LangChain、AutoGPT、MetaGPT 等主流框架
- **关键研究问题** — 评估基准、对齐问题、安全性、可靠性、效率优化
- **前沿与新兴方向** — 多 Agent 协作、代码智能体、具身智能、Web Agent

## 项目结构

```
.
├── index.html                                          # 首页集合页面
├── favicon.svg                                         # 网站图标
├── docs/
│   ├── Design.md                                       # UI/UX 设计系统文档
│   ├── survey-01-llm-agent-2021-2026.md               # 学术综述 Markdown
│   ├── survey-02-llm-agent-products-2021-2026.md       # 产品调研 Markdown
│   └── survey-03-llm-agent-frameworks-2023-2026.md     # 框架调研 Markdown
├── surveys/
│   ├── llm-agent-survey/
│   │   ├── llm-agent-survey.html                       # 学术综述 HTML
│   │   ├── _shared/fonts/                              # 字体资源
│   │   └── assets/charts.js                            # 图表数据
│   ├── llm-agent-products-2021-2026/
│   │   └── llm-agent-products.html                     # 产品调研 HTML
│   └── llm-agent-frameworks-2023-2026/
│       ├── llm-agent-frameworks.html                   # 框架调研 HTML
│       └── _shared/                                    # 字体与JS资源
└── README.md
```

## 设计系统

本项目采用统一的 **Warm Scholarly Paper（温暖学术纸本）** 视觉风格，详见 [docs/Design.md](docs/Design.md)。核心特征：

- 暖白色纸质背景 + 琥珀橙色主强调色
- IBM Plex Serif（标题）/ Work Sans（正文）/ JetBrains Mono（元数据）三字体系统
- 细线分隔、克制圆角、微动效

## 许可证

CC BY-SA 4.0
