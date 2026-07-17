<p align="center">
  <strong style="font-size:1.8em;font-family:Georgia,serif;">LLM Agent Orange Book</strong>
</p>
<p align="center">
  <em>系统收集整理关于大语言模型智能体的定义、框架、研究问题与前沿方向</em>
</p>

---

## 关于本项目

LLM Agent Orange Book 是一个开放的研究资料集合，汇集 CCF 推荐会议和期刊中关于 LLM-based Agent 的核心研究文献，按主题系统分类，为研究者提供结构化的知识导航与前沿洞察。

- 时间范围：2021-2026
- 文献来源：CCF A/B 类顶刊顶会（NeurIPS, ICML, ICLR, ACL, AAAI, EMNLP, CIKM, ACM Computing Surveys 等）
- 内容形式：交互式 HTML 报告 + Markdown 文档
- 持续更新

## 调研报告

| # | 标题 | 日期 | HTML | Markdown |
|---|------|------|------|----------|
| 01 | 基于大语言模型的智能体：定义、框架与研究前沿综述（2021-2026） | 2026.07 | [阅读](surveys/llm-agent-survey/llm-agent-survey.html) | [Markdown](docs/survey-01-llm-agent-2021-2026.md) |

## 研究方向

- **定义与形式化** — Agent 的形式化定义、POMDP 建模、理论基础
- **实现框架与架构** — ReAct、Toolformer、LangChain、AutoGPT、MetaGPT 等主流框架
- **关键研究问题** — 评估基准、对齐问题、安全性、可靠性、效率优化
- **前沿与新兴方向** — 多 Agent 协作、代码智能体、具身智能、Web Agent

## 项目结构

```
.
├── index.html                          # 首页集合页面
├── docs/
│   ├── Design.md                       # UI/UX 设计系统文档
│   └── survey-01-llm-agent-2021-2026.md
├── surveys/
│   └── llm-agent-survey/
│       ├── llm-agent-survey.html       # 交互式调研报告
│       ├── _shared/fonts/              # 字体资源
│       └── assets/charts.js            # 图表数据
└── README.md
```

## 设计系统

本项目采用统一的 **Warm Scholarly Paper（温暖学术纸本）** 视觉风格，详见 [docs/Design.md](docs/Design.md)。核心特征：

- 暖白色纸质背景 + 琥珀橙色主强调色
- IBM Plex Serif（标题）/ Work Sans（正文）/ JetBrains Mono（元数据）三字体系统
- 细线分隔、克制圆角、微动效

## 许可证

CC BY-SA 4.0
